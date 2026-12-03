# 🆘 URGENT FIX: 401 Unauthorized Error

## Problem
You're getting **401 Unauthorized** errors from Supabase. This means RLS policies are blocking access.

## Solution (Follow These Steps Exactly)

### Step 1: Disable RLS in Supabase

1. **Go to Supabase Dashboard:**
   https://supabase.com/dashboard/project/trohszqidsmqrxktpdjt

2. **Click "Authentication" in the left sidebar**

3. **Click "Policies" tab** (should be at the top)

4. **Find the `contacts` table policies**

5. **Look for the RLS toggle:**
   - At the top of the table list, you'll see an **"RLS"** toggle button
   - It should be ENABLED (blue/on)
   - Click it to **DISABLE** (turn it off/gray)

6. **Repeat for `subscriptions` table**

### Step 2: Alternative - Disable via Table Editor

If you can't find it in Policies, do this:

1. Click **"Table Editor"** in left sidebar
2. Click on the **`contacts`** table
3. At the **TOP RIGHT**, look for an **"RLS"** toggle or button
4. Click to **TURN IT OFF** (disable)
5. Do the same for **`subscriptions`** table

### Step 3: Clear Browser Cache

1. Press **Ctrl + Shift + Del** (Windows)
2. Select **Cached images and files**
3. Click **Delete**

### Step 4: Hard Refresh Your Browser

1. Go to http://localhost:3002
2. Press **Ctrl + Shift + R** (hard refresh)
3. Wait for page to fully load

### Step 5: Test the Form

1. Scroll down to the contact form
2. Fill in all fields:
   - Name: Your Name
   - Email: your@email.com
   - Phone: 1234567890 (must be 10 digits)
   - Message: Test message
3. Click **"Register"**
4. You should see **green success message** ✅

---

## What RLS Means

- **RLS = Row Level Security**
- When ENABLED: Only users with proper policies can access data
- When DISABLED: Anyone can access the table (fine for development)

For development, **DISABLE RLS** to test everything.
For production, **ENABLE RLS** with proper security policies.

---

## If Still Not Working

Try this SQL in Supabase SQL Editor:

```sql
-- Disable RLS on contacts table
ALTER TABLE contacts DISABLE ROW LEVEL SECURITY;

-- Disable RLS on subscriptions table
ALTER TABLE subscriptions DISABLE ROW LEVEL SECURITY;
```

Steps:
1. Go to SQL Editor
2. New Query
3. Copy the SQL above
4. Click Run
5. Refresh browser
6. Try form again

---

## Verify It's Fixed

After disabling RLS:
- ✅ Contact form should submit successfully
- ✅ You should see "Registration successful!" message
- ✅ No more 401 errors in console
- ✅ Data appears in Supabase Table Editor

---

## Still Having Issues?

Check the browser console (F12) for any error messages and share what it says.

The 401 error specifically means **authentication/permission issue**, which is 100% caused by RLS policies blocking the request.
