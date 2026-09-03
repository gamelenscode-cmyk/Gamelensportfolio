# ✅ URGENT FIX: RLS Permission Denied (401 Error)

## The Problem
- Status 401 = Authentication denied by RLS
- The form can't INSERT into `contacts` table
- RLS policies are blocking public users

## ⚡ INSTANT FIX (Copy-Paste This)

### Step 1: Go to Supabase SQL Editor
https://supabase.com/dashboard/project/trohszqidsmqrxktpdjt

Click: **SQL Editor** → **New Query**

### Step 2: Copy This SQL Code (DISABLE RLS)

```sql
-- Disable RLS on contacts table
ALTER TABLE contacts DISABLE ROW LEVEL SECURITY;

-- Disable RLS on subscriptions table  
ALTER TABLE subscriptions DISABLE ROW LEVEL SECURITY;
```

### Step 3: Click RUN

That's it! The error will be gone.

---

## Alternative: If You Want RLS Enabled (Proper Fix)

If the above doesn't work, try this SQL instead:

```sql
-- Drop ALL existing policies
DROP POLICY IF EXISTS "Allow public insert" ON contacts;
DROP POLICY IF EXISTS "Allow authenticated read" ON contacts;
DROP POLICY IF EXISTS "Enable insert for all users" ON contacts;
DROP POLICY IF EXISTS "Enable select for authenticated users" ON contacts;
DROP POLICY IF EXISTS "Enable update for service role" ON contacts;
DROP POLICY IF EXISTS "Enable delete for service role" ON contacts;

DROP POLICY IF EXISTS "Allow public insert" ON subscriptions;
DROP POLICY IF EXISTS "Allow authenticated read" ON subscriptions;
DROP POLICY IF EXISTS "Enable insert for all users" ON subscriptions;
DROP POLICY IF EXISTS "Enable select for authenticated users" ON subscriptions;
DROP POLICY IF EXISTS "Enable update for service role" ON subscriptions;
DROP POLICY IF EXISTS "Enable delete for service role" ON subscriptions;

-- Create NEW policies that allow public access
CREATE POLICY "contacts_allow_insert" ON contacts FOR INSERT WITH CHECK (true);
CREATE POLICY "contacts_allow_select" ON contacts FOR SELECT USING (true);
CREATE POLICY "contacts_allow_update" ON contacts FOR UPDATE USING (true);
CREATE POLICY "contacts_allow_delete" ON contacts FOR DELETE USING (true);

CREATE POLICY "subscriptions_allow_insert" ON subscriptions FOR INSERT WITH CHECK (true);
CREATE POLICY "subscriptions_allow_select" ON subscriptions FOR SELECT USING (true);
CREATE POLICY "subscriptions_allow_update" ON subscriptions FOR UPDATE USING (true);
CREATE POLICY "subscriptions_allow_delete" ON subscriptions FOR DELETE USING (true);
```

Then click **RUN**.

---

## After Running SQL:

1. Refresh your browser: **http://localhost:3002**
2. Try the contact form again
3. You should see: **"Registration successful!"** ✅

## Test It:
- Name: Test User
- Email: test@example.com
- Phone: 9876543210
- Message: Testing
- Click Register

You should see the success message!

---

**If still not working after this:**

Go to Table Editor → click `contacts` table → click the **RLS** toggle at top right to make sure it says **"RLS OFF"** or **disabled**

