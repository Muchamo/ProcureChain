import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from './ui/table';
import { 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Edit, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle, 
  Users, 
  Download, 
  Upload, 
  Send, 
  Copy,
  DollarSign,
  TrendingUp,
  Calendar,
  User,
  Building2,
  Package,
  X,
  FileCheck,
  UserCheck,
  Shield,
  Award,
  Globe,
  Phone,
  Mail,
  MapPin,
  Star,
  Percent
} from 'lucide-react';

// Types for Supplier Management
interface SupplierDocument {
  id: string;
  name: string;
  type: 'company_registration' | 'tax_certificate' | 'business_license' | 'bank_reference' | 'quality_certificate' | 'insurance' | 'financial_statement';
  status: 'valid' | 'expired' | 'expiring_soon' | 'missing' | 'pending_verification';
  uploadDate?: string;
  expiryDate?: string;
  verifiedBy?: string;
  verificationDate?: string;
  fileSize?: string;
}

interface SupplierContact {
  name: string;
  position: string;
  email: string;
  phone: string;
  isPrimary: boolean;
}

interface Supplier {
  id: string;
  supplierCode: string;
  name: string;
  companyType: 'PT' | 'CV' | 'UD' | 'Koperasi' | 'Individual';
  registrationNumber: string;
  taxNumber: string;
  address: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  contacts: SupplierContact[];
  website?: string;
  establishedYear: number;
  employeeCount: string;
  businessType: string;
  categories: string[];
  annualRevenue?: number;
  bankDetails: {
    bankName: string;
    accountNumber: string;
    accountName: string;
    branchName: string;
  };
  certifications: string[];
  qualityRating: number;
  deliveryRating: number;
  overallRating: number;
  status: 'active' | 'inactive' | 'suspended' | 'pending_verification' | 'rejected';
  verificationStatus: 'verified' | 'pending' | 'requires_documents' | 'rejected';
  registrationDate: string;
  lastVerificationDate?: string;
  nextVerificationDate?: string;
  documents: SupplierDocument[];
  completionPercentage: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  notes: string;
  assignedManager?: string;
  totalOrders?: number;
  totalValue?: number;
  lastOrderDate?: string;
}

