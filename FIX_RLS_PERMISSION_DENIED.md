# 🔧 Fix: "permission denied for table contacts"

## Problem
You're getting **"permission denied for table contacts"** error. This means the table exists but RLS policies are blocking the insert.

## Solution

Go to your Supabase dashboard and **disable RLS** or use the correct policy.

### Option 1: Disable RLS (Easiest for Development)

1. Go to: https://supabase.com/dashboard/project/trohszqidsmqrxktpdjt
2. Click **"Authentication"** → **"Policies"** in left sidebar
3. Or go **"Table Editor"** → Click on `contacts` table
4. Look for **"RLS"** toggle button (top right of table)
5. Click to **DISABLE** RLS
6. Do the same for `subscriptions` table
7. Try the form again - it should work now! ✅

### Option 2: Fix RLS Policies (Better for Production)

If you want to keep RLS enabled, use this SQL to fix the policies:

```sql
-- Drop existing policies
DROP POLICY IF EXISTS "Allow public insert" ON contacts;
DROP POLICY IF EXISTS "Allow authenticated read" ON contacts;

-- Create new correct policies
CREATE POLICY "Enable insert for all users" ON contacts
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Enable select for authenticated users" ON contacts
  FOR SELECT
  USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

CREATE POLICY "Enable update for service role" ON contacts
  FOR UPDATE
  USING (auth.role() = 'service_role');

CREATE POLICY "Enable delete for service role" ON contacts
  FOR DELETE
  USING (auth.role() = 'service_role');
```

Do the same for `subscriptions` table:

```sql
-- Drop existing policies
DROP POLICY IF EXISTS "Allow public insert" ON subscriptions;
DROP POLICY IF EXISTS "Allow authenticated read" ON subscriptions;

-- Create new correct policies
CREATE POLICY "Enable insert for all users" ON subscriptions
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Enable select for authenticated users" ON subscriptions
  FOR SELECT
  USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

CREATE POLICY "Enable update for service role" ON subscriptions
  FOR UPDATE
  USING (auth.role() = 'service_role');

CREATE POLICY "Enable delete for service role" ON subscriptions
  FOR DELETE
  USING (auth.role() = 'service_role');
```

## Recommended: Use Option 1 (Disable RLS)

For development and testing:
1. Go to Table Editor
2. Click `contacts` table
3. Click **RLS** toggle (top right) to turn it OFF
4. Do same for `subscriptions` table
5. Refresh your browser
6. Try the form again - it should work! ✅

## After it works:

Once you've confirmed the form works, you can re-enable RLS with the correct policies (Option 2) for production security.

---

**Quick Test:** Fill the contact form and submit. You should see "Registration successful!" ✅
