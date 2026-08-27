# Supabase SQL Setup - Contact Form Storage

## Complete SQL Code for Contacts Table

Copy and paste this entire SQL code into your Supabase SQL Editor:

```sql
-- =====================================================
-- CREATE CONTACTS TABLE
-- =====================================================

-- Drop existing table if it exists (optional, for fresh setup)
-- DROP TABLE IF EXISTS contacts;

-- Create the contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- ADD INDEXES FOR BETTER PERFORMANCE
-- =====================================================

-- Index on phone for faster lookups (duplicate detection)
CREATE INDEX IF NOT EXISTS idx_contacts_phone ON contacts(phone);

-- Index on created_at for sorting by date
CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);

-- Index on email for searching
CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts(email);

-- =====================================================
-- ENABLE ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS on the table
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- CREATE RLS POLICIES
-- =====================================================

-- Policy 1: Allow anonymous users to insert new contacts
CREATE POLICY "Allow anonymous inserts" ON contacts
  FOR INSERT
  WITH CHECK (true);

-- Policy 2: Allow checking for duplicate phone numbers
CREATE POLICY "Allow anonymous select for phone check" ON contacts
  FOR SELECT
  USING (true);

-- Policy 3: Prevent anonymous users from updating
CREATE POLICY "Prevent anonymous updates" ON contacts
  FOR UPDATE
  USING (false);

-- Policy 4: Prevent anonymous users from deleting
CREATE POLICY "Prevent anonymous deletes" ON contacts
  FOR DELETE
  USING (false);

-- =====================================================
-- CREATE UPDATED_AT TRIGGER
-- =====================================================

-- Create a function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create a trigger to call the function
CREATE TRIGGER update_contacts_updated_at BEFORE UPDATE ON contacts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- OPTIONAL: CREATE A VIEW FOR ANALYTICS
-- =====================================================

-- Create a view to see contact statistics
CREATE OR REPLACE VIEW contacts_stats AS
SELECT
  DATE(created_at) as contact_date,
  COUNT(*) as total_contacts,
  COUNT(DISTINCT email) as unique_emails,
  COUNT(DISTINCT phone) as unique_phones
FROM contacts
GROUP BY DATE(created_at)
ORDER BY contact_date DESC;

-- =====================================================
-- SAMPLE QUERIES FOR TESTING
-- =====================================================

-- Query 1: Get all contacts
-- SELECT * FROM contacts ORDER BY created_at DESC;

-- Query 2: Get contacts from a specific date
-- SELECT * FROM contacts WHERE DATE(created_at) = '2026-08-26';

-- Query 3: Get duplicate phone numbers
-- SELECT phone, COUNT(*) FROM contacts GROUP BY phone HAVING COUNT(*) > 1;

-- Query 4: Search contacts by email
-- SELECT * FROM contacts WHERE email ILIKE '%example@%' ORDER BY created_at DESC;

-- Query 5: Get contact statistics
-- SELECT * FROM contacts_stats;

-- Query 6: Count total contacts
-- SELECT COUNT(*) as total_contacts FROM contacts;

-- =====================================================
-- IMPORTANT NOTES
-- =====================================================

-- 1. The UNIQUE constraint on phone prevents duplicate submissions
-- 2. RLS policies allow anonymous inserts (for the contact form)
-- 3. The updated_at field is automatically set on inserts and updates
-- 4. All timestamps are stored in UTC (WITH TIME ZONE)
-- 5. Indexes improve query performance for lookups
```

---

## How to Use This SQL

### Step 1: Open Supabase SQL Editor
1. Go to your Supabase dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**

### Step 2: Copy and Paste the SQL
1. Copy the entire SQL code block above
2. Paste it into the SQL Editor
3. Click **Run** (or press Cmd/Ctrl + Enter)

### Step 3: Verify the Table Was Created
1. Go back to **Table Editor**
2. You should see the **contacts** table in the list
3. Click on it to view the columns

---

## Table Structure