// Sample Suppliers Data
const sampleSuppliers: Supplier[] = [
  {
    id: 'sup-001',
    supplierCode: 'SUP-2024-001',
    name: 'PT Global Manufacturing Solutions',
    companyType: 'PT',
    registrationNumber: 'REG-GMS-2024-001',
    taxNumber: 'NPWP-001234567890',
    address: {
      street: 'Jl. Industri Raya No. 150',
      city: 'Jakarta Timur',
      province: 'DKI Jakarta',
      postalCode: '13920',
      country: 'Indonesia'
    },
    contacts: [
      {
        name: 'Robert Johnson',
        position: 'Sales Manager',
        email: 'robert.johnson@globalmanufacturing.co.id',
        phone: '+62 21 5556789',
        isPrimary: true
      }
    ],
    website: 'www.globalmanufacturing.co.id',
    establishedYear: 2010,
    employeeCount: '200-500',
    businessType: 'Manufacturing Equipment Supplier',
    categories: ['Industrial Equipment', 'Manufacturing Tools', 'Machinery'],
    annualRevenue: 150000000000,
    bankDetails: {
      bankName: 'Bank Mandiri',
      accountNumber: '1370012345678',
      accountName: 'PT Global Manufacturing Solutions',
      branchName: 'Kemayoran'
    },
    certifications: ['ISO 9001:2015', 'ISO 14001', 'OHSAS 18001'],
    qualityRating: 4.8,
    deliveryRating: 4.6,
    overallRating: 4.7,
    status: 'active',
    verificationStatus: 'verified',
    registrationDate: '2024-01-15',
    lastVerificationDate: '2024-02-01',
    nextVerificationDate: '2025-02-01',
    documents: [
      {
        id: 'doc-1',
        name: 'Company Registration Certificate',
        type: 'company_registration',
        status: 'valid',
        uploadDate: '2024-01-15',
        expiryDate: '2025-01-15',
        verifiedBy: 'Legal Team',
        verificationDate: '2024-01-16',
        fileSize: '2.3 MB'
      },
      {
        id: 'doc-2',
        name: 'Tax Certificate (NPWP)',
        type: 'tax_certificate',
        status: 'valid',
        uploadDate: '2024-01-15',
        expiryDate: '2025-12-31',
        verifiedBy: 'Finance Team',
        verificationDate: '2024-01-17',
        fileSize: '1.8 MB'
      },
      {
        id: 'doc-3',
        name: 'ISO 9001:2015 Certificate',
        type: 'quality_certificate',
        status: 'valid',
        uploadDate: '2024-01-20',
        expiryDate: '2027-01-20',
        verifiedBy: 'Quality Team',
        verificationDate: '2024-01-22',
        fileSize: '3.1 MB'
      }
    ],
    completionPercentage: 95,
    riskLevel: 'low',
    notes: 'Excellent supplier with strong track record',
    assignedManager: 'Jennifer Liu',
    totalOrders: 24,
    totalValue: 8500000000,
    lastOrderDate: '2024-02-20'
  },
  {
    id: 'sup-002',
    supplierCode: 'SUP-2024-002',
    name: 'CV Teknologi Prima Indonesia',
    companyType: 'CV',
    registrationNumber: 'REG-TPI-2024-002',
    taxNumber: 'NPWP-002345678901',
    address: {
      street: 'Jl. Teknologi No. 88',
      city: 'Bandung',
      province: 'Jawa Barat',
      postalCode: '40132',
      country: 'Indonesia'
    },
    contacts: [
      {
        name: 'Ahmad Susanto',
        position: 'Director',
        email: 'ahmad.susanto@teknologiprima.co.id',
        phone: '+62 22 7776543',
        isPrimary: true
      }
    ],
    website: 'www.teknologiprima.co.id',
    establishedYear: 2018,
    employeeCount: '50-100',
    businessType: 'IT Solutions Provider',
    categories: ['Information Technology', 'Software', 'Hardware'],
    annualRevenue: 35000000000,
    bankDetails: {
      bankName: 'Bank BCA',
      accountNumber: '0123456789',
      accountName: 'CV Teknologi Prima Indonesia',
      branchName: 'Bandung Utara'
    },
    certifications: ['ISO 27001', 'Microsoft Gold Partner'],
    qualityRating: 4.5,
    deliveryRating: 4.3,
    overallRating: 4.4,
    status: 'active',
    verificationStatus: 'verified',
    registrationDate: '2024-01-20',
    lastVerificationDate: '2024-02-05',
    nextVerificationDate: '2025-02-05',
    documents: [
      {
        id: 'doc-4',
        name: 'Company Registration Certificate',
        type: 'company_registration',
        status: 'valid',
        uploadDate: '2024-01-20',
        expiryDate: '2026-01-20',
        verifiedBy: 'Legal Team',
        verificationDate: '2024-01-21',
        fileSize: '1.9 MB'
      },
      {
        id: 'doc-5',
        name: 'ISO 27001 Certificate',
        type: 'quality_certificate',
        status: 'valid',
        uploadDate: '2024-01-22',
        expiryDate: '2027-01-22',
        verifiedBy: 'IT Security Team',
        verificationDate: '2024-01-24',
        fileSize: '2.7 MB'
      }
    ],
    completionPercentage: 88,
    riskLevel: 'low',
    notes: 'Reliable IT supplier with good technical capabilities',
    assignedManager: 'Carlos Rivera',
    totalOrders: 18,
    totalValue: 4200000000,
    lastOrderDate: '2024-02-18'
  },
  {
    id: 'sup-003',
    supplierCode: 'SUP-2024-003',
    name: 'PT Sumber Bahan Kimia',
    companyType: 'PT',
    registrationNumber: 'REG-SBK-2024-003',
    taxNumber: 'NPWP-003456789012',
    address: {
      street: 'Jl. Kimia Industri No. 25',
      city: 'Cikarang',
      province: 'Jawa Barat',
      postalCode: '17530',
      country: 'Indonesia'
    },
    contacts: [
      {
        name: 'Dr. Lisa Rodriguez',
        position: 'Technical Director',
        email: 'lisa.rodriguez@sbkimia.co.id',
        phone: '+62 21 8887654',
        isPrimary: true
      }
    ],
    website: 'www.sbkimia.co.id',
    establishedYear: 2012,
    employeeCount: '100-200',
    businessType: 'Chemical Supplier',
    categories: ['Industrial Chemicals', 'Laboratory Reagents'],
    annualRevenue: 85000000000,
    bankDetails: {
      bankName: 'Bank BNI',
      accountNumber: '9876543210',
      accountName: 'PT Sumber Bahan Kimia',
      branchName: 'Cikarang'
    },
    certifications: ['ISO 9001:2015', 'REACH Compliance'],
    qualityRating: 4.6,
    deliveryRating: 4.2,
    overallRating: 4.4,
    status: 'active',
    verificationStatus: 'verified',
    registrationDate: '2024-01-10',
    lastVerificationDate: '2024-01-25',
    nextVerificationDate: '2025-01-25',
    documents: [
      {
        id: 'doc-6',
        name: 'Business License',
        type: 'business_license',
        status: 'expiring_soon',
        uploadDate: '2024-01-10',
        expiryDate: '2024-03-15',
        verifiedBy: 'Legal Team',
        verificationDate: '2024-01-11',
        fileSize: '2.1 MB'
      },
      {
        id: 'doc-7',
        name: 'REACH Compliance Certificate',
        type: 'quality_certificate',
        status: 'valid',
        uploadDate: '2024-01-12',
        expiryDate: '2025-06-30',
        verifiedBy: 'Environmental Team',
        verificationDate: '2024-01-15',
        fileSize: '4.2 MB'
      }
    ],
    completionPercentage: 92,
    riskLevel: 'medium',
    notes: 'Chemical supplier with expiring licenses',
    assignedManager: 'Dr. Elena Rodriguez',
    totalOrders: 32,
    totalValue: 12500000000,
    lastOrderDate: '2024-02-22'
  },
  {
    id: 'sup-004',
    supplierCode: 'SUP-2024-004',
    name: 'CV Logistik Nusantara',
    companyType: 'CV',
    registrationNumber: 'REG-LN-2024-004',
    taxNumber: 'NPWP-004567890123',
    address: {
      street: 'Jl. Cargo Terminal No. 45',
      city: 'Surabaya',
      province: 'Jawa Timur',
      postalCode: '60175',
      country: 'Indonesia'
    },
    contacts: [
      {
        name: 'Budi Santoso',
        position: 'Operations Manager',
        email: 'budi.santoso@logistiknusantara.co.id',
        phone: '+62 31 7778888',
        isPrimary: true
      }
    ],
    website: 'www.logistiknusantara.co.id',
    establishedYear: 2015,
    employeeCount: '100-200',
    businessType: 'Logistics & Transportation Services',
    categories: ['Transportation', 'Warehousing', 'Distribution'],
    annualRevenue: 45000000000,
    bankDetails: {
      bankName: 'Bank BRI',
      accountNumber: '5678901234',
      accountName: 'CV Logistik Nusantara',
      branchName: 'Surabaya Utara'
    },
    certifications: ['ISO 9001:2015', 'HACCP'],
    qualityRating: 4.3,
    deliveryRating: 4.7,
    overallRating: 4.5,
    status: 'active',
    verificationStatus: 'pending',
    registrationDate: '2024-02-01',
    lastVerificationDate: '2024-02-10',
    nextVerificationDate: '2025-02-10',
    documents: [
      {
        id: 'doc-8',
        name: 'Transportation License',
        type: 'business_license',
        status: 'valid',
        uploadDate: '2024-02-01',
        expiryDate: '2024-12-31',
        verifiedBy: 'Operations Team',
        verificationDate: '2024-02-03',
        fileSize: '2.8 MB'
      },
      {
        id: 'doc-9',
        name: 'Insurance Certificate',
        type: 'insurance',
        status: 'pending_verification',
        uploadDate: '2024-02-05',
        expiryDate: '2025-02-05',
        fileSize: '1.5 MB'
      }
    ],
    completionPercentage: 75,
    riskLevel: 'medium',
    notes: 'Reliable logistics partner, pending document verification',
    assignedManager: 'Michael Wong',
    totalOrders: 15,
    totalValue: 2800000000,
    lastOrderDate: '2024-02-25'
  },
  {
    id: 'sup-005',
    supplierCode: 'SUP-2024-005',
    name: 'PT Konstruksi Bangunan Teknik',
    companyType: 'PT',
    registrationNumber: 'REG-KBT-2024-005',
    taxNumber: 'NPWP-005678901234',
    address: {
      street: 'Jl. Konstruksi No. 120',
      city: 'Tangerang',
      province: 'Banten',
      postalCode: '15117',
      country: 'Indonesia'
    },
    contacts: [
      {
        name: 'Ir. Sari Dewi',
        position: 'Project Manager',
        email: 'sari.dewi@konstruksiteknik.co.id',
        phone: '+62 21 9998877',
        isPrimary: true
      }
    ],
    website: 'www.konstruksiteknik.co.id',
    establishedYear: 2008,
    employeeCount: '500+',
    businessType: 'Construction & Engineering Services',
    categories: ['Civil Engineering', 'Mechanical Engineering', 'Electrical Systems'],
    annualRevenue: 280000000000,
    bankDetails: {
      bankName: 'Bank BTN',
      accountNumber: '7890123456',
      accountName: 'PT Konstruksi Bangunan Teknik',
      branchName: 'Tangerang'
    },
    certifications: ['ISO 9001:2015', 'OHSAS 18001', 'ISO 14001'],
    qualityRating: 4.4,
    deliveryRating: 4.1,
    overallRating: 4.2,
    status: 'active',
    verificationStatus: 'verified',
    registrationDate: '2024-01-05',
    lastVerificationDate: '2024-01-20',
    nextVerificationDate: '2025-01-20',
    documents: [
      {
        id: 'doc-10',
        name: 'Construction License Grade 7',
        type: 'business_license',
        status: 'valid',
        uploadDate: '2024-01-05',
        expiryDate: '2025-12-31',
        verifiedBy: 'Engineering Team',
        verificationDate: '2024-01-08',
        fileSize: '3.4 MB'
      },
      {
        id: 'doc-11',
        name: 'Safety Management Certificate',
        type: 'quality_certificate',
        status: 'valid',
        uploadDate: '2024-01-10',
        expiryDate: '2027-01-10',
        verifiedBy: 'Safety Team',
        verificationDate: '2024-01-12',
        fileSize: '2.9 MB'
      }
    ],
    completionPercentage: 90,
    riskLevel: 'low',
    notes: 'Experienced construction contractor with good safety record',
    assignedManager: 'David Kim',
    totalOrders: 8,
    totalValue: 15600000000,
    lastOrderDate: '2024-02-15'
  },
  {
    id: 'sup-006',
    supplierCode: 'SUP-2024-006',
    name: 'UD Sumber Rejeki Mandiri',
    companyType: 'UD',
    registrationNumber: 'REG-SRM-2024-006',
    taxNumber: 'NPWP-006789012345',
    address: {
      street: 'Jl. Perdagangan No. 67',
      city: 'Semarang',
      province: 'Jawa Tengah',
      postalCode: '50131',
      country: 'Indonesia'
    },
    contacts: [
      {
        name: 'Handi Wijaya',
        position: 'Owner',
        email: 'handi.wijaya@sumberrejeki.co.id',
        phone: '+62 24 8887766',
        isPrimary: true
      }
    ],
    establishedYear: 2020,
    employeeCount: '10-50',
    businessType: 'Office Supplies & Stationery',
    categories: ['Office Equipment', 'Stationery', 'Paper Products'],
    annualRevenue: 8500000000,
    bankDetails: {
      bankName: 'Bank Jateng',
      accountNumber: '1122334455',
      accountName: 'UD Sumber Rejeki Mandiri',
      branchName: 'Semarang Tengah'
    },
    certifications: ['Halal Certificate'],
    qualityRating: 4.0,
    deliveryRating: 4.2,
    overallRating: 4.1,
    status: 'active',
    verificationStatus: 'requires_documents',
    registrationDate: '2024-02-10',
    documents: [
      {
        id: 'doc-12',
        name: 'Business Registration (SIUP)',
        type: 'business_license',
        status: 'valid',
        uploadDate: '2024-02-10',
        expiryDate: '2029-02-10',
        verifiedBy: 'Legal Team',
        verificationDate: '2024-02-12',
        fileSize: '1.7 MB'
      },
      {
        id: 'doc-13',
        name: 'Tax Certificate',
        type: 'tax_certificate',
        status: 'missing',
        fileSize: '0 MB'
      }
    ],
    completionPercentage: 65,
    riskLevel: 'medium',
    notes: 'Small supplier, missing some documentation',
    assignedManager: 'Lisa Martinez',
    totalOrders: 12,
    totalValue: 850000000,
    lastOrderDate: '2024-02-28'
  },
  {
    id: 'sup-007',
    supplierCode: 'SUP-2024-007',
    name: 'PT Digital Inovasi Teknologi',
    companyType: 'PT',
    registrationNumber: 'REG-DIT-2024-007',
    taxNumber: 'NPWP-007890123456',
    address: {
      street: 'Jl. Innovation Hub No. 25',
      city: 'Yogyakarta',
      province: 'DI Yogyakarta',
      postalCode: '55161',
      country: 'Indonesia'
    },
    contacts: [
      {
        name: 'Dr. Maria Santos',
        position: 'CTO',
        email: 'maria.santos@digitalinovasi.co.id',
        phone: '+62 274 556677',
        isPrimary: true
      }
    ],
    website: 'www.digitalinovasi.co.id',
    establishedYear: 2019,
    employeeCount: '50-100',
    businessType: 'Software Development & Digital Solutions',
    categories: ['Software Development', 'Mobile Apps', 'Cloud Solutions'],
    annualRevenue: 62000000000,
    bankDetails: {
      bankName: 'Bank CIMB Niaga',
      accountNumber: '8901234567',
      accountName: 'PT Digital Inovasi Teknologi',
      branchName: 'Yogyakarta'
    },
    certifications: ['ISO 27001', 'CMMI Level 3'],
    qualityRating: 4.6,
    deliveryRating: 4.4,
    overallRating: 4.5,
    status: 'active',
    verificationStatus: 'verified',
    registrationDate: '2024-01-25',
    lastVerificationDate: '2024-02-08',
    nextVerificationDate: '2025-02-08',
    documents: [
      {
        id: 'doc-14',
        name: 'Software Development License',
        type: 'business_license',
        status: 'valid',
        uploadDate: '2024-01-25',
        expiryDate: '2026-01-25',
        verifiedBy: 'IT Team',
        verificationDate: '2024-01-28',
        fileSize: '2.2 MB'
      },
      {
        id: 'doc-15',
        name: 'CMMI Level 3 Certificate',
        type: 'quality_certificate',
        status: 'valid',
        uploadDate: '2024-01-30',
        expiryDate: '2027-01-30',
        verifiedBy: 'Quality Team',
        verificationDate: '2024-02-02',
        fileSize: '3.8 MB'
      }
    ],
    completionPercentage: 92,
    riskLevel: 'low',
    notes: 'Innovative software company with high-quality development capabilities',
    assignedManager: 'Alex Wong',
    totalOrders: 6,
    totalValue: 3200000000,
    lastOrderDate: '2024-02-20'
  }
];

