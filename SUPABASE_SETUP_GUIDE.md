# ProcureChain - Supabase Setup Guide

This guide will walk you through setting up Supabase as the backend for your ProcureChain application.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Create Supabase Project](#create-supabase-project)
3. [Set Up Database Schema](#set-up-database-schema)
4. [Configure Storage Buckets](#configure-storage-buckets)
5. [Set Up Authentication](#set-up-authentication)
6. [Configure Environment Variables](#configure-environment-variables)
7. [Generate TypeScript Types](#generate-typescript-types)
8. [Test Your Setup](#test-your-setup)
9. [Deploy Row Level Security](#deploy-row-level-security)

---

## Prerequisites

Before you begin, ensure you have:
- ✅ A Supabase account (free tier is sufficient to start)
- ✅ Node.js and npm installed
- ✅ ProcureChain project cloned/downloaded
- ✅ Supabase dependencies installed (`@supabase/supabase-js` - already done ✓)

---

## 1. Create Supabase Project

### Step 1.1: Sign Up/Login to Supabase
1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project" or "Sign In"
3. Sign up with GitHub, Google, or email

### Step 1.2: Create New Project
1. Click "New Project" from your dashboard
2. Fill in the details:
   - **Name**: `ProcureChain` (or your preferred name)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to Kenya (e.g., `eu-west-1` or `ap-southeast-1`)
   - **Pricing Plan**: Free tier is fine for development
3. Click "Create new project"
4. Wait 2-3 minutes for project to initialize

### Step 1.3: Get Your API Keys
1. Once project is ready, go to **Settings** → **API**
2. You'll see:
   - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
   - **anon public key**: `eyJhbGc...` (long string)
   - **service_role key**: `eyJhbGc...` (keep this SECRET!)
3. Copy these - you'll need them next

---

## 2. Set Up Database Schema

### Step 2.1: Open SQL Editor
1. In Supabase dashboard, click **SQL Editor** from left sidebar
2. Click "+ New query"

### Step 2.2: Run Schema Script
1. Open the `supabase-schema.sql` file from your project root
2. Copy the entire contents
3. Paste into the SQL Editor
4. Click "Run" button (or press Ctrl/Cmd + Enter)
5. You should see "Success. No rows returned" - this is correct!

### Step 2.3: Verify Tables Created
1. Click **Database** → **Tables** from left sidebar
2. You should see 23 tables:
   - ✅ users
   - ✅ suppliers
   - ✅ supplier_documents
   - ✅ pre_purchase_requests
   - ✅ purchase_requests
   - ✅ pr_line_items
   - ✅ consolidation_opportunities
   - ✅ consolidated_prs
   - ✅ consolidated_pr_items
   - ✅ rfx_documents
   - ✅ rfx_vendor_invitations
   - ✅ vendor_proposals
   - ✅ purchase_orders
   - ✅ po_line_items
   - ✅ goods_receiving_notes
   - ✅ grn_line_items
   - ✅ invoices
   - ✅ contracts
   - ✅ vendor_evaluations
   - ✅ cost_down_initiatives
   - ✅ audit_logs
   - ✅ notifications

---

## 3. Configure Storage Buckets

You need storage buckets for uploading documents and photos.

### Step 3.1: Create Storage Buckets
1. Click **Storage** from left sidebar
2. Click "+ New bucket"
3. Create the following buckets:

#### Bucket 1: supplier-documents
- **Name**: `supplier-documents`
- **Public**: ❌ No (keep private)
- **File size limit**: 50 MB
- **Allowed MIME types**: `application/pdf,image/*`

#### Bucket 2: grn-photos
- **Name**: `grn-photos`
- **Public**: ❌ No
- **File size limit**: 10 MB
- **Allowed MIME types**: `image/*`

#### Bucket 3: user-avatars
- **Name**: `user-avatars`
- **Public**: ✅ Yes
- **File size limit**: 5 MB
- **Allowed MIME types**: `image/*`

### Step 3.2: Set Storage Policies
For each bucket, you need to set access policies:

1. Click on the bucket name
2. Click "Policies" tab
3. Click "+ New Policy"

**For supplier-documents:**
```sql
-- Policy: Allow authenticated users to upload
CREATE POLICY "Authenticated users can upload supplier docs"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'supplier-documents');

-- Policy: Allow authenticated users to view
CREATE POLICY "Authenticated users can view supplier docs"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'supplier-documents');
```

**For grn-photos:**
```sql
-- Policy: Allow authenticated users to upload
CREATE POLICY "Authenticated users can upload GRN photos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'grn-photos');

-- Policy: Allow authenticated users to view
CREATE POLICY "Authenticated users can view GRN photos"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'grn-photos');
```

**For user-avatars:**
```sql
-- Policy: Public read access
CREATE POLICY "Public can view avatars"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'user-avatars');

-- Policy: Users can upload their own avatar
CREATE POLICY "Users can upload own avatar"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'user-avatars' AND (storage.foldername(name))[1] = auth.uid()::text);
```

---

## 4. Set Up Authentication

### Step 4.1: Configure Auth Settings
1. Go to **Authentication** → **Settings**
2. Under "Auth Providers", enable:
   - ✅ Email (default, already enabled)
   - Optional: Google, Microsoft for SSO
3. Under "Email Templates":
   - Customize confirmation email (optional)
   - Customize password reset email (optional)
4. Set **Site URL**: `http://localhost:5173` (for development)
5. Add **Redirect URLs**:
   - `http://localhost:5173/**`
   - Add production URL later

### Step 4.2: Disable Email Confirmation (Optional - Development Only)
**⚠️ For development only - re-enable in production!**

1. Go to **Authentication** → **Settings**
2. Scroll to "Email Auth"
3. Toggle OFF "Enable email confirmations"
4. This allows you to test without confirming emails

---

## 5. Configure Environment Variables

### Step 5.1: Update .env File
1. Open `.env` file in your project root
2. Replace the placeholder values with your actual credentials:

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFz...
```

**Where to find these:**
- Go to Supabase Dashboard → **Settings** → **API**
- Copy "Project URL" → paste as `VITE_SUPABASE_URL`
- Copy "Project API keys" → "anon public" → paste as `VITE_SUPABASE_ANON_KEY`

### Step 5.2: Restart Dev Server
```bash
# Stop your dev server (Ctrl+C)
# Start it again
npm run dev
```

---

## 6. Generate TypeScript Types (Optional but Recommended)

To get auto-generated types from your database schema:

### Step 6.1: Install Supabase CLI
```bash
npm install -g supabase
```

### Step 6.2: Login to Supabase
```bash
supabase login
```

### Step 6.3: Link Your Project
```bash
supabase link --project-ref xxxxxxxxxxxxx
```
Replace `xxxxxxxxxxxxx` with your project ref (found in Project Settings → General)

### Step 6.4: Generate Types
```bash
supabase gen types typescript --linked > src/lib/database.types.ts
```

This will overwrite the manual types with auto-generated ones from your database.

---

## 7. Test Your Setup

### Step 7.1: Create Test User
1. Open your application: `http://localhost:5173`
2. Try to sign up with:
   - Email: `admin@procurechain.co.ke`
   - Password: `TestPassword123!`
   - Full Name: `System Administrator`
   - Role: `admin`

### Step 7.2: Verify User in Supabase
1. Go to Supabase Dashboard → **Authentication** → **Users**
2. You should see your new user
3. Go to **Database** → **Table Editor** → `users`
4. You should see the user profile

### Step 7.3: Test Database Operations
Try creating a test supplier or PR from your app to verify database connectivity.

---

## 8. Deploy Row Level Security

Row Level Security (RLS) is already enabled in the schema, but you may want to customize policies.

### Current RLS Setup:
- ✅ Users can view all users but only update their own profile
- ✅ Suppliers viewable by all authenticated users
- ✅ Only procurement roles (admin, procurement_manager, buyer) can modify suppliers
- ✅ Users only see their own notifications
- ✅ Audit logs only viewable by admins

### To Add Custom Policies:
1. Go to **Database** → **Tables**
2. Click on a table (e.g., `purchase_requests`)
3. Click "Policies" tab
4. Click "+ New Policy"
5. Use the visual editor or write SQL

**Example: Allow users to view only their department's PRs**
```sql
CREATE POLICY "Users see own department PRs"
ON public.purchase_requests
FOR SELECT
TO authenticated
USING (
  department = (
    SELECT department FROM public.users WHERE id = auth.uid()
  )
  OR
  EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid()
    AND role IN ('admin', 'procurement_manager')
  )
);
```

---

## 9. Next Steps

### Integration Checklist:
- [ ] Replace mock data in components with real API calls
- [ ] Implement authentication flow (Login/Logout)
- [ ] Add loading states and error handling
- [ ] Implement real-time subscriptions for dashboards
- [ ] Set up file upload for supplier documents
- [ ] Configure email notifications (using Supabase Edge Functions)
- [ ] Add audit logging to critical operations
- [ ] Test approval workflows
- [ ] Implement search and filtering
- [ ] Add pagination for large datasets

### Example: Replace Mock Data

**Before (Mock Data):**
```typescript
const suppliers = [
  { id: 1, name: "ABC Ltd" },
  { id: 2, name: "XYZ Co" }
];
```

**After (Real Supabase Data):**
```typescript
import { getSuppliers } from '@/lib/api/suppliers';

const [suppliers, setSuppliers] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchSuppliers() {
    try {
      const data = await getSuppliers();
      setSuppliers(data);
    } catch (error) {
      console.error('Error fetching suppliers:', error);
    } finally {
      setLoading(false);
    }
  }
  fetchSuppliers();
}, []);
```

---

## 10. Kenyan Localization Features

Your app is already configured with Kenyan localization:

✅ **Currency**: KES (Kenyan Shillings)
✅ **Procurement Methods**: Based on PPDA Act 2015
- Open Tender
- Restricted Tender
- Request for Proposals (RFP)
- Request for Quotations (RFQ)
- Direct Procurement
- Framework Contracts

✅ **Compliance Documents**:
- KRA PIN Certificate
- Tax Compliance Certificate
- NSSF Compliance
- NHIF Compliance
- AGPO Certificate
- NCPWD Certificate
- County Business Permit

✅ **Tax Calculations**:
- VAT: 16%
- Withholding Tax: 6% (goods/services), 5% (professional fees), 10% (rent)

✅ **Counties**: All 47 Kenyan counties included

✅ **Banks**: Top 25 Kenyan banks pre-configured

---

## Troubleshooting

### Issue: "Missing Supabase environment variables"
**Solution**: Make sure `.env` file exists and contains correct values. Restart dev server.

### Issue: "Row Level Security policy violation"
**Solution**: Check if RLS policies are correctly set up. You can temporarily disable RLS for testing:
```sql
ALTER TABLE table_name DISABLE ROW LEVEL SECURITY;
```

### Issue: "Cannot upload files"
**Solution**: Verify storage buckets are created and policies allow authenticated users to upload.

### Issue: "Auth session not persisting"
**Solution**: Check that `persistSession: true` in `src/lib/supabase.ts`

---

## Support Resources

- 📖 [Supabase Documentation](https://supabase.com/docs)
- 💬 [Supabase Discord](https://discord.supabase.com)
- 🎥 [Supabase YouTube Channel](https://www.youtube.com/c/supabase)
- 📚 [React + Supabase Guide](https://supabase.com/docs/guides/getting-started/quickstarts/reactjs)

---

## Security Checklist Before Production

- [ ] Enable email confirmation for sign-ups
- [ ] Set strong database password
- [ ] Keep `service_role` key absolutely secret (never expose in frontend)
- [ ] Enable RLS on all tables
- [ ] Review and tighten RLS policies
- [ ] Set up proper CORS policies
- [ ] Enable MFA for admin accounts
- [ ] Set up database backups
- [ ] Configure rate limiting
- [ ] Add proper error handling (don't expose internal errors)
- [ ] Use environment variables for all secrets
- [ ] Set up monitoring and alerts

---

**Congratulations! 🎉 Your ProcureChain app is now connected to Supabase!**

For assistance, refer to the Supabase docs or the API service files in `src/lib/api/`.
