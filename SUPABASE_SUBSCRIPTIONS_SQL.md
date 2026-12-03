# Supabase Subscriptions Table Setup

This guide explains how to set up the Subscriptions table in Supabase to store payment and subscription records.

## Step 1: Access Your Supabase Project

1. Go to https://supabase.com/dashboard
2. Select your project: `trohszqidsmqrxktpdjt`
3. Click on **SQL Editor** in the left sidebar

## Step 2: Create the Subscriptions Table

Copy and paste the following SQL code into the SQL Editor and execute it:

```sql
-- Create subscriptions table
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_name VARCHAR(255) NOT NULL,
  plan_slug VARCHAR(100) NOT NULL,
  plan_price VARCHAR(50) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'pending_payment',
  payment_method VARCHAR(50),
  user_name VARCHAR(255),
  user_email VARCHAR(255),
  user_phone VARCHAR(20),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_subscriptions_created_at ON subscriptions(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

-- Create policies for public insert access
CREATE POLICY "Allow public insert" ON subscriptions
  FOR INSERT
  WITH CHECK (true);

-- Create policies for public select access (optional, for viewing your own records)
CREATE POLICY "Allow public select" ON subscriptions
  FOR SELECT
  USING (true);
```

## Step 3: Execute the SQL

1. Paste the SQL code above into the SQL Editor
2. Click **Run** button
3. You should see a success message

## Step 4: Verify the Table

1. Go to **Table Editor** in the left sidebar
2. You should see `subscriptions` table listed
3. Click on it to view the table structure

## Step 5: Add Environment Variables (Already Done)

Your `.env` file already contains:
```
REACT_APP_SUPABASE_URL=https://trohszqidsmqrxktpdjt.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
```

## How It Works

### When a user clicks "Pay Now" on a plan page:
1. The app stores a record in the `subscriptions` table with:
   - `plan_name`: Name of the selected plan
   - `plan_slug`: Plan identifier (e.g., 'recording-highlights')
   - `plan_price`: Plan price
   - `status`: Set to 'pending_payment'
   - `payment_method`: Set to 'pay_now'
   - `created_at`: Current timestamp

2. User is redirected to the contact form to provide their details

3. When user submits the contact form, their information is stored in the `contacts` table

### When a user clicks "Contact Us" on a plan page:
1. User is redirected directly to the contact form
2. Contact form stores their information in the `contacts` table

## Table Structure

### Subscriptions Table Columns:
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Unique identifier |
| plan_name | VARCHAR | Name of the selected plan |
| plan_slug | VARCHAR | Plan slug identifier |
| plan_price | VARCHAR | Price of the plan |
| status | VARCHAR | Current status (pending_payment, active, cancelled, etc.) |
| payment_method | VARCHAR | How payment was initiated (pay_now, contact_us, etc.) |
| user_name | VARCHAR | Customer name (optional) |
| user_email | VARCHAR | Customer email (optional) |
| user_phone | VARCHAR | Customer phone (optional) |
| notes | TEXT | Additional notes |
| created_at | TIMESTAMP | When record was created |
| updated_at | TIMESTAMP | When record was last updated |

## Testing

1. Start your development server: `npm start`
2. Navigate to a pricing plan page
3. Click "Pay Now" button
4. Check your Supabase dashboard under the `subscriptions` table
5. You should see a new record with:
   - The plan information
   - Status: 'pending_payment'
   - Current timestamp

## Viewing Your Data

1. Go to https://supabase.com/dashboard
2. Select your project
3. Click **Table Editor**
4. Select `subscriptions` table
5. View all submitted subscription records

## Next Steps

Once you have real payment processing:
1. Integrate with Razorpay, Stripe, or another payment gateway
2. Update the `status` from 'pending_payment' to 'completed' after successful payment
3. Add more fields as needed (transaction ID, amount paid, etc.)

## Troubleshooting

### Can't see data in Supabase?
- Check if environment variables are correct in `.env`
- Verify the Supabase URL and key match your project
- Check browser console for errors

### Getting permission errors?
- Make sure Row Level Security policies are enabled
- Verify the INSERT policy allows public access

### Need to reset?
Run this SQL to delete all records and start fresh:
```sql
DELETE FROM subscriptions;
```

To drop the entire table:
```sql
DROP TABLE IF EXISTS subscriptions CASCADE;
```