export function SupplierManagementDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedSupplier, setSelectedSupplier] = useState<string>('');
  const [showKPIDetails, setShowKPIDetails] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const config = {
      active: { label: 'Active', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      verified: { label: 'Verified', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      expiring_soon: { label: 'Expiring Soon', className: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle },
      missing: { label: 'Missing', className: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.pending;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const openKPIDetails = (type: string) => {
    setShowKPIDetails(type);
  };

  // Calculate KPI data
  const totalSuppliers = sampleSuppliers.length;
  const verifiedSuppliers = sampleSuppliers.filter(s => s.verificationStatus === 'verified');
  const expiringDocuments = sampleSuppliers.filter(s => 
    s.documents.some(doc => doc.status === 'expiring_soon' || doc.status === 'expired')
  );
  const avgCompletion = Math.round(
    sampleSuppliers.reduce((sum, s) => sum + s.completionPercentage, 0) / totalSuppliers
  );

  const getDataByKPI = (type: string) => {
    switch (type) {
      case 'total_suppliers':
        return sampleSuppliers;
      case 'verified':
        return verifiedSuppliers;
      case 'expiring_docs':
        return expiringDocuments;
      case 'avg_completion':
        return sampleSuppliers;
      default:
        return [];
    }
  };

  const renderKPIDetailsModal = () => {
    if (!showKPIDetails) return null;

    const data = getDataByKPI(showKPIDetails);
    const titles = {
      total_suppliers: 'All Suppliers',
      verified: 'Verified Suppliers',
      expiring_docs: 'Suppliers with Expiring Documents',
      avg_completion: 'Supplier Profile Completion'
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-7xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{titles[showKPIDetails as keyof typeof titles]}</CardTitle>
                <CardDescription>
                  {data.length} supplier{data.length !== 1 ? 's' : ''} found
                  {showKPIDetails === 'avg_completion' && ` • Average Completion: ${avgCompletion}%`}
                </CardDescription>
              </div>
              <Button variant="outline" onClick={() => setShowKPIDetails('')}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Supplier Details</TableHead>
                  <TableHead>Business Information</TableHead>
                  <TableHead>Verification Status</TableHead>
                  <TableHead>Document Status</TableHead>
                  <TableHead>Performance</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((supplier) => (
                  <TableRow key={supplier.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{supplier.name}</div>
                        <div className="text-sm text-muted-foreground">{supplier.supplierCode}</div>
                        <div className="text-xs text-muted-foreground">{supplier.companyType}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{supplier.businessType}</div>
                        <div className="text-sm text-muted-foreground">Est. {supplier.establishedYear}</div>
                        <div className="text-sm text-muted-foreground">{supplier.employeeCount} employees</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {getStatusBadge(supplier.status)}
                        {getStatusBadge(supplier.verificationStatus)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={supplier.completionPercentage} className="h-2 w-20" />
                        <div className="text-xs text-muted-foreground">
                          {supplier.completionPercentage}% complete
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">{supplier.overallRating.toFixed(1)}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {supplier.totalOrders || 0} orders
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" onClick={() => setSelectedSupplier(supplier.id)}>
                        <Eye className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Supplier/Vendor Management</h2>
          <p className="text-muted-foreground">Comprehensive supplier relationship management and performance evaluation</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Suppliers
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Supplier
          </Button>
        </div>
      </div>

      {/* KPI Cards - Clickable */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('total_suppliers')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{totalSuppliers}</div>
                <div className="text-sm text-muted-foreground">Total Suppliers</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('verified')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <UserCheck className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{verifiedSuppliers.length}</div>
                <div className="text-sm text-muted-foreground">Verified</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('expiring_docs')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">{expiringDocuments.length}</div>
                <div className="text-sm text-muted-foreground">Document Expiring</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('avg_completion')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Percent className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium">{avgCompletion}%</div>
                <div className="text-sm text-muted-foreground">AVG Kelengkapan</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="suppliers">All Suppliers</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Supplier Summary</CardTitle>
              <CardDescription>Overview of supplier portfolio and key metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Business Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Completion</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleSuppliers.map((supplier) => (
                    <TableRow key={supplier.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{supplier.name}</div>
                          <div className="text-sm text-muted-foreground">{supplier.supplierCode}</div>
                        </div>
                      </TableCell>
                      <TableCell>{supplier.businessType}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {getStatusBadge(supplier.status)}
                          {getStatusBadge(supplier.verificationStatus)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Progress value={supplier.completionPercentage} className="h-2 w-20" />
                          <span className="text-xs text-muted-foreground">{supplier.completionPercentage}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">{supplier.overallRating.toFixed(1)}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm" onClick={() => setSelectedSupplier(supplier.id)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suppliers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>All Suppliers/Vendors Database</CardTitle>
              <CardDescription>Comprehensive database of all registered suppliers and vendors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search suppliers/vendors..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add New
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Supplier/Vendor Details</TableHead>
                      <TableHead>Business Information</TableHead>
                      <TableHead>Contact & Location</TableHead>
                      <TableHead>Categories & Certifications</TableHead>
                      <TableHead>Performance & Status</TableHead>
                      <TableHead>Financial Info</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sampleSuppliers.map((supplier) => (
                      <TableRow key={supplier.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{supplier.name}</div>
                            <div className="text-sm text-muted-foreground">{supplier.supplierCode}</div>
                            <div className="text-xs text-blue-600">{supplier.companyType}</div>
                            <div className="text-xs text-muted-foreground">Est. {supplier.establishedYear}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium text-sm">{supplier.businessType}</div>
                            <div className="text-xs text-muted-foreground">{supplier.employeeCount} employees</div>
                            <div className="text-xs text-muted-foreground">
                              {supplier.website && (
                                <span className="flex items-center gap-1">
                                  <Globe className="h-3 w-3" />
                                  {supplier.website.replace('www.', '')}
                                </span>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium text-sm">{supplier.contacts[0]?.name}</div>
                            <div className="text-xs text-muted-foreground">{supplier.contacts[0]?.position}</div>
                            <div className="text-xs text-blue-600 flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {supplier.contacts[0]?.email}
                            </div>
                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {supplier.address.city}, {supplier.address.province}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="text-xs mb-1">
                              {supplier.categories.slice(0, 2).map((cat, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs mr-1 mb-1">
                                  {cat}
                                </Badge>
                              ))}
                              {supplier.categories.length > 2 && (
                                <span className="text-xs text-muted-foreground">+{supplier.categories.length - 2} more</span>
                              )}
                            </div>
                            <div className="text-xs">
                              <span className="text-muted-foreground">Certifications:</span>
                              <div className="text-xs text-green-600">
                                {supplier.certifications.slice(0, 2).join(', ')}
                                {supplier.certifications.length > 2 && '...'}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-yellow-500 fill-current" />
                              <span className="text-sm font-medium">{supplier.overallRating.toFixed(1)}</span>
                            </div>
                            <div className="space-y-1">
                              {getStatusBadge(supplier.status)}
                              {getStatusBadge(supplier.verificationStatus)}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {supplier.totalOrders || 0} orders
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="text-sm font-medium">
                              {supplier.annualRevenue && formatCurrency(supplier.annualRevenue)}
                            </div>
                            <div className="text-xs text-muted-foreground">Annual Revenue</div>
                            <div className="text-xs text-green-600">
                              Total: {formatCurrency(supplier.totalValue || 0)}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Bank: {supplier.bankDetails.bankName}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm" onClick={() => setSelectedSupplier(supplier.id)}>
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <FileText className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Supplier/Vendor Verification Status</CardTitle>
              <CardDescription>Document verification and compliance management for all suppliers and vendors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                        <div>
                          <div className="font-medium">{sampleSuppliers.filter(s => s.verificationStatus === 'verified').length}</div>
                          <div className="text-xs text-muted-foreground">Verified</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-6 w-6 text-yellow-600" />
                        <div>
                          <div className="font-medium">{sampleSuppliers.filter(s => s.verificationStatus === 'pending').length}</div>
                          <div className="text-xs text-muted-foreground">Pending</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-6 w-6 text-orange-600" />
                        <div>
                          <div className="font-medium">{sampleSuppliers.filter(s => s.verificationStatus === 'requires_documents').length}</div>
                          <div className="text-xs text-muted-foreground">Requires Docs</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <XCircle className="h-6 w-6 text-red-600" />
                        <div>
                          <div className="font-medium">{sampleSuppliers.filter(s => s.documents.some(d => d.status === 'expiring_soon' || d.status === 'expired')).length}</div>
                          <div className="text-xs text-muted-foreground">Expiring Docs</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Supplier/Vendor</TableHead>
                      <TableHead>Verification Status</TableHead>
                      <TableHead>Documents Status</TableHead>
                      <TableHead>Completion</TableHead>
                      <TableHead>Risk Level</TableHead>
                      <TableHead>Assigned Manager</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sampleSuppliers.map((supplier) => (
                      <TableRow key={supplier.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{supplier.name}</div>
                            <div className="text-sm text-muted-foreground">{supplier.supplierCode}</div>
                            <div className="text-xs text-muted-foreground">
                              Registered: {new Date(supplier.registrationDate).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {getStatusBadge(supplier.verificationStatus)}
                            {supplier.lastVerificationDate && (
                              <div className="text-xs text-muted-foreground">
                                Last: {new Date(supplier.lastVerificationDate).toLocaleDateString('id-ID')}
                              </div>
                            )}
                            {supplier.nextVerificationDate && (
                              <div className="text-xs text-blue-600">
                                Next: {new Date(supplier.nextVerificationDate).toLocaleDateString('id-ID')}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm font-medium">{supplier.documents.length} documents</div>
                            {supplier.documents.map((doc) => (
                              <div key={doc.id} className="text-xs">
                                <span className="text-muted-foreground">{doc.name}: </span>
                                {getStatusBadge(doc.status)}
                              </div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <Progress value={supplier.completionPercentage} className="h-2 w-20" />
                            <div className="text-xs text-muted-foreground">
                              {supplier.completionPercentage}% complete
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={
                            supplier.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                            supplier.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            supplier.riskLevel === 'high' ? 'bg-orange-100 text-orange-800' :
                            'bg-red-100 text-red-800'
                          }>
                            {supplier.riskLevel.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {supplier.assignedManager || 'Unassigned'}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm">
                              <UserCheck className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <FileCheck className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Upload className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Supplier/Vendor Performance Analytics</CardTitle>
              <CardDescription>Performance metrics, ratings, and key performance indicators for all suppliers and vendors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-5 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Star className="h-6 w-6 text-yellow-600" />
                        <div>
                          <div className="font-medium">4.4</div>
                          <div className="text-xs text-muted-foreground">Avg Rating</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Package className="h-6 w-6 text-blue-600" />
                        <div>
                          <div className="font-medium">4.3</div>
                          <div className="text-xs text-muted-foreground">Delivery Rate</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Shield className="h-6 w-6 text-green-600" />
                        <div>
                          <div className="font-medium">4.5</div>
                          <div className="text-xs text-muted-foreground">Quality Score</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-6 w-6 text-purple-600" />
                        <div>
                          <div className="font-medium">{formatCurrency(sampleSuppliers.reduce((sum, s) => sum + (s.totalValue || 0), 0)).replace('Rp', '').trim().slice(0, -3)}M</div>
                          <div className="text-xs text-muted-foreground">Total Orders</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-orange-600" />
                        <div>
                          <div className="font-medium">{sampleSuppliers.reduce((sum, s) => sum + (s.totalOrders || 0), 0)}</div>
                          <div className="text-xs text-muted-foreground">Total Transactions</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Supplier/Vendor</TableHead>
                      <TableHead>Overall Rating</TableHead>
                      <TableHead>Quality Rating</TableHead>
                      <TableHead>Delivery Rating</TableHead>
                      <TableHead>Order History</TableHead>
                      <TableHead>Financial Performance</TableHead>
                      <TableHead>Last Activity</TableHead>
                      <TableHead>Trend</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sampleSuppliers.map((supplier) => (
                      <TableRow key={supplier.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{supplier.name}</div>
                            <div className="text-sm text-muted-foreground">{supplier.businessType}</div>
                            <div className="text-xs text-blue-600">
                              Manager: {supplier.assignedManager || 'Unassigned'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span className="font-medium text-lg">{supplier.overallRating.toFixed(1)}</span>
                            </div>
                            <Badge className={
                              supplier.overallRating >= 4.5 ? 'bg-green-100 text-green-800' :
                              supplier.overallRating >= 4.0 ? 'bg-blue-100 text-blue-800' :
                              supplier.overallRating >= 3.5 ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }>
                              {supplier.overallRating >= 4.5 ? 'Excellent' :
                               supplier.overallRating >= 4.0 ? 'Good' :
                               supplier.overallRating >= 3.5 ? 'Average' : 'Below Average'}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-green-600 h-2 rounded-full" 
                                style={{ width: `${(supplier.qualityRating / 5) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">{supplier.qualityRating.toFixed(1)}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full" 
                                style={{ width: `${(supplier.deliveryRating / 5) * 100}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium">{supplier.deliveryRating.toFixed(1)}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{supplier.totalOrders || 0} orders</div>
                            <div className="text-sm text-green-600">
                              {formatCurrency(supplier.totalValue || 0)}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Avg: {supplier.totalOrders ? formatCurrency((supplier.totalValue || 0) / supplier.totalOrders) : 'N/A'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="text-sm font-medium">
                              Revenue: {supplier.annualRevenue ? formatCurrency(supplier.annualRevenue) : 'N/A'}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Our share: {supplier.annualRevenue && supplier.totalValue ? 
                                ((supplier.totalValue / supplier.annualRevenue) * 100).toFixed(1) + '%' : 'N/A'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {supplier.lastOrderDate ? 
                              new Date(supplier.lastOrderDate).toLocaleDateString('id-ID') : 
                              'No orders yet'
                            }
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            {supplier.overallRating >= 4.5 ? 
                              <TrendingUp className="h-4 w-4 text-green-600" /> :
                              supplier.overallRating >= 4.0 ?
                              <div className="h-4 w-4 text-blue-600">→</div> :
                              <TrendingDown className="h-4 w-4 text-red-600" />
                            }
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {renderKPIDetailsModal()}
    </div>
  );
}