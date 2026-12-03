# Supabase Tables Setup Guide

This guide helps you create the necessary tables in Supabase for GameLens contact form and subscription tracking.

## Prerequisites
- Supabase project created at: https://supabase.com/dashboard/project/trohszqidsmqrxktpdjt
- Anon Key: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRyb2hzenFpZHNtcXJ4a3RwZGp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4MzQ1ODcsImV4cCI6MjEwMzQxMDU4N30.-TlduEiinp_8pXOE5wEPVMYDk_8c7SLQBto72gqL6ME`

## Step 1: Create `contacts` Table

This table stores all contact form submissions from the website.

```sql
-- Create contacts table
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

-- Add index on email and phone for faster lookups
CREATE INDEX idx_contacts_email ON contacts(email);
CREATE INDEX idx_contacts_phone ON contacts(phone);
CREATE INDEX idx_contacts_created_at ON contacts(created_at);

-- Enable RLS (Row Level Security)
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert
CREATE POLICY "Allow public insert" ON contacts
  FOR INSERT
  WITH CHECK (true);

-- Create policy to allow authenticated users to read
CREATE POLICY "Allow authenticated read" ON contacts
  FOR SELECT
  USING (auth.role() = 'authenticated');
```

## Step 2: Create `subscriptions` Table

This table tracks all subscription/payment requests from the pricing page.

```sql
-- Create subscriptions table
CREATE TABLE subscriptions (
  id BIGSERIAL PRIMARY KEY,
  plan_name TEXT NOT NULL,
  plan_slug TEXT NOT NULL,
  plan_price TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending_payment', 'pending_contact', 'contacted', 'completed', 'cancelled')),
  payment_method TEXT,
  customer_email TEXT,
  customer_name TEXT,
  customer_phone TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add indexes
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_plan_slug ON subscriptions(plan_slug);
CREATE INDEX idx_subscriptions_created_at ON subscriptions(created_at);

-- Enable RLS
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert
CREATE POLICY "Allow public insert" ON subscriptions
  FOR INSERT
  WITH CHECK (true);

-- Create policy to allow authenticated users to read
CREATE POLICY "Allow authenticated read" ON subscriptions
  FOR SELECT
  USING (auth.role() = 'authenticated');
```

## Step 3: How to Execute in Supabase

1. Go to your Supabase project: https://supabase.com/dashboard/project/trohszqidsmqrxktpdjt
2. Click on "SQL Editor" in the left sidebar
3. Click "New Query"
4. Copy and paste **STEP 1** SQL (contacts table)
5. Click "Run"
6. Create another new query
7. Copy and paste **STEP 2** SQL (subscriptions table)
8. Click "Run"

## Step 4: Verify Tables are Created

After running the SQL:
1. Go to "Table Editor" in the left sidebar
2. You should see `contacts` and `subscriptions` tables
3. Both should show 0 rows initially

## Data Flow

### Contact Form Submissions
1. User fills contact form on website
2. Data is sent to Supabase `contacts` table
3. You can view submissions in Supabase dashboard

### Subscription Requests
1. User clicks "Pay Now" on pricing page → Creates entry in `subscriptions` table with status `pending_payment`
2. User clicks "Contact Us" button → Redirects to contact form (plan info pre-filled)
3. User submits contact form → Creates entry in `contacts` table
4. You manually update subscription status as you process requests

## Environment Variables

The following are already set in `frontend/.env`:
```
REACT_APP_SUPABASE_URL=https://trohszqidsmqrxktpdjt.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRyb2hzenFpZHNtcXJ4a3RwZGp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4MzQ1ODcsImV4cCI6MjEwMzQxMDU4N30.-TlduEiinp_8pXOE5wEPVMYDk_8c7SLQBto72gqL6ME
```

## Testing the Integration

### Test Contact Form:
1. Go to http://localhost:3000
2. Scroll to contact section
3. Fill form and submit
4. Check Supabase `contacts` table - new row should appear

### Test Pay Now Flow:
1. Go to pricing page
2. Click "Get Started" on any plan
3. On plan detail page, click "Pay Now"
4. You should see subscription entry in `subscriptions` table with status `pending_payment`

### Test Contact Us Flow:
1. Go to pricing page
2. Click "Get Started" on any plan
3. Click "Contact Us" button
4. Fill contact form
5. Check both tables for entries

## Security Notes

- ✅ RLS is enabled on both tables
- ✅ Public users can only INSERT, not SELECT
- ✅ Only authenticated users can view the data
- ✅ Use service key for backend operations (not exposed in frontend)

## Monitoring

You can view all submissions directly in Supabase:
1. Go to Table Editor
2. Click on `contacts` or `subscriptions` table
3. View all rows, filter by date, export as CSV, etc.

