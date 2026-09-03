# GameLens Supabase Integration Checklist ✅

This document provides a step-by-step checklist to set up and test the Supabase integration for contact forms and subscription tracking.

## 🔑 Your Supabase Credentials

```
Project Name: GameLens
Project URL: https://supabase.com/dashboard/project/trohszqidsmqrxktpdjt/settings/api-keys
Anon Key (already added to .env): eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRyb2hzenFpZHNtcXJ4a3RwZGp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4MzQ1ODcsImV4cCI6MjEwMzQxMDU4N30.-TlduEiinp_8pXOE5wEPVMYDk_8c7SLQBto72gqL6ME
Service Key (for backend use): eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRyb2hzenFpZHNtcXJ4a3RwZGp0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NzgzNDU4NywiZXhwIjoyMTAzNDEwNTg3fQ.ZUlQtEi-lqB-ZqZqZV9lUtoqQh89QDbVUVhcT458rB4
```

## ✅ Step 1: Create Supabase Tables

- [ ] Go to https://supabase.com/dashboard/project/trohszqidsmqrxktpdjt
- [ ] Click on **SQL Editor** in left sidebar
- [ ] Click **New Query**
- [ ] Copy SQL from `SUPABASE_TABLES_SETUP.md` - "STEP 1: Create contacts Table"
- [ ] Click **Run** and verify success
- [ ] Create another new query
- [ ] Copy SQL from `SUPABASE_TABLES_SETUP.md` - "STEP 2: Create subscriptions Table"
- [ ] Click **Run** and verify success

### Verification:
- [ ] Go to **Table Editor** in left sidebar
- [ ] Confirm you see `contacts` table (0 rows)
- [ ] Confirm you see `subscriptions` table (0 rows)

## ✅ Step 2: Verify Frontend Environment Variables

Check that `.env` file in `frontend/` folder contains:

```
REACT_APP_SUPABASE_URL=https://trohszqidsmqrxktpdjt.supabase.co
REACT_APP_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRyb2hzenFpZHNtcXJ4a3RwZGp0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4MzQ1ODcsImV4cCI6MjEwMzQxMDU4N30.-TlduEiinp_8pXOE5wEPVMYDk_8c7SLQBto72gqL6ME
REACT_APP_SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRyb2hzenFpZHNtcXJ4a3RwZGp0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NzgzNDU4NywiZXhwIjoyMTAzNDEwNTg3fQ.ZUlQtEi-lqB-ZqZqZV9lUtoqQh89QDbVUVhcT458rB4
```

- [ ] .env file contains all three variables
- [ ] No quotes around values
- [ ] No extra spaces or newlines

## ✅ Step 3: Test Contact Form Integration

**Prerequisite:** Server running at http://localhost:3000

### Test Steps:
- [ ] Open http://localhost:3000 in your browser
- [ ] Scroll to **"Let's Build the Future"** contact section
- [ ] Fill in the form:
  - Name: "Test User"
  - Email: "test@example.com"
  - Phone: "9876543210"
  - Message: "Testing the contact form"
- [ ] Click **Register** button
- [ ] You should see **"Registration successful!"** message in green
- [ ] Form fields should clear

### Verify in Supabase:
- [ ] Go to Supabase dashboard
- [ ] Click **Table Editor**
- [ ] Click `contacts` table
- [ ] You should see 1 new row with your test data
- [ ] Verify columns: name, email, phone, message, created_at

### Test Duplicate Phone:
- [ ] Try filling form again with same phone number
- [ ] You should get error: "This phone number is already registered."
- [ ] This proves duplicate detection works ✅

## ✅ Step 4: Test Subscription (Pay Now) Integration

**Prerequisite:** Server running at http://localhost:3000

### Test Steps:
- [ ] Go to http://localhost:3000/pricing
- [ ] Click **"Get Started"** on any plan (e.g., "Recording & Highlights")
- [ ] You're now on the plan detail page
- [ ] Click **"Pay Now"** button
- [ ] You should see alert: "Payment initiated for [Plan Name]. Please complete your details in the contact form."
- [ ] You should be redirected to contact form

### Verify in Supabase:
- [ ] Go to Supabase dashboard
- [ ] Click **Table Editor**
- [ ] Click `subscriptions` table
- [ ] You should see 1 new row with:
  - plan_name: (The plan you selected)
  - status: "pending_payment"
  - created_at: (current time)

## ✅ Step 5: Test Contact Us Flow (Subscription + Contact)

**Prerequisite:** Server running at http://localhost:3000

### Test Steps:
- [ ] Go to http://localhost:3000/pricing
- [ ] Click **"Get Started"** on any plan
- [ ] On plan detail page, click **"Contact Us"** button
- [ ] You should be on contact form page
- [ ] Fill in contact form
- [ ] Click **Register**
- [ ] You should see success message

### Verify in Supabase:
- [ ] Check `subscriptions` table - new row with status "pending_contact" (or similar)
- [ ] Check `contacts` table - new row with form data

## ✅ Step 6: Test Stadium Sound Plan (Most Popular)

- [ ] Go to pricing page
- [ ] Click "Get Started" on "Stadium Sound" plan
- [ ] Verify the "Most Popular" badge shows
- [ ] Click "Pay Now"
- [ ] Verify subscription is recorded in Supabase with correct plan name

## ✅ Step 7: Test Tournaments & Venues (Custom Plan)

