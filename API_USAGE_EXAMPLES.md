# ProcureChain API Usage Examples

Quick reference guide for using the Supabase API services in your React components.

## Table of Contents
- [Authentication](#authentication)
- [Suppliers](#suppliers)
- [Purchase Requests](#purchase-requests)
- [Real-time Subscriptions](#real-time-subscriptions)
- [Error Handling](#error-handling)
- [Using Kenyan Localization](#using-kenyan-localization)

---

## Authentication

### Sign Up New User
```typescript
import { signUp } from '@/lib/api/auth';

async function handleSignUp() {
  try {
    const data = await signUp({
      email: 'john@example.com',
      password: 'SecurePass123!',
      fullName: 'John Doe',
      role: 'buyer',
      department: 'Procurement',
      phone: '+254712345678'
    });

    toast.success('Account created successfully!');
  } catch (error) {
    toast.error(error.message);
  }
}
```

### Sign In
```typescript
import { signIn } from '@/lib/api/auth';

async function handleSignIn() {
  try {
    const { user, session } = await signIn({
      email: 'john@example.com',
      password: 'SecurePass123!'
    });

    // Redirect to dashboard
    navigate('/dashboard');
  } catch (error) {
    toast.error('Invalid credentials');
  }
}
```

### Get Current User
```typescript
import { getCurrentUser } from '@/lib/api/auth';
import { useEffect, useState } from 'react';

function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const data = await getCurrentUser();
        setUser(data);
      } catch (error) {
        console.error('Not authenticated');
      }
    }
    fetchUser();
  }, []);

  return <div>Welcome, {user?.full_name}</div>;
}
```

### Sign Out
```typescript
import { signOut } from '@/lib/api/auth';

async function handleSignOut() {
  await signOut();
  navigate('/login');
}
```

### Listen to Auth Changes
```typescript
import { onAuthStateChange } from '@/lib/api/auth';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const { data: { subscription } } = onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN') {
        console.log('User signed in:', session.user);
      }
      if (event === 'SIGNED_OUT') {
        console.log('User signed out');
      }
    });

    return () => subscription.unsubscribe();
  }, []);
}
```

---

## Suppliers

### Fetch All Suppliers
```typescript
import { getSuppliers } from '@/lib/api/suppliers';
import { useEffect, useState } from 'react';

function SupplierList() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSuppliers() {
      try {
        const data = await getSuppliers();
        setSuppliers(data);
      } catch (error) {
        toast.error('Failed to load suppliers');
      } finally {
        setLoading(false);
      }
    }
    fetchSuppliers();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <ul>
      {suppliers.map(s => (
        <li key={s.id}>{s.company_name}</li>
      ))}
    </ul>
  );
}
```

### Fetch Suppliers with Filters
```typescript
import { getSuppliers } from '@/lib/api/suppliers';

async function fetchActiveSuppliers() {
  const suppliers = await getSuppliers({
    status: 'active',
    county: 'Nairobi',
    agpo_certified: true
  });
  return suppliers;
}
```

### Get Single Supplier (with documents)
```typescript
import { getSupplier } from '@/lib/api/suppliers';

async function fetchSupplierDetails(id: string) {
  const supplier = await getSupplier(id);
  console.log('Supplier:', supplier);
  console.log('Documents:', supplier.supplier_documents);
}
```

### Create New Supplier
```typescript
import { createSupplier } from '@/lib/api/suppliers';
import { toast } from 'sonner';

async function handleCreateSupplier(formData) {
  try {
    const newSupplier = await createSupplier({
      supplier_code: 'SUP-' + Date.now(),
      company_name: formData.companyName,
      business_entity_type: 'limited-company',
      registration_number: formData.registrationNumber,
      kra_pin: formData.kraPin,
      physical_address: formData.address,
      county: formData.county,
      city: formData.city,
      email: formData.email,
      phone: formData.phone,
      contact_person_name: formData.contactName,
      contact_person_phone: formData.contactPhone,
      contact_person_email: formData.contactEmail,
      bank_name: formData.bankName,
      bank_account_number: formData.accountNumber,
      bank_branch: formData.bankBranch,
      status: 'pending',
      agpo_certified: formData.agpoCertified || false,
      ncpwd_certified: formData.ncpwdCertified || false,
      created_by: (await getCurrentUser()).id
    });

    toast.success('Supplier created successfully!');
    return newSupplier;
  } catch (error) {
    toast.error('Failed to create supplier: ' + error.message);
  }
}
```

### Update Supplier
```typescript
import { updateSupplier } from '@/lib/api/suppliers';

async function approveSupplier(supplierId: string) {
  await updateSupplier(supplierId, {
    status: 'active',
    rating: 5.0
  });
  toast.success('Supplier approved!');
}
```

### Upload Supplier Document
```typescript
import { uploadSupplierDocument } from '@/lib/api/suppliers';

async function handleDocumentUpload(supplierId: string, file: File) {
  try {
    const doc = await uploadSupplierDocument(
      supplierId,
      file,
      'tax-compliance'
    );
    toast.success('Document uploaded successfully!');
  } catch (error) {
    toast.error('Upload failed');
  }
}
```

### Get Supplier Performance
```typescript
import { getSupplierPerformance } from '@/lib/api/suppliers';

async function loadPerformanceMetrics(supplierId: string) {
  const evaluations = await getSupplierPerformance(supplierId);
  console.log('Latest evaluation:', evaluations[0]);
}
```

---

## Purchase Requests

### Fetch All PRs
```typescript
import { getPurchaseRequests } from '@/lib/api/purchase-requests';

async function loadPRs() {
  const prs = await getPurchaseRequests({
    status: 'pending_approval',
    department: 'Engineering',
    priority: 'high'
  });
  return prs;
}
```

### Get Single PR with Line Items
```typescript
import { getPurchaseRequest } from '@/lib/api/purchase-requests';

async function loadPRDetails(prId: string) {
  const pr = await getPurchaseRequest(prId);
  console.log('PR:', pr);
  console.log('Line Items:', pr.pr_line_items);
  console.log('Requested By:', pr.requested_by.full_name);
}
```

### Create New PR with Line Items
```typescript
import { createPurchaseRequest } from '@/lib/api/purchase-requests';
import { getCurrentUser } from '@/lib/api/auth';

async function handleCreatePR(formData) {
  const currentUser = await getCurrentUser();

  const pr = {
    pr_number: 'PR-' + Date.now(),
    title: formData.title,
    department: currentUser.department,
    requested_by: currentUser.id,
    category: formData.category,
    procurement_method: 'open-tender',
    description: formData.description,
    total_value: formData.totalValue,
    priority: formData.priority,
    required_by_date: formData.requiredByDate,
    justification: formData.justification,
    status: 'draft'
  };

  const lineItems = formData.items.map(item => ({
    item_code: item.code,
    item_name: item.name,
    description: item.description,
    quantity: item.quantity,
    unit_of_measure: item.uom,
    estimated_unit_price: item.unitPrice,
    estimated_total_price: item.quantity * item.unitPrice
  }));

  const result = await createPurchaseRequest(pr, lineItems);
  toast.success('PR created successfully!');
  return result;
}
```

### Approve/Reject PR
```typescript
import { updatePRStatus } from '@/lib/api/purchase-requests';

async function handleApprovePR(prId: string) {
  await updatePRStatus(prId, 'approved', null, 'Approved by manager');
  toast.success('PR approved!');
}

async function handleRejectPR(prId: string, reason: string) {
  await updatePRStatus(prId, 'rejected', null, reason);
  toast.error('PR rejected');
}
```

### Get My Pending Approvals
```typescript
import { getMyPendingApprovals } from '@/lib/api/purchase-requests';

function PendingApprovals() {
  const [approvals, setApprovals] = useState([]);

  useEffect(() => {
    async function loadApprovals() {
      const data = await getMyPendingApprovals();
      setApprovals(data);
    }
    loadApprovals();
  }, []);

  return (
    <div>
      <h2>Pending Approvals ({approvals.length})</h2>
      {approvals.map(pr => (
        <div key={pr.id}>
          <h3>{pr.title}</h3>
          <button onClick={() => handleApprovePR(pr.id)}>Approve</button>
          <button onClick={() => handleRejectPR(pr.id, 'Not in budget')}>Reject</button>
        </div>
      ))}
    </div>
  );
}
```

---

## Real-time Subscriptions

### Subscribe to Supplier Changes
```typescript
import { subscribeToSuppliers } from '@/lib/api/suppliers';
import { useEffect } from 'react';

function SupplierDashboard() {
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    // Subscribe to real-time changes
    const subscription = subscribeToSuppliers((payload) => {
      console.log('Change received!', payload);

      if (payload.eventType === 'INSERT') {
        setSuppliers(prev => [...prev, payload.new]);
      }

      if (payload.eventType === 'UPDATE') {
        setSuppliers(prev =>
          prev.map(s => s.id === payload.new.id ? payload.new : s)
        );
      }

      if (payload.eventType === 'DELETE') {
        setSuppliers(prev =>
          prev.filter(s => s.id !== payload.old.id)
        );
      }
    });

    // Cleanup subscription on unmount
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return <div>Suppliers: {suppliers.length}</div>;
}
```

### Subscribe to PR Changes
```typescript
import { subscribeToPurchaseRequests } from '@/lib/api/purchase-requests';

useEffect(() => {
  const channel = subscribeToPurchaseRequests((payload) => {
    console.log('PR updated:', payload);
    toast.info(`PR ${payload.new.pr_number} has been updated`);
  });

  return () => channel.unsubscribe();
}, []);
```

---

## Error Handling

### Best Practice Error Handling
```typescript
import { getSuppliers } from '@/lib/api/suppliers';
import { toast } from 'sonner';

async function fetchSuppliersWithErrorHandling() {
  try {
    setLoading(true);
    setError(null);

    const data = await getSuppliers();
    setSuppliers(data);

  } catch (error) {
    console.error('Error fetching suppliers:', error);

    // User-friendly error message
    if (error.message.includes('JWT')) {
      toast.error('Session expired. Please login again.');
      navigate('/login');
    } else if (error.message.includes('network')) {
      toast.error('Network error. Please check your connection.');
    } else {
      toast.error('Failed to load suppliers. Please try again.');
    }

    setError(error.message);

  } finally {
    setLoading(false);
  }
}
```

---

## Using Kenyan Localization

### Format Currency
```typescript
import { formatKES, formatNumber } from '@/lib/localization';

const amount = 1250000;
const formattedAmount = formatKES(amount); // "KSh 1,250,000.00"

const quantity = 1234.56;
const formattedQty = formatNumber(quantity, 2); // "1,234.56"
```

### Format Dates
```typescript
import { formatDate, formatDateTime } from '@/lib/localization';

const date = new Date();
const formattedDate = formatDate(date); // "15/11/2025" (DD/MM/YYYY)
const formattedDateTime = formatDateTime(date); // "15/11/2025, 14:30"
```

### Calculate Taxes
```typescript
import { calculateVAT, addVAT, calculateWithholdingTax } from '@/lib/localization';

const subtotal = 100000;

const vatAmount = calculateVAT(subtotal); // 16,000 (16%)
const totalWithVAT = addVAT(subtotal); // 116,000

const whtGoods = calculateWithholdingTax(subtotal, 'goods'); // 6,000 (6%)
const whtServices = calculateWithholdingTax(subtotal, 'services'); // 6,000 (6%)
const whtRent = calculateWithholdingTax(subtotal, 'rent'); // 10,000 (10%)
```

### Use Kenyan Dropdowns
```typescript
import { localization } from '@/lib/localization';

// Procurement Methods
<select>
  {localization.procurementMethods.map(method => (
    <option key={method.value} value={method.value}>
      {method.label}
    </option>
  ))}
</select>

// Counties
<select>
  {localization.counties.map(county => (
    <option key={county} value={county}>{county}</option>
  ))}
</select>

// Banks
<select>
  {localization.banks.map(bank => (
    <option key={bank} value={bank}>{bank}</option>
  ))}
</select>

// Business Entity Types
<select>
  {localization.businessEntityTypes.map(type => (
    <option key={type.value} value={type.value}>
      {type.label}
    </option>
  ))}
</select>
```

---

## Complete Component Example

Here's a full example combining everything:

```typescript
import { useEffect, useState } from 'react';
import { getSuppliers, createSupplier, subscribeToSuppliers } from '@/lib/api/suppliers';
import { formatKES, localization } from '@/lib/localization';
import { toast } from 'sonner';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function SupplierManagementPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // Load suppliers on mount
  useEffect(() => {
    loadSuppliers();
  }, [filter]);

  // Subscribe to real-time updates
  useEffect(() => {
    const subscription = subscribeToSuppliers((payload) => {
      if (payload.eventType === 'INSERT') {
        setSuppliers(prev => [payload.new, ...prev]);
        toast.success(`New supplier added: ${payload.new.company_name}`);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function loadSuppliers() {
    try {
      setLoading(true);
      const data = await getSuppliers({
        status: filter === 'all' ? undefined : filter
      });
      setSuppliers(data);
    } catch (error) {
      toast.error('Failed to load suppliers');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button onClick={() => setFilter('all')}>All</Button>
        <Button onClick={() => setFilter('active')}>Active</Button>
        <Button onClick={() => setFilter('pending')}>Pending</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {suppliers.map(supplier => (
          <Card key={supplier.id} className="p-4">
            <h3 className="font-bold">{supplier.company_name}</h3>
            <p className="text-sm text-muted-foreground">{supplier.county}</p>
            <p className="text-sm">Rating: {supplier.rating || 'N/A'}</p>
            <p className="text-sm">Status: {supplier.status}</p>
            {supplier.agpo_certified && (
              <span className="text-xs bg-green-100 px-2 py-1 rounded">
                AGPO Certified
              </span>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
```

---

## Tips for Best Performance

1. **Use React Query** (optional but recommended):
```bash
npm install @tanstack/react-query
```

2. **Implement pagination** for large datasets
3. **Add debounce** to search inputs
4. **Cache frequently accessed data**
5. **Use optimistic updates** for better UX
6. **Implement proper loading states**
7. **Handle offline scenarios** gracefully

---

Happy coding! 🚀
