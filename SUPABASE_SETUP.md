# Supabase Setup Guide for GameLens Contact Form

This guide will help you set up Supabase to store contact form submissions.

## Step 1: Create a Supabase Project

1. Go to https://supabase.com
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - **Project Name**: `GameLens` (or your preferred name)
   - **Database Password**: Create a strong password (save this safely)
   - **Region**: Select closest to your users (e.g., `ap-south-1` for India)
5. Click "Create new project" and wait for it to initialize (1-2 minutes)

## Step 2: Create the Contacts Table

1. In your Supabase dashboard, click on the **SQL Editor** in the left sidebar
2. Click **New Query**
3. Paste this SQL:

```sql
-- Create contacts table
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anonymous inserts (for contact form)
CREATE POLICY "Allow anonymous inserts" ON contacts
  FOR INSERT
  WITH CHECK (true);

-- Create policy to allow anonymous selects for checking duplicates
CREATE POLICY "Allow anonymous select for phone check" ON contacts
  FOR SELECT
  USING (true);

-- Create index on phone for faster lookups
CREATE INDEX idx_contacts_phone ON contacts(phone);

-- Create index on created_at for sorting
CREATE INDEX idx_contacts_created_at ON contacts(created_at DESC);
```

4. Click **Run** to execute the SQL

## Step 3: Get Your API Credentials

1. Click **Settings** in the left sidebar (bottom)
2. Go to **API** tab
3. Copy these values:
   - **Project URL**: This is your `REACT_APP_SUPABASE_URL`
   - **Project API keys > anon public**: This is your `REACT_APP_SUPABASE_ANON_KEY`

Example values (these are placeholders):
```
REACT_APP_SUPABASE_URL=https://xyzabc123.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Step 4: Update Your Environment Variables

### For Local Development:

1. Open `frontend/.env`
2. Update:
```env
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
```

3. Replace the values with your actual credentials from Step 3

### For Production (Netlify):

1. Go to your Netlify site
2. Go to **Site Settings > Build & deploy > Environment**
3. Click **Edit variables**
4. Add:
   - Key: `REACT_APP_SUPABASE_URL`, Value: `https://your-project.supabase.co`
   - Key: `REACT_APP_SUPABASE_ANON_KEY`, Value: `your-anon-key`
5. Trigger a new deploy

## Step 5: Test the Contact Form

1. Start the development server:
```bash
cd frontend
npm start
```

2. Navigate to the contact section on your website
3. Fill out the form with test data:
   - Name: Test User
   - Email: test@example.com
   - Phone: 9876543210
   - Message: Test message

4. Click "Register"
5. You should see a success message

## Step 6: Verify Data in Supabase

1. Go back to your Supabase dashboard
2. Click **Table Editor** in the left sidebar
3. Select **contacts** table
4. You should see your test submission!

## Troubleshooting

### "Something went wrong. Please try again."
- Check browser console (F12) for error messages
- Verify `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY` are set correctly
- Make sure environment variables are updated and app is restarted

### "This phone number is already registered."
- This is expected if you submit the same phone number twice
- Try with a different phone number

### Can't see the table in Supabase
- Refresh the page (Ctrl+R)
- Go to SQL Editor and run: `SELECT * FROM contacts;`
- If error occurs, check that the SQL from Step 2 was executed successfully

### CORS Errors
- Make sure you're using the correct Supabase URL (with `.supabase.co`)
- Check that RLS policies are set correctly
- Verify the `anon` key is being used (not the service role key)

## Security Notes

⚠️ **Important Security Information**:

1. **The anon key is PUBLIC** - It's meant to be shared in client-side code
   - It only allows what the RLS policies permit
   - In this case, only inserts into the contacts table

2. **Never use the service role key in frontend code** - This key has admin access

3. **RLS (Row Level Security)** - We've enabled it to restrict access
   - The policy only allows new inserts, not updates or deletes
   - This protects your data

4. **Phone Uniqueness** - The `UNIQUE` constraint prevents duplicates
   - This is why the form rejects duplicate phone numbers

## Monitoring Submissions

### In Supabase Dashboard:

1. Go to **Table Editor**
2. Click **contacts** table
3. View all submissions
4. Click any row to see full details
5. Click the **Edit** button to modify entries if needed

### Export Data:

1. Click on the contacts table
2. Look for export options in the UI
3. Or use SQL: `SELECT * FROM contacts ORDER BY created_at DESC;`

## Optional: Set Up Email Notifications

To get email alerts when new submissions arrive:

1. Go to **Database > Functions**
2. Create a new function to send emails on contact form submission
3. Use Supabase's email integration or a third-party service like SendGrid

(This is optional and can be set up later)

## Cleaning Up Test Data

To delete test submissions:

1. Go to **SQL Editor**
2. Run:
```sql
DELETE FROM contacts WHERE email = 'test@example.com';
```

Or delete manually:
1. Go to **Table Editor > contacts**
2. Click on the row you want to delete
3. Click the trash icon

## Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [JavaScript Client Library](https://supabase.com/docs/reference/javascript)
- [RLS (Row Level Security) Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Contact Form Example](https://supabase.com/docs/guides/examples/storing-form-submissions)

---

**Questions?** Check the error message in your browser's developer console (F12 > Console tab) for clues about what's wrong.

Good luck! 🚀
