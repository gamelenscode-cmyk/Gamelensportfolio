from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import re
import sqlite3
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from openpyxl import Workbook

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# --- Contact / "Book a Demo" database -------------------------------------
# A single local SQLite file. Every submission from the Contact page and
# every "Book Demo" button (they're the same form) is written here, so the
# data survives even if MongoDB or Supabase aren't configured.
DB_FILE = ROOT_DIR / 'gamelens.db'

def _get_db():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    return conn

def _init_db():
    conn = _get_db()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS contacts (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            sport TEXT,
            message TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()

_init_db()

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


def _validate_phone(phone: str) -> bool:
    cleaned = re.sub(r'[\s\-\(\)\+]', '', phone)
    return bool(re.match(r'^\d{10}$', cleaned))


# --- Models ---

class ContactCreate(BaseModel):
    name: str
    email: str
    phone: str
    message: str
    sport: Optional[str] = None

class Contact(ContactCreate):
    id: str
    created_at: str

class EmailSubscription(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class EmailCreate(BaseModel):
    email: str

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# --- Routes ---

@api_router.get("/")
async def root():
    return {"message": "GamLens API"}

@api_router.post("/contact", response_model=Contact)
async def create_contact(input: ContactCreate):
    if not input.phone.strip():
        raise HTTPException(status_code=400, detail="Phone number is required")
    if not _validate_phone(input.phone):
        raise HTTPException(status_code=400, detail="Please enter a valid 10 digit phone number")

    conn = _get_db()
    existing = conn.execute("SELECT id FROM contacts WHERE phone = ?", (input.phone,)).fetchone()
    if existing:
        conn.close()
        raise HTTPException(status_code=409, detail="This phone number is already registered")

    contact = Contact(
        id=str(uuid.uuid4()),
        created_at=datetime.now(timezone.utc).isoformat(),
        **input.model_dump(),
    )
    conn.execute(
        "INSERT INTO contacts (id, name, email, phone, sport, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        (contact.id, contact.name, contact.email, contact.phone, contact.sport, contact.message, contact.created_at),
    )
    conn.commit()
    conn.close()
    return contact

@api_router.get("/contacts", response_model=List[Contact])
async def get_contacts():
    conn = _get_db()
    rows = conn.execute("SELECT * FROM contacts ORDER BY created_at DESC").fetchall()
    conn.close()
    return [dict(row) for row in rows]

@api_router.get("/download-contacts")
async def download_contacts():
    conn = _get_db()
    rows = conn.execute("SELECT * FROM contacts ORDER BY created_at DESC").fetchall()
    conn.close()

    wb = Workbook()
    ws = wb.active
    ws.title = "Contacts"
    ws.append(["Sr.No", "Name", "Email", "Phone", "Sport", "Message", "Submitted At"])
    for i, row in enumerate(rows, start=1):
        ws.append([i, row["name"], row["email"], row["phone"], row["sport"] or "", row["message"], row["created_at"]])

    export_path = ROOT_DIR / 'contacts_export.xlsx'
    wb.save(export_path)
    return FileResponse(path=str(export_path), filename="contacts.xlsx", media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")

@api_router.post("/subscribe", response_model=EmailSubscription)
async def subscribe_email(input: EmailCreate):
    existing = await db.subscribers.find_one({"email": input.email}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Email already subscribed")
    subscription = EmailSubscription(**input.model_dump())
    doc = subscription.model_dump()
    await db.subscribers.insert_one(doc)
    doc.pop('_id', None)
    return subscription

@api_router.get("/subscribers", response_model=List[EmailSubscription])
async def get_subscribers():
    subs = await db.subscribers.find({}, {"_id": 0}).to_list(1000)
    return subs

@api_router.get("/notifications")
async def get_notifications():
    notifs = await db.notifications.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    return notifs

@api_router.put("/notifications/{notif_id}/read")
async def mark_notification_read(notif_id: str):
    result = await db.notifications.update_one({"id": notif_id}, {"$set": {"read": True}})
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Notification not found")
    return {"status": "ok"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    doc.pop('_id', None)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
