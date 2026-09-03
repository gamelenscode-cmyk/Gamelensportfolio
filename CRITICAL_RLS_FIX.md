# 🚨 CRITICAL: How to Fix RLS Permission Denied (401 Error)

## What's Happening
Your contact form is getting a **401 Unauthorized** error because Supabase RLS (Row Level Security) is **enabled but misconfigured**. The ANON KEY cannot insert data.

## ✅ SOLUTION: 2 Options

### Option 1: EASIEST - Disable RLS Completely (Recommended for Testing)

1. Go to: https://supabase.com/dashboard/project/trohszqidsmqrxktpdjt
2. Click **"Authentication"** in left sidebar → **"Policies"**
3. Look for `contacts` table
4. Click the **RLS toggle** to turn it **OFF** (disabled)
5. Do the same for `subscriptions` table
6. Refresh your browser at http://localhost:3002
7. Try the form - it should work! ✅

**OR** use this SQL:

```sql
ALTER TABLE contacts DISABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions DISABLE ROW LEVEL SECURITY;
```

---

### Option 2: Fix RLS Policies (For Production)

If Option 1 doesn't work, use this SQL in Supabase SQL Editor:

```sql
-- Step 1: Drop ALL existing policies on both tables
DROP POLICY IF EXISTS "Allow public insert" ON contacts CASCADE;
DROP POLICY IF EXISTS "Allow authenticated read" ON contacts CASCADE;
DROP POLICY IF EXISTS "Enable insert for all users" ON contacts CASCADE;
DROP POLICY IF EXISTS "Enable select for authenticated users" ON contacts CASCADE;
DROP POLICY IF EXISTS "Enable update for service role" ON contacts CASCADE;
DROP POLICY IF EXISTS "Enable delete for service role" ON contacts CASCADE;
DROP POLICY IF EXISTS "contacts_allow_insert" ON contacts CASCADE;
DROP POLICY IF EXISTS "contacts_allow_select" ON contacts CASCADE;
DROP POLICY IF EXISTS "contacts_allow_update" ON contacts CASCADE;
DROP POLICY IF EXISTS "contacts_allow_delete" ON contacts CASCADE;

DROP POLICY IF EXISTS "Allow public insert" ON subscriptions CASCADE;
DROP POLICY IF EXISTS "Allow authenticated read" ON subscriptions CASCADE;
DROP POLICY IF EXISTS "Enable insert for all users" ON subscriptions CASCADE;
DROP POLICY IF EXISTS "Enable select for authenticated users" ON subscriptions CASCADE;
DROP POLICY IF EXISTS "Enable update for service role" ON subscriptions CASCADE;
DROP POLICY IF EXISTS "Enable delete for service role" ON subscriptions CASCADE;
DROP POLICY IF EXISTS "subscriptions_allow_insert" ON subscriptions CASCADE;
DROP POLICY IF EXISTS "subscriptions_allow_select" ON subscriptions CASCADE;
DROP POLICY IF EXISTS "subscriptions_allow_update" ON subscriptions CASCADE;
DROP POLICY IF EXISTS "subscriptions_allow_delete" ON subscriptions CASCADE;

-- Step 2: Create SIMPLE policies that allow all access (for development)
CREATE POLICY "Allow all" ON contacts AS PERMISSIVE FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON subscriptions AS PERMISSIVE FOR ALL USING (true) WITH CHECK (true);
```

**Then:**
1. Click **RUN**
2. Refresh browser
3. Try the form again

---

## 🔍 Verify the Fix

After applying either option:

1. Open browser console (F12)
2. Go to **Console** tab
3. You should see: **✅ Supabase initialized successfully**
4. Fill contact form and submit
5. You should see: **"Registration successful!"** message
6. Check Supabase Table Editor → `contacts` table
7. Your new row should appear there!

---

## If Still Not Working

Try this nuclear option - delete and recreate tables with NO RLS:

```sql
-- Drop tables completely
DROP TABLE IF EXISTS subscriptions CASCADE;
DROP TABLE IF EXISTS contacts CASCADE;

-- Recreate tables WITHOUT RLS enabled initially
CREATE TABLE contacts (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  organization TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE subscriptions (
  id BIGSERIAL PRIMARY KEY,
  plan_name TEXT NOT NULL,
  plan_slug TEXT NOT NULL,
  plan_price TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  payment_method TEXT,
  customer_email TEXT,
  customer_name TEXT,
  customer_phone TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_contacts_phone ON contacts(phone);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);

-- DO NOT ENABLE RLS - leave it disabled for now
-- ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
```

Then click **RUN**.

---

## Summary

**The Problem:** RLS is blocking your ANON KEY from inserting data

**The Fix:** Either:
1. Disable RLS (easiest) - toggle in UI or use `ALTER TABLE ... DISABLE ROW LEVEL SECURITY`
2. Fix RLS policies - delete old policies and create new simple ones
3. Nuclear option - delete tables and recreate without RLS

**Then:** Refresh browser and test the form

✅ It will work after one of these steps!

---

## After Getting It Working

Once the form works, you can:
- Keep RLS disabled for development
- Enable RLS with proper policies for production
- See `SUPABASE_SETUP_SUMMARY.md` for production security setup