| Column | Type | Notes |
|--------|------|-------|
| `id` | UUID | Primary key, auto-generated |
| `name` | TEXT | User's full name (required) |
| `email` | TEXT | User's email (required) |
| `phone` | TEXT | User's phone (required, unique) |
| `message` | TEXT | User's message (required) |
| `created_at` | TIMESTAMP | Auto-set to current time |
| `updated_at` | TIMESTAMP | Auto-updated on changes |

---

## Indexes Created

1. **idx_contacts_phone** - Speeds up phone lookups (for duplicate checking)
2. **idx_contacts_created_at** - Speeds up sorting by date
3. **idx_contacts_email** - Speeds up email searches

---

## RLS (Row Level Security) Policies

| Policy | Action | Condition |
|--------|--------|-----------|
| Allow anonymous inserts | INSERT | Always allowed (true) |
| Allow anonymous select | SELECT | Always allowed (true) |
| Prevent anonymous updates | UPDATE | Never allowed (false) |
| Prevent anonymous deletes | DELETE | Never allowed (false) |

This means:
- ✅ Frontend can INSERT new contacts
- ✅ Frontend can SELECT to check for duplicates
- ❌ Frontend cannot UPDATE existing contacts
- ❌ Frontend cannot DELETE contacts

---

## Testing the Setup

### Test 1: Insert a Contact
```sql
INSERT INTO contacts (name, email, phone, message)
VALUES ('John Doe', 'john@example.com', '9876543210', 'Test message')
RETURNING *;
```

### Test 2: Check for Duplicates
```sql
SELECT * FROM contacts WHERE phone = '9876543210';
```

Result: Should return the contact you just inserted

### Test 3: Try Duplicate Phone (Should Fail)
```sql
INSERT INTO contacts (name, email, phone, message)
VALUES ('Jane Doe', 'jane@example.com', '9876543210', 'Another message')
RETURNING *;
```

Result: Should show an error about UNIQUE constraint violation

### Test 4: View All Contacts
```sql
SELECT * FROM contacts ORDER BY created_at DESC;
```

---

## Troubleshooting

### Error: "relation 'contacts' already exists"
- The table already exists
- Either delete it first or just run the queries part

### Error: "duplicate key value violates unique constraint"
- You're trying to insert a duplicate phone number
- This is expected behavior!

### Error: "permission denied for schema public"
- You may not have the right permissions
- Check your Supabase role permissions

### Table not showing in Table Editor
- Refresh the page (F5)
- The table exists but may need to reload

---

## Monitoring Your Contacts

### In Supabase Dashboard:

1. **View All Contacts**:
   - Go to Table Editor
   - Click contacts table
   - Scroll through entries

2. **Sort by Date**:
   - Click on `created_at` column header
   - Choose ascending or descending

3. **Search for Email**:
   - Use the search box to find contacts by email

4. **Export Data**:
   - Select rows
   - Click export to download CSV

---

## Security Features

✅ **UNIQUE Constraint**: Prevents duplicate phone numbers
✅ **RLS Policies**: Controls who can read/write data
✅ **Timestamps**: Tracks when each contact was created/updated
✅ **Indexes**: Optimizes query performance
✅ **Auto-increment**: UUID ensures unique IDs

---

## Integration with React Form

Your React ContactSection should:

1. **Get phone number from form**
2. **Send INSERT request to Supabase**:
   ```javascript
   const { error } = await supabase
     .from('contacts')
     .insert([
       {
         name: form.name,
         email: form.email,
         phone: form.phone,
         message: form.message,
       }
     ]);
   ```
3. **If error about UNIQUE constraint**, show: "This phone number is already registered"
4. **On success**, show: "Registration successful!"

---

## Next Steps

1. ✅ Copy the SQL code above
2. ✅ Paste it into Supabase SQL Editor
3. ✅ Click Run
4. ✅ Verify the table appears in Table Editor
5. ✅ Test with the sample queries
6. ✅ Your contact form will now store data in Supabase!

---

**Done!** Your Supabase contacts table is now ready to receive form submissions. 🎉