- [ ] Go to pricing page
- [ ] Click "Custom Booking" on "Tournaments & Venues" plan (4th card)
- [ ] You should see plan detail page for custom tier
- [ ] Buttons should work and record to Supabase

## ✅ Step 8: Test Mobile Responsiveness

- [ ] Open http://localhost:3000 in browser
- [ ] Press F12 to open DevTools
- [ ] Click device toggle (top-left, looks like phone icon)
- [ ] Select "iPhone 12 Pro" or similar
- [ ] Scroll through entire page:
  - [ ] Buttons look clean and properly sized
  - [ ] Text is readable
  - [ ] Spacing looks good
  - [ ] Forms are easy to use
  - [ ] Pricing cards are readable

### Test on different breakpoints:
- [ ] Mobile (320px - 640px): Single column
- [ ] Tablet (640px - 1024px): 2 columns
- [ ] Desktop (1024px+): 4 columns

## ✅ Step 9: Verify Title and Spelling

- [ ] Go to http://localhost:3000
- [ ] Check browser tab title
- [ ] It should say: **"GameLens | AI-Powered Sports Officiating"** (not "GamLens")
- [ ] Right-click → View Page Source
- [ ] Search for `<title>` tag
- [ ] Confirm it says "GameLens" (correct spelling)

## ✅ Step 10: Test Database Queries

You can run custom queries in Supabase to analyze data:

### Get all contacts submitted today:
```sql
SELECT * FROM contacts 
WHERE created_at::date = CURRENT_DATE
ORDER BY created_at DESC;
```

### Get all pending payments:
```sql
SELECT * FROM subscriptions 
WHERE status = 'pending_payment'
ORDER BY created_at DESC;
```

### Get subscription count by plan:
```sql
SELECT plan_slug, COUNT(*) as count 
FROM subscriptions 
GROUP BY plan_slug;
```

## ✅ Step 11: Monitor and Manage

### Daily Monitoring:
- [ ] Check Supabase Table Editor for new contacts
- [ ] Check Supabase Table Editor for new subscriptions
- [ ] Export data regularly (click ⋮ menu → Download as CSV)

### Contact Response:
- [ ] When someone submits contact form, you receive their:
  - Name, Email, Phone, Message
  - Can reply directly to their email
  - Update their `subscriptions.status` to "contacted" when done

### Payment Processing:
- [ ] When someone clicks "Pay Now":
  - Record created in `subscriptions` table
  - Status is "pending_payment"
  - Use phone number to match with contact form
  - Process payment externally (Razorpay, Stripe, etc.)
  - Update status to "completed" when paid

## 🔒 Security Checklist

- [ ] RLS (Row Level Security) is enabled on both tables
- [ ] Public users can only INSERT, not SELECT
- [ ] Phone number duplicate detection works
- [ ] Sensitive data (keys) are NOT in git commits
- [ ] .env file is in .gitignore

## 📊 Expected Data Structure

### contacts table columns:
```
id (BigInt) - Auto-increment primary key
name (Text) - Customer name
email (Text) - Customer email
phone (Text) - Customer phone (10 digits, unique)
organization (Text) - Optional organization name
message (Text) - Contact message
created_at (Timestamp) - When submitted
updated_at (Timestamp) - When last updated
```

### subscriptions table columns:
```
id (BigInt) - Auto-increment primary key
plan_name (Text) - Plan name (e.g., "Stadium Sound")
plan_slug (Text) - Plan slug (e.g., "stadium-sound")
plan_price (Text) - Plan price (e.g., "₹1,29,999")
status (Text) - pending_payment, pending_contact, contacted, completed, cancelled
payment_method (Text) - pay_now, contact_us, etc.
customer_email (Text) - Optional customer email
customer_name (Text) - Optional customer name
customer_phone (Text) - Optional customer phone
notes (Text) - Optional notes
created_at (Timestamp) - When request submitted
updated_at (Timestamp) - When last updated
```

## 🐛 Troubleshooting

### Tables not appearing in Table Editor?
- [ ] Check SQL ran without errors in SQL Editor
- [ ] Refresh the page (Ctrl+Shift+R)
- [ ] Click "Refresh schema" if available

### Contact form not submitting?
- [ ] Check browser console (F12 → Console tab)
- [ ] Verify .env variables are loaded (should see them in network requests)
- [ ] Check Supabase status page: https://status.supabase.com

### Phone validation error?
- [ ] Phone must be exactly 10 digits
- [ ] Only numbers allowed
- [ ] Remove any dashes, spaces, or country codes

### "Table does not exist" error?
- [ ] Verify tables were created in SQL Editor
- [ ] Check spelling: should be lowercase `contacts` and `subscriptions`
- [ ] RLS policies need to be enabled for public insert

## ✨ Success Indicators

You know everything is working when:
- ✅ Contact form submits successfully
- ✅ Data appears in Supabase `contacts` table
- ✅ Duplicate phone detection works
- ✅ "Pay Now" button creates subscription record
- ✅ Mobile view looks clean
- ✅ Page title shows "GameLens" (not "GamLens")
- ✅ All buttons are responsive and accessible

## 📞 Support

If you encounter issues:
1. Check browser console for JavaScript errors
2. Check Supabase SQL Editor for table errors
3. Verify all environment variables are set correctly
4. Ensure `.env` file is in `/frontend` directory
5. Restart development server after changing .env

---

**Last Updated:** September 3, 2026
**Status:** ✅ Ready for Testing
