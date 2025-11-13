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
  Building2,
  DollarSign,
  Shield,
  Scale,
  BookOpen,
  Award,
  Briefcase,
  X,
  Flag,
  ExternalLink,
  FileCheck,
  UserCheck,
  Globe,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Database,
  Truck,
  Factory,
  Clipboard
} from 'lucide-react';

// Types for Due Diligence
interface DueDiligenceDocument {
  id: string;
  name: string;
  type: string;
  status: 'pending' | 'submitted' | 'verified' | 'rejected';
  uploadDate?: string;
  verifiedBy?: string;
  verificationDate?: string;
  size?: string;
  comments?: string;
}

interface DueDiligenceCheckpoint {
  id: string;
  requirement: string;
  description: string;
  mandatory: boolean;
  status: 'pending' | 'verified' | 'failed' | 'not_applicable';
  verifiedBy?: string;
  verificationDate?: string;
  comments?: string;
}

interface DueDiligenceCategory {
  id: string;
  name: string;
  description: string;
  weight: number;
  status: 'not_started' | 'in_progress' | 'completed' | 'failed';
  score: number;
  maxScore: number;
  documents: DueDiligenceDocument[];
  checkpoints: DueDiligenceCheckpoint[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  completionDate?: string;
  verifiedBy?: string;
}

interface VendorDueDiligence {
  id: string;
  vendorId: string;
  vendorName: string;
  companyType: string;
  registrationNumber: string;
  address: string;
  contactPerson: string;
  email: string;
  phone: string;
  website: string;
  businessType: string;
  establishedYear: number;
  employees: string;
  annualRevenue: number;
  status: 'pending' | 'in_progress' | 'requires_action' | 'completed' | 'approved' | 'rejected';
  startDate: string;
  targetCompletionDate: string;
  actualCompletionDate?: string;
  overallScore: number;
  maxOverallScore: number;
  riskRating: 'low' | 'medium' | 'high' | 'critical';
  categories: DueDiligenceCategory[];
  assignedTo: string;
  reviewedBy?: string;
  approvedBy?: string;
  approvalDate?: string;
  rejectionReason?: string;
  lastUpdated: string;
  notes: string;
}

// Sample Due Diligence Data - 25 comprehensive examples
const sampleDueDiligenceAssessments: VendorDueDiligence[] = [
  // Pending - 5 examples
  {
    id: 'dd-pending-001',
    vendorId: 'vendor-001',
    vendorName: 'PT Teknologi Maju Indonesia',
    companyType: 'PT',
    registrationNumber: 'REG-TMI-2024-001',
    address: 'Jl. Sudirman No. 123, Jakarta Pusat',
    contactPerson: 'Budi Santoso',
    email: 'budi.santoso@teknologimaju.co.id',
    phone: '+62 21 5551234',
    website: 'www.teknologimaju.co.id',
    businessType: 'IT Services & Solutions',
    establishedYear: 2015,
    employees: '50-100',
    annualRevenue: 25000000000,
    status: 'pending',
    startDate: '2024-02-25',
    targetCompletionDate: '2024-03-25',
    overallScore: 0,
    maxOverallScore: 600,
    riskRating: 'medium',
    assignedTo: 'Sarah Martinez',
    lastUpdated: '2024-02-25',
    notes: 'New vendor for IT infrastructure services - awaiting initial document submission',
    categories: []
  },
  {
    id: 'dd-pending-002',
    vendorId: 'vendor-008',
    vendorName: 'CV Logistik Express Nusantara',
    companyType: 'CV',
    registrationNumber: 'REG-LEN-2024-008',
    address: 'Jl. Pelabuhan No. 45, Surabaya',
    contactPerson: 'Dewi Sartika',
    email: 'dewi.sartika@logistikexpress.co.id',
    phone: '+62 31 7779999',
    website: 'www.logistikexpress.co.id',
    businessType: 'Logistics & Transportation',
    establishedYear: 2019,
    employees: '20-50',
    annualRevenue: 15000000000,
    status: 'pending',
    startDate: '2024-03-01',
    targetCompletionDate: '2024-03-31',
    overallScore: 0,
    maxOverallScore: 600,
    riskRating: 'medium',
    assignedTo: 'Michael Chen',
    lastUpdated: '2024-03-01',
    notes: 'Transportation service provider for distribution network expansion',
    categories: []
  },
  {
    id: 'dd-pending-003',
    vendorId: 'vendor-009',
    vendorName: 'PT Chemical Solutions Indonesia',
    companyType: 'PT',
    registrationNumber: 'REG-CSI-2024-009',
    address: 'Jl. Industri Kimia No. 88, Cikarang',
    contactPerson: 'Dr. Amanda Wilson',
    email: 'amanda.wilson@chemicalsolutions.co.id',
    phone: '+62 21 8887777',
    website: 'www.chemicalsolutions.co.id',
    businessType: 'Chemical Manufacturing',
    establishedYear: 2010,
    employees: '100-200',
    annualRevenue: 75000000000,
    status: 'pending',
    startDate: '2024-02-28',
    targetCompletionDate: '2024-04-28',
    overallScore: 0,
    maxOverallScore: 600,
    riskRating: 'high',
    assignedTo: 'Dr. Elena Rodriguez',
    lastUpdated: '2024-02-28',
    notes: 'Chemical supplier requiring extensive safety and environmental compliance verification',
    categories: []
  },
  {
    id: 'dd-pending-004',
    vendorId: 'vendor-010',
    vendorName: 'UD Furniture Berkah Jaya',
    companyType: 'UD',
    registrationNumber: 'REG-FBJ-2024-010',
    address: 'Jl. Kayu Manis No. 123, Jepara',
    contactPerson: 'Pak Harto Wijaya',
    email: 'harto.wijaya@furnitureberkahjaya.co.id',
    phone: '+62 291 556677',
    website: 'www.furnitureberkahjaya.co.id',
    businessType: 'Furniture Manufacturing',
    establishedYear: 2005,
    employees: '50-100',
    annualRevenue: 12000000000,
    status: 'pending',
    startDate: '2024-03-05',
    targetCompletionDate: '2024-04-05',
    overallScore: 0,
    maxOverallScore: 600,
    riskRating: 'medium',
    assignedTo: 'Lisa Martinez',
    lastUpdated: '2024-03-05',
    notes: 'Traditional furniture maker transitioning to modern office furniture supply',
    categories: []
  },
  {
    id: 'dd-pending-005',
    vendorId: 'vendor-011',
    vendorName: 'PT Digital Security Systems',
    companyType: 'PT',
    registrationNumber: 'REG-DSS-2024-011',
    address: 'Jl. Cyber No. 200, Jakarta Selatan',
    contactPerson: 'Ryan Kurniawan',
    email: 'ryan.kurniawan@digitalsecurity.co.id',
    phone: '+62 21 3334444',
    website: 'www.digitalsecurity.co.id',
    businessType: 'Cybersecurity Solutions',
    establishedYear: 2017,
    employees: '30-50',
    annualRevenue: 18000000000,
    status: 'pending',
    startDate: '2024-03-10',
    targetCompletionDate: '2024-04-10',
    overallScore: 0,
    maxOverallScore: 600,
    riskRating: 'medium',
    assignedTo: 'Alex Wong',
    lastUpdated: '2024-03-10',
    notes: 'Cybersecurity vendor for enterprise security infrastructure upgrade',
    categories: []
  },

  // In Progress - 5 examples
  {
    id: 'dd-progress-001',
    vendorId: 'vendor-003',
    vendorName: 'PT Global Manufacturing Solutions',
    companyType: 'PT',
    registrationNumber: 'REG-GMS-2024-003',
    address: 'Jl. Raya Cikarang KM 35, West Java',
    contactPerson: 'Robert Wilson',
    email: 'robert.wilson@globalmanufacturing.co.id',
    phone: '+62 21 7778888',
    website: 'www.globalmanufacturing.co.id',
    businessType: 'Manufacturing Equipment',
    establishedYear: 2012,
    employees: '200-500',
    annualRevenue: 85000000000,
    status: 'in_progress',
    startDate: '2024-02-15',
    targetCompletionDate: '2024-03-15',
    overallScore: 385,
    maxOverallScore: 600,
    riskRating: 'low',
    assignedTo: 'Jennifer Liu',
    lastUpdated: '2024-02-22',
    notes: 'Large manufacturing vendor, good progress in financial and technical evaluation',
    categories: []
  },
  {
    id: 'dd-progress-002',
    vendorId: 'vendor-012',
    vendorName: 'CV Steel Works Prima',
    companyType: 'CV',
    registrationNumber: 'REG-SWP-2024-012',
    address: 'Jl. Besi Beton No. 67, Sidoarjo',
    contactPerson: 'Agus Firmansyah',
    email: 'agus.firmansyah@steelworksprima.co.id',
    phone: '+62 31 9998888',
    website: 'www.steelworksprima.co.id',
    businessType: 'Steel & Metal Processing',
    establishedYear: 2008,
    employees: '100-200',
    annualRevenue: 45000000000,
    status: 'in_progress',
    startDate: '2024-02-05',
    targetCompletionDate: '2024-03-05',
    overallScore: 420,
    maxOverallScore: 600,
    riskRating: 'low',
    assignedTo: 'David Kim',
    lastUpdated: '2024-02-25',
    notes: 'Steel processing vendor showing strong technical capabilities and quality systems',
    categories: []
  },
  {
    id: 'dd-progress-003',
    vendorId: 'vendor-013',
    vendorName: 'PT Laboratory Equipment Center',
    companyType: 'PT',
    registrationNumber: 'REG-LEC-2024-013',
    address: 'Jl. Sains No. 150, Bandung',
    contactPerson: 'Dr. Maria Gonzalez',
    email: 'maria.gonzalez@labequipment.co.id',
    phone: '+62 22 4445555',
    website: 'www.labequipment.co.id',
    businessType: 'Scientific Equipment Supplier',
    establishedYear: 2013,
    employees: '20-50',
    annualRevenue: 22000000000,
    status: 'in_progress',
    startDate: '2024-02-10',
    targetCompletionDate: '2024-03-10',
    overallScore: 350,
    maxOverallScore: 600,
    riskRating: 'medium',
    assignedTo: 'Dr. Elena Rodriguez',
    lastUpdated: '2024-02-28',
    notes: 'Specialized laboratory equipment supplier with good technical expertise',
    categories: []
  },
  {
    id: 'dd-progress-004',
    vendorId: 'vendor-014',
    vendorName: 'CV Maintenance Pro Services',
    companyType: 'CV',
    registrationNumber: 'REG-MPS-2024-014',
    address: 'Jl. Workshop No. 89, Tangerang',
    contactPerson: 'Indra Kusuma',
    email: 'indra.kusuma@maintenancepro.co.id',
    phone: '+62 21 6667777',
    website: 'www.maintenancepro.co.id',
    businessType: 'Industrial Maintenance Services',
    establishedYear: 2016,
    employees: '50-100',
    annualRevenue: 18000000000,
    status: 'in_progress',
    startDate: '2024-02-20',
    targetCompletionDate: '2024-03-20',
    overallScore: 295,
    maxOverallScore: 600,
    riskRating: 'medium',
    assignedTo: 'Michael Wong',
    lastUpdated: '2024-03-01',
    notes: 'Maintenance service provider with experienced technical team',
    categories: []
  },
  {
    id: 'dd-progress-005',
    vendorId: 'vendor-015',
    vendorName: 'PT Office Solutions Modern',
    companyType: 'PT',
    registrationNumber: 'REG-OSM-2024-015',
    address: 'Jl. Perkantoran No. 25, Jakarta Barat',
    contactPerson: 'Siti Nurhasanah',
    email: 'siti.nurhasanah@officesolutions.co.id',
    phone: '+62 21 2223333',
    website: 'www.officesolutions.co.id',
    businessType: 'Office Equipment & Supplies',
    establishedYear: 2014,
    employees: '30-50',
    annualRevenue: 16000000000,
    status: 'in_progress',
    startDate: '2024-02-12',
    targetCompletionDate: '2024-03-12',
    overallScore: 325,
    maxOverallScore: 600,
    riskRating: 'low',
    assignedTo: 'Carlos Rivera',
    lastUpdated: '2024-02-26',
    notes: 'Office supplies vendor with good distribution network',
    categories: []
  },

  // Requires Action - 5 examples
  {
    id: 'dd-action-001',
    vendorId: 'vendor-004',
    vendorName: 'CV Mitra Sukses Bersama',
    companyType: 'CV',
    registrationNumber: 'REG-MSB-2024-004',
    address: 'Jl. Perdagangan No. 78, Surabaya',
    contactPerson: 'Ahmad Wijaya',
    email: 'ahmad.wijaya@mitrasukses.co.id',
    phone: '+62 31 8889999',
    website: 'www.mitrasukses.co.id',
    businessType: 'Trading & Distribution',
    establishedYear: 2018,
    employees: '10-20',
    annualRevenue: 8000000000,
    status: 'requires_action',
    startDate: '2024-02-10',
    targetCompletionDate: '2024-03-10',
    overallScore: 245,
    maxOverallScore: 600,
    riskRating: 'high',
    assignedTo: 'Michael Chen',
    lastUpdated: '2024-02-20',
    notes: 'Missing critical financial documents and business licenses, requires immediate action',
    categories: []
  },
  {
    id: 'dd-action-002',
    vendorId: 'vendor-016',
    vendorName: 'UD Konstruksi Mandiri',
    companyType: 'UD',
    registrationNumber: 'REG-KM-2024-016',
    address: 'Jl. Pembangunan No. 34, Yogyakarta',
    contactPerson: 'Bambang Sutrisno',
    email: 'bambang.sutrisno@konstruksimandiri.co.id',
    phone: '+62 274 333444',
    website: 'www.konstruksimandiri.co.id',
    businessType: 'Small Construction Services',
    establishedYear: 2020,
    employees: '5-10',
    annualRevenue: 3500000000,
    status: 'requires_action',
    startDate: '2024-01-25',
    targetCompletionDate: '2024-02-25',
    overallScore: 180,
    maxOverallScore: 600,
    riskRating: 'high',
    assignedTo: 'David Kim',
    lastUpdated: '2024-02-15',
    notes: 'Small contractor lacking proper safety certifications and insurance coverage',
    categories: []
  },
  {
    id: 'dd-action-003',
    vendorId: 'vendor-017',
    vendorName: 'PT Tech Startup Innovation',
    companyType: 'PT',
    registrationNumber: 'REG-TSI-2024-017',
    address: 'Jl. Start-up Hub No. 12, Bandung',
    contactPerson: 'Kevin Pratama',
    email: 'kevin.pratama@techstartup.co.id',
    phone: '+62 22 8889999',
    website: 'www.techstartup.co.id',
    businessType: 'Software Development',
    establishedYear: 2022,
    employees: '10-20',
    annualRevenue: 5000000000,
    status: 'requires_action',
    startDate: '2024-02-01',
    targetCompletionDate: '2024-03-01',
    overallScore: 220,
    maxOverallScore: 600,
    riskRating: 'high',
    assignedTo: 'Alex Wong',
    lastUpdated: '2024-02-18',
    notes: 'New technology company with limited financial history and references',
    categories: []
  },
  {
    id: 'dd-action-004',
    vendorId: 'vendor-018',
    vendorName: 'CV Parts Automotive',
    companyType: 'CV',
    registrationNumber: 'REG-PA-2024-018',
    address: 'Jl. Otomotif No. 56, Bekasi',
    contactPerson: 'Rudi Hermawan',
    email: 'rudi.hermawan@partsautomotive.co.id',
    phone: '+62 21 4447777',
    website: 'www.partsautomotive.co.id',
    businessType: 'Automotive Parts Supplier',
    establishedYear: 2017,
    employees: '20-30',
    annualRevenue: 9500000000,
    status: 'requires_action',
    startDate: '2024-01-30',
    targetCompletionDate: '2024-02-28',
    overallScore: 265,
    maxOverallScore: 600,
    riskRating: 'medium',
    assignedTo: 'Jennifer Liu',
    lastUpdated: '2024-02-22',
    notes: 'Automotive supplier with quality certification issues and delayed document submission',
    categories: []
  },
  {
    id: 'dd-action-005',
    vendorId: 'vendor-019',
    vendorName: 'PT Energy Solutions Green',
    companyType: 'PT',
    registrationNumber: 'REG-ESG-2024-019',
    address: 'Jl. Renewable No. 77, Denpasar',
    contactPerson: 'Made Wijaya',
    email: 'made.wijaya@energysolutions.co.id',
    phone: '+62 361 555666',
    website: 'www.energysolutions.co.id',
    businessType: 'Renewable Energy Solutions',
    establishedYear: 2019,
    employees: '30-50',
    annualRevenue: 14000000000,
    status: 'requires_action',
    startDate: '2024-02-05',
    targetCompletionDate: '2024-03-05',
    overallScore: 290,
    maxOverallScore: 600,
    riskRating: 'medium',
    assignedTo: 'Sarah Martinez',
    lastUpdated: '2024-02-24',
    notes: 'Green energy provider requiring additional environmental compliance documentation',
    categories: []
  },

  // Completed - 5 examples
  {
    id: 'dd-completed-001',
    vendorId: 'vendor-005',
    vendorName: 'PT Industri Prima Nusantara',
    companyType: 'PT',
    registrationNumber: 'REG-IPN-2024-005',
    address: 'Jl. Industri Utama No. 200, Bandung',
    contactPerson: 'Sari Indrawati',
    email: 'sari.indrawati@industriprima.co.id',
    phone: '+62 22 7776666',
    website: 'www.industriprima.co.id',
    businessType: 'Industrial Manufacturing',
    establishedYear: 2005,
    employees: '500+',
    annualRevenue: 150000000000,
    status: 'completed',
    startDate: '2024-01-15',
    targetCompletionDate: '2024-02-15',
    actualCompletionDate: '2024-02-12',
    overallScore: 520,
    maxOverallScore: 600,
    riskRating: 'low',
    assignedTo: 'Lisa Wong',
    reviewedBy: 'Kevin Wong',
    approvedBy: 'Sarah Johnson',
    approvalDate: '2024-02-14',
    lastUpdated: '2024-02-14',
    notes: 'Excellent vendor with strong compliance record and comprehensive quality management system',
    categories: []
  },
  {
    id: 'dd-completed-002',
    vendorId: 'vendor-020',
    vendorName: 'PT Technology Systems International',
    companyType: 'PT',
    registrationNumber: 'REG-TSI-2024-020',
    address: 'Jl. International No. 300, Jakarta Pusat',
    contactPerson: 'James Anderson',
    email: 'james.anderson@techsystems.co.id',
    phone: '+62 21 1112222',
    website: 'www.techsystems.co.id',
    businessType: 'Enterprise Technology Solutions',
    establishedYear: 2007,
    employees: '200-500',
    annualRevenue: 95000000000,
    status: 'approved',
    startDate: '2024-01-10',
    targetCompletionDate: '2024-02-10',
    actualCompletionDate: '2024-02-08',
    overallScore: 485,
    maxOverallScore: 600,
    riskRating: 'low',
    assignedTo: 'Carlos Rivera',
    reviewedBy: 'Alex Wong',
    approvedBy: 'Michael Chen',
    approvalDate: '2024-02-10',
    lastUpdated: '2024-02-10',
    notes: 'International technology provider with excellent track record and strong financial position',
    categories: []
  },
  {
    id: 'dd-completed-003',
    vendorId: 'vendor-021',
    vendorName: 'CV Quality Assurance Partners',
    companyType: 'CV',
    registrationNumber: 'REG-QAP-2024-021',
    address: 'Jl. Quality No. 88, Surabaya',
    contactPerson: 'Dr. Rina Sari',
    email: 'rina.sari@qualitypartners.co.id',
    phone: '+62 31 4445555',
    website: 'www.qualitypartners.co.id',
    businessType: 'Quality Control & Testing Services',
    establishedYear: 2011,
    employees: '50-100',
    annualRevenue: 28000000000,
    status: 'approved',
    startDate: '2024-01-20',
    targetCompletionDate: '2024-02-20',
    actualCompletionDate: '2024-02-18',
    overallScore: 475,
    maxOverallScore: 600,
    riskRating: 'low',
    assignedTo: 'Dr. Elena Rodriguez',
    reviewedBy: 'Lisa Wong',
    approvedBy: 'Jennifer Liu',
    approvalDate: '2024-02-20',
    lastUpdated: '2024-02-20',
    notes: 'Specialized QC service provider with ISO 17025 accreditation and experienced team',
    categories: []
  },
  {
    id: 'dd-completed-004',
    vendorId: 'vendor-022',
    vendorName: 'PT Packaging Solutions Advanced',
    companyType: 'PT',
    registrationNumber: 'REG-PSA-2024-022',
    address: 'Jl. Kemasan Modern No. 45, Bekasi',
    contactPerson: 'Hendra Gunawan',
    email: 'hendra.gunawan@packagingsolutions.co.id',
    phone: '+62 21 7778899',
    website: 'www.packagingsolutions.co.id',
    businessType: 'Packaging & Materials',
    establishedYear: 2009,
    employees: '100-200',
    annualRevenue: 42000000000,
    status: 'approved',
    startDate: '2024-01-05',
    targetCompletionDate: '2024-02-05',
    actualCompletionDate: '2024-02-03',
    overallScore: 445,
    maxOverallScore: 600,
    riskRating: 'low',
    assignedTo: 'Michael Wong',
    reviewedBy: 'David Kim',
    approvedBy: 'Sarah Martinez',
    approvalDate: '2024-02-05',
    lastUpdated: '2024-02-05',
    notes: 'Reliable packaging supplier with sustainable materials focus and good environmental compliance',
    categories: []
  },
  {
    id: 'dd-completed-005',
    vendorId: 'vendor-023',
    vendorName: 'CV Financial Services Pro',
    companyType: 'CV',
    registrationNumber: 'REG-FSP-2024-023',
    address: 'Jl. Keuangan No. 123, Jakarta Selatan',
    contactPerson: 'Dewi Kristina',
    email: 'dewi.kristina@financialservices.co.id',
    phone: '+62 21 9990000',
    website: 'www.financialservices.co.id',
    businessType: 'Financial Advisory Services',
    establishedYear: 2015,
    employees: '20-30',
    annualRevenue: 12000000000,
    status: 'approved',
    startDate: '2024-01-25',
    targetCompletionDate: '2024-02-25',
    actualCompletionDate: '2024-02-22',
    overallScore: 410,
    maxOverallScore: 600,
    riskRating: 'low',
    assignedTo: 'Jennifer Liu',
    reviewedBy: 'Michael Chen',
    approvedBy: 'Lisa Wong',
    approvalDate: '2024-02-25',
    lastUpdated: '2024-02-25',
    notes: 'Professional financial services provider with strong regulatory compliance and experienced consultants',
    categories: []
  }
];

export function VendorDueDiligenceDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedAssessment, setSelectedAssessment] = useState<string>('');
  const [showAssessmentDetails, setShowAssessmentDetails] = useState<string>('');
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
      pending: { label: 'Pending', className: 'bg-gray-100 text-gray-800', icon: Clock },
      in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-800', icon: FileCheck },
      requires_action: { label: 'Requires Action', className: 'bg-red-100 text-red-800', icon: AlertTriangle },
      completed: { label: 'Completed', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      approved: { label: 'Approved', className: 'bg-emerald-100 text-emerald-800', icon: Award },
      rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.pending;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getRiskBadge = (risk: string) => {
    const config = {
      low: { label: 'Low Risk', className: 'bg-green-100 text-green-800' },
      medium: { label: 'Medium Risk', className: 'bg-yellow-100 text-yellow-800' },
      high: { label: 'High Risk', className: 'bg-orange-100 text-orange-800' },
      critical: { label: 'Critical Risk', className: 'bg-red-100 text-red-800' }
    };
    
    const { label, className } = config[risk as keyof typeof config] || config.medium;
    return <Badge className={className}>{label}</Badge>;
  };

  const openAssessmentDetails = (type: string) => {
    setShowAssessmentDetails(type);
  };

  // Calculate KPI data
  const pendingAssessments = sampleDueDiligenceAssessments.filter(a => a.status === 'pending');
  const inProgressAssessments = sampleDueDiligenceAssessments.filter(a => a.status === 'in_progress');
  const requiresActionAssessments = sampleDueDiligenceAssessments.filter(a => a.status === 'requires_action');
  const totalAssessments = sampleDueDiligenceAssessments.length;

  const getAssessmentsByStatus = (status: string) => {
    switch (status) {
      case 'pending':
        return pendingAssessments;
      case 'in_progress':
        return inProgressAssessments;
      case 'requires_action':
        return requiresActionAssessments;
      case 'total':
        return sampleDueDiligenceAssessments;
      default:
        return [];
    }
  };

  const renderAssessmentDetailsModal = () => {
    if (!showAssessmentDetails) return null;

    const assessments = getAssessmentsByStatus(showAssessmentDetails);
    const titles = {
      pending: 'Pending Due Diligence Assessments',
      in_progress: 'In Progress Due Diligence Assessments',
      requires_action: 'Assessments Requiring Action',
      total: 'All Due Diligence Assessments'
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-7xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{titles[showAssessmentDetails as keyof typeof titles]}</CardTitle>
                <CardDescription>
                  {assessments.length} assessment{assessments.length !== 1 ? 's' : ''} found
                </CardDescription>
              </div>
              <Button variant="outline" onClick={() => setShowAssessmentDetails('')}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor/Supplier Details</TableHead>
                  <TableHead>Business Information</TableHead>
                  <TableHead>Assessment Progress</TableHead>
                  <TableHead>Risk Rating</TableHead>
                  <TableHead>Timeline</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {assessments.map((assessment) => (
                  <TableRow key={assessment.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{assessment.vendorName}</div>
                        <div className="text-sm text-muted-foreground">{assessment.registrationNumber}</div>
                        <div className="text-xs text-muted-foreground">{assessment.contactPerson}</div>
                        <div className="text-xs text-muted-foreground">{assessment.email}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{assessment.businessType}</div>
                        <div className="text-sm text-muted-foreground">Est. {assessment.establishedYear}</div>
                        <div className="text-sm text-muted-foreground">{assessment.employees} employees</div>
                        <div className="text-xs text-muted-foreground">{formatCurrency(assessment.annualRevenue)}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={(assessment.overallScore / assessment.maxOverallScore) * 100} className="h-2 w-24" />
                        <div className="text-xs text-muted-foreground">
                          {assessment.overallScore}/{assessment.maxOverallScore} points
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Assigned to: {assessment.assignedTo}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getRiskBadge(assessment.riskRating)}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>Started: {new Date(assessment.startDate).toLocaleDateString('id-ID')}</div>
                        <div className="text-muted-foreground">
                          Target: {new Date(assessment.targetCompletionDate).toLocaleDateString('id-ID')}
                        </div>
                        {assessment.actualCompletionDate && (
                          <div className="text-green-600">
                            Completed: {new Date(assessment.actualCompletionDate).toLocaleDateString('id-ID')}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(assessment.status)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm" onClick={() => setSelectedAssessment(assessment.id)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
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
          <h2 className="text-xl font-medium">Vendor/Supplier Due Diligence</h2>
          <p className="text-muted-foreground">Comprehensive vendor and supplier verification, risk assessment, and compliance evaluation</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Reports
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Assessment
          </Button>
        </div>
      </div>

      {/* KPI Cards - Clickable */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openAssessmentDetails('pending')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-8 w-8 text-gray-600" />
              <div>
                <div className="text-2xl font-medium">{pendingAssessments.length}</div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openAssessmentDetails('in_progress')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileCheck className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{inProgressAssessments.length}</div>
                <div className="text-sm text-muted-foreground">In Progress</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openAssessmentDetails('requires_action')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <div>
                <div className="text-2xl font-medium">{requiresActionAssessments.length}</div>
                <div className="text-sm text-muted-foreground">Requires Action</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openAssessmentDetails('total')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{totalAssessments}</div>
                <div className="text-sm text-muted-foreground">Total Assessments</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="active">Active Assessments</TabsTrigger>
          <TabsTrigger value="risk">Risk Management</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Due Diligence Assessment Overview</CardTitle>
              <CardDescription>Summary of all vendor/supplier due diligence assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor/Supplier</TableHead>
                    <TableHead>Business Type</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Risk Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleDueDiligenceAssessments.map((assessment) => (
                    <TableRow key={assessment.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{assessment.vendorName}</div>
                          <div className="text-sm text-muted-foreground">{assessment.contactPerson}</div>
                        </div>
                      </TableCell>
                      <TableCell>{assessment.businessType}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Progress value={(assessment.overallScore / assessment.maxOverallScore) * 100} className="h-2 w-20" />
                          <span className="text-xs text-muted-foreground">
                            {Math.round((assessment.overallScore / assessment.maxOverallScore) * 100)}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{getRiskBadge(assessment.riskRating)}</TableCell>
                      <TableCell>{getStatusBadge(assessment.status)}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm" onClick={() => setSelectedAssessment(assessment.id)}>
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

        <TabsContent value="active" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Due Diligence Assessments</CardTitle>
              <CardDescription>Currently active vendor/supplier due diligence assessments with detailed progress tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search active assessments..."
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
                    New Assessment
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Vendor/Supplier Details</TableHead>
                      <TableHead>Assessment Categories</TableHead>
                      <TableHead>Progress & Scoring</TableHead>
                      <TableHead>Risk Assessment</TableHead>
                      <TableHead>Timeline & Status</TableHead>
                      <TableHead>Assigned Team</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inProgressAssessments.concat(requiresActionAssessments).slice(0, 8).map((assessment) => (
                      <TableRow key={assessment.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{assessment.vendorName}</div>
                            <div className="text-sm text-muted-foreground">{assessment.companyType} • {assessment.businessType}</div>
                            <div className="text-xs text-muted-foreground">{assessment.registrationNumber}</div>
                            <div className="text-xs text-blue-600">{assessment.contactPerson}</div>
                            <div className="flex items-center gap-1 mt-1">
                              <Phone className="h-3 w-3" />
                              <span className="text-xs">{assessment.phone}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm font-medium">6 Categories Assessment:</div>
                            <div className="grid grid-cols-3 gap-1 text-xs">
                              <Badge variant="outline" className="text-xs">Legal</Badge>
                              <Badge variant="outline" className="text-xs">Financial</Badge>
                              <Badge variant="outline" className="text-xs">Technical</Badge>
                              <Badge variant="outline" className="text-xs">Quality</Badge>
                              <Badge variant="outline" className="text-xs">Compliance</Badge>
                              <Badge variant="outline" className="text-xs">References</Badge>
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              Business Size: {assessment.employees} employees
                            </div>
                            <div className="text-xs text-green-600">
                              Revenue: {formatCurrency(assessment.annualRevenue)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Progress value={(assessment.overallScore / assessment.maxOverallScore) * 100} className="h-2 w-20" />
                              <span className="text-sm font-medium">
                                {Math.round((assessment.overallScore / assessment.maxOverallScore) * 100)}%
                              </span>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Score: {assessment.overallScore}/{assessment.maxOverallScore}
                            </div>
                            <div className="text-xs">
                              {assessment.status === 'in_progress' ? (
                                <Badge className="bg-blue-100 text-blue-800">Documentation Review</Badge>
                              ) : (
                                <Badge className="bg-orange-100 text-orange-800">Missing Documents</Badge>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {getRiskBadge(assessment.riskRating)}
                            <div className="text-xs text-muted-foreground">
                              Risk Factors:
                            </div>
                            <div className="text-xs">
                              {assessment.riskRating === 'high' ? (
                                <div>
                                  <div>• Financial History</div>
                                  <div>• Documentation Gaps</div>
                                </div>
                              ) : assessment.riskRating === 'medium' ? (
                                <div>
                                  <div>• Company Size</div>
                                  <div>• Industry Experience</div>
                                </div>
                              ) : (
                                <div>
                                  <div>• Established Business</div>
                                  <div>• Good Track Record</div>
                                </div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">
                              Started: {new Date(assessment.startDate).toLocaleDateString('id-ID')}
                            </div>
                            <div className="text-sm">
                              Target: {new Date(assessment.targetCompletionDate).toLocaleDateString('id-ID')}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Days Remaining: {Math.ceil((new Date(assessment.targetCompletionDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}
                            </div>
                            {getStatusBadge(assessment.status)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm font-medium">Assigned to:</div>
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className="text-xs">
                                  {assessment.assignedTo.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-xs">{assessment.assignedTo}</span>
                            </div>
                            {assessment.reviewedBy && (
                              <div className="text-xs text-muted-foreground">
                                Reviewer: {assessment.reviewedBy}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm">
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

          {/* Assessment Categories Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Assessment Categories Overview</CardTitle>
              <CardDescription>Progress across different due diligence categories for active assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { name: 'Legal & Regulatory', progress: 75, issues: 2, completed: 6, total: 8 },
                  { name: 'Financial Assessment', progress: 60, issues: 3, completed: 5, total: 8 },
                  { name: 'Technical Capability', progress: 80, issues: 1, completed: 7, total: 9 },
                  { name: 'Quality Management', progress: 70, issues: 2, completed: 6, total: 8 },
                  { name: 'Compliance & Ethics', progress: 85, issues: 1, completed: 8, total: 9 },
                  { name: 'References & Track Record', progress: 55, issues: 4, completed: 4, total: 7 }
                ].map((category, index) => (
                  <Card key={index} className="border">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="font-medium text-sm">{category.name}</div>
                        <div className="flex items-center gap-2">
                          <Progress value={category.progress} className="h-2 flex-1" />
                          <span className="text-sm font-medium">{category.progress}%</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>Completed: {category.completed}/{category.total}</div>
                          <div className="text-red-600">Issues: {category.issues}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risk" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Risk Management & Assessment</CardTitle>
              <CardDescription>Comprehensive risk analysis and mitigation strategies for vendor/supplier due diligence</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Risk Overview Cards */}
                <div className="grid grid-cols-4 gap-4">
                  <Card className="border-red-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-6 w-6 text-red-600" />
                        <div>
                          <div className="font-medium text-red-600">Critical Risk</div>
                          <div className="text-sm text-muted-foreground">0 vendors</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-orange-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Flag className="h-6 w-6 text-orange-600" />
                        <div>
                          <div className="font-medium text-orange-600">High Risk</div>
                          <div className="text-sm text-muted-foreground">8 vendors</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-yellow-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-6 w-6 text-yellow-600" />
                        <div>
                          <div className="font-medium text-yellow-600">Medium Risk</div>
                          <div className="text-sm text-muted-foreground">12 vendors</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-green-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Shield className="h-6 w-6 text-green-600" />
                        <div>
                          <div className="font-medium text-green-600">Low Risk</div>
                          <div className="text-sm text-muted-foreground">5 vendors</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* High-Risk Vendors Table */}
                <Card>
                  <CardHeader>
                    <CardTitle>High-Risk Vendor/Supplier Assessments</CardTitle>
                    <CardDescription>Vendors/suppliers requiring immediate attention and risk mitigation measures</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vendor/Supplier</TableHead>
                          <TableHead>Risk Categories</TableHead>
                          <TableHead>Risk Factors</TableHead>
                          <TableHead>Mitigation Actions</TableHead>
                          <TableHead>Timeline</TableHead>
                          <TableHead>Owner</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>
                            <div>
                              <div className="font-medium">CV Mitra Sukses Bersama</div>
                              <div className="text-sm text-muted-foreground">Trading & Distribution</div>
                              <div className="text-xs text-muted-foreground">8 years in business</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <Badge className="bg-red-100 text-red-800">Financial</Badge>
                              <Badge className="bg-orange-100 text-orange-800">Legal</Badge>
                              <Badge className="bg-yellow-100 text-yellow-800">References</Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm space-y-1">
                              <div>• Missing audited financials (2 years)</div>
                              <div>• Incomplete business licenses</div>
                              <div>• Limited client references</div>
                              <div>• High debt-to-equity ratio</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm space-y-1">
                              <div>✓ Request certified financial statements</div>
                              <div>✓ Verify all business permits</div>
                              <div>✓ Contact additional references</div>
                              <div>• Financial guarantee requirement</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div>Due: Mar 10, 2024</div>
                              <div className="text-red-600">5 days overdue</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">Michael Chen</div>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-red-100 text-red-800">Action Required</Badge>
                          </TableCell>
                        </TableRow>
                        
                        <TableRow>
                          <TableCell>
                            <div>
                              <div className="font-medium">UD Konstruksi Mandiri</div>
                              <div className="text-sm text-muted-foreground">Small Construction</div>
                              <div className="text-xs text-muted-foreground">4 years in business</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <Badge className="bg-red-100 text-red-800">Safety</Badge>
                              <Badge className="bg-orange-100 text-orange-800">Insurance</Badge>
                              <Badge className="bg-yellow-100 text-yellow-800">Technical</Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm space-y-1">
                              <div>• No safety management system</div>
                              <div>• Insufficient insurance coverage</div>
                              <div>• Limited equipment ownership</div>
                              <div>• No quality certifications</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm space-y-1">
                              <div>✓ Safety training certification</div>
                              <div>• Increase insurance coverage</div>
                              <div>• Equipment lease agreements</div>
                              <div>• Quality management plan</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div>Due: Feb 25, 2024</div>
                              <div className="text-red-600">18 days overdue</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">David Kim</div>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-red-100 text-red-800">Critical</Badge>
                          </TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell>
                            <div>
                              <div className="font-medium">PT Tech Startup Innovation</div>
                              <div className="text-sm text-muted-foreground">Software Development</div>
                              <div className="text-xs text-muted-foreground">2 years in business</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <Badge className="bg-orange-100 text-orange-800">Financial</Badge>
                              <Badge className="bg-yellow-100 text-yellow-800">Track Record</Badge>
                              <Badge className="bg-blue-100 text-blue-800">IP Rights</Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm space-y-1">
                              <div>• Limited financial history</div>
                              <div>• Few completed projects</div>
                              <div>• Unclear IP ownership</div>
                              <div>• High staff turnover</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm space-y-1">
                              <div>✓ Monthly financial reporting</div>
                              <div>✓ Project milestone payments</div>
                              <div>• IP assignment agreements</div>
                              <div>• Key personnel retention plan</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <div>Due: Mar 1, 2024</div>
                              <div className="text-orange-600">12 days overdue</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">Alex Wong</div>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-orange-100 text-orange-800">Monitoring</Badge>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* Risk Mitigation Framework */}
                <Card>
                  <CardHeader>
                    <CardTitle>Risk Mitigation Framework</CardTitle>
                    <CardDescription>Systematic approach to vendor/supplier risk management</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-medium">Financial Risk Controls</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Mandatory audited financial statements (3 years)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Credit rating verification from external agencies</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Bank reference letters and financial guarantees</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-orange-600" />
                            <span>Quarterly financial health monitoring</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="font-medium">Operational Risk Controls</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Quality management system certification (ISO 9001)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Safety and environmental compliance verification</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-orange-600" />
                            <span>Business continuity and disaster recovery plans</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                            <span>Insurance coverage adequacy assessment</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-medium">Legal & Compliance Controls</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Business registration and license verification</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Tax compliance and clearance certificates</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-orange-600" />
                            <span>Anti-corruption and ethics policy compliance</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                            <span>Data protection and cybersecurity assessment</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-medium">Performance Risk Controls</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Reference client verification (minimum 3)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span>Technical capability and capacity assessment</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-orange-600" />
                            <span>Key personnel qualification verification</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-red-600" />
                            <span>Market reputation and industry standing</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Due Diligence Reports & Documentation</CardTitle>
              <CardDescription>Comprehensive due diligence reports, assessments, and vendor/supplier documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Report Generation Controls */}
                <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/30">
                  <div>
                    <h4 className="font-medium">Report Generation</h4>
                    <p className="text-sm text-muted-foreground">Generate comprehensive due diligence reports for completed assessments</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export All Reports
                    </Button>
                    <Button>
                      <FileText className="h-4 w-4 mr-2" />
                      Generate Report
                    </Button>
                  </div>
                </div>

                {/* Completed Assessment Reports */}
                <Card>
                  <CardHeader>
                    <CardTitle>Completed Assessment Reports</CardTitle>
                    <CardDescription>Due diligence reports for approved and completed vendor/supplier assessments</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vendor/Supplier Report</TableHead>
                          <TableHead>Assessment Summary</TableHead>
                          <TableHead>Final Scoring</TableHead>
                          <TableHead>Risk Rating</TableHead>
                          <TableHead>Approval Details</TableHead>
                          <TableHead>Report Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>
                            <div>
                              <div className="font-medium">PT Industri Prima Nusantara</div>
                              <div className="text-sm text-muted-foreground">Industrial Manufacturing</div>
                              <div className="text-xs text-muted-foreground">REG-IPN-2024-005</div>
                              <div className="text-xs text-blue-600">Report ID: RPT-DD-001</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="text-sm">Assessment Period: Jan 15 - Feb 12, 2024</div>
                              <div className="text-sm">Categories Completed: 6/6</div>
                              <div className="text-xs text-green-600">✓ All requirements met</div>
                              <div className="text-xs text-muted-foreground">500+ employees, Est. 2005</div>
                              <div className="text-xs text-green-600">Revenue: {formatCurrency(150000000000)}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-medium text-green-600">520/600 (87%)</div>
                              <div className="text-xs">Legal: 90/100</div>
                              <div className="text-xs">Financial: 85/100</div>
                              <div className="text-xs">Technical: 95/100</div>
                              <div className="text-xs">Quality: 88/100</div>
                              <div className="text-xs">Compliance: 92/100</div>
                              <div className="text-xs">References: 70/100</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {getRiskBadge('low')}
                              <div className="text-xs text-green-600">Excellent Rating</div>
                              <div className="text-xs">Risk Score: 2.1/10</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="text-sm">Approved: Feb 14, 2024</div>
                              <div className="text-xs">Reviewer: Kevin Wong</div>
                              <div className="text-xs">Approver: Sarah Johnson</div>
                              <Badge className="bg-green-100 text-green-800">Preferred Vendor</Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button variant="outline" size="sm">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Send className="h-3 w-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell>
                            <div>
                              <div className="font-medium">PT Technology Systems International</div>
                              <div className="text-sm text-muted-foreground">Enterprise Technology Solutions</div>
                              <div className="text-xs text-muted-foreground">REG-TSI-2024-020</div>
                              <div className="text-xs text-blue-600">Report ID: RPT-DD-002</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="text-sm">Assessment Period: Jan 10 - Feb 8, 2024</div>
                              <div className="text-sm">Categories Completed: 6/6</div>
                              <div className="text-xs text-green-600">✓ International standards met</div>
                              <div className="text-xs text-muted-foreground">200-500 employees, Est. 2007</div>
                              <div className="text-xs text-green-600">Revenue: {formatCurrency(95000000000)}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-medium text-green-600">485/600 (81%)</div>
                              <div className="text-xs">Legal: 88/100</div>
                              <div className="text-xs">Financial: 82/100</div>
                              <div className="text-xs">Technical: 92/100</div>
                              <div className="text-xs">Quality: 85/100</div>
                              <div className="text-xs">Compliance: 78/100</div>
                              <div className="text-xs">References: 60/100</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {getRiskBadge('low')}
                              <div className="text-xs text-green-600">Good Rating</div>
                              <div className="text-xs">Risk Score: 3.2/10</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="text-sm">Approved: Feb 10, 2024</div>
                              <div className="text-xs">Reviewer: Alex Wong</div>
                              <div className="text-xs">Approver: Michael Chen</div>
                              <Badge className="bg-blue-100 text-blue-800">Approved Vendor</Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button variant="outline" size="sm">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Send className="h-3 w-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell>
                            <div>
                              <div className="font-medium">CV Quality Assurance Partners</div>
                              <div className="text-sm text-muted-foreground">Quality Control & Testing Services</div>
                              <div className="text-xs text-muted-foreground">REG-QAP-2024-021</div>
                              <div className="text-xs text-blue-600">Report ID: RPT-DD-003</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="text-sm">Assessment Period: Jan 20 - Feb 18, 2024</div>
                              <div className="text-sm">Categories Completed: 6/6</div>
                              <div className="text-xs text-green-600">✓ ISO 17025 accredited</div>
                              <div className="text-xs text-muted-foreground">50-100 employees, Est. 2011</div>
                              <div className="text-xs text-green-600">Revenue: {formatCurrency(28000000000)}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-medium text-green-600">475/600 (79%)</div>
                              <div className="text-xs">Legal: 85/100</div>
                              <div className="text-xs">Financial: 75/100</div>
                              <div className="text-xs">Technical: 88/100</div>
                              <div className="text-xs">Quality: 95/100</div>
                              <div className="text-xs">Compliance: 87/100</div>
                              <div className="text-xs">References: 45/100</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {getRiskBadge('low')}
                              <div className="text-xs text-green-600">Good Rating</div>
                              <div className="text-xs">Risk Score: 3.8/10</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="text-sm">Approved: Feb 20, 2024</div>
                              <div className="text-xs">Reviewer: Lisa Wong</div>
                              <div className="text-xs">Approver: Jennifer Liu</div>
                              <Badge className="bg-purple-100 text-purple-800">Specialist Vendor</Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Button variant="outline" size="sm">
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Send className="h-3 w-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* Report Analytics */}
                <div className="grid grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Assessment Success Rate</CardTitle>
                      <CardDescription>Vendor/supplier approval rate by assessment outcome</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Approved</span>
                          <span className="font-medium text-green-600">5 (20%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">In Progress</span>
                          <span className="font-medium text-blue-600">10 (40%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Requires Action</span>
                          <span className="font-medium text-orange-600">8 (32%)</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Rejected</span>
                          <span className="font-medium text-red-600">2 (8%)</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Average Assessment Time</CardTitle>
                      <CardDescription>Time to complete due diligence by vendor type</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Large Enterprise</span>
                          <span className="font-medium">28 days</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Medium Business</span>
                          <span className="font-medium">21 days</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Small Business</span>
                          <span className="font-medium">35 days</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Overall Average</span>
                          <span className="font-medium text-blue-600">25 days</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Common Risk Factors</CardTitle>
                      <CardDescription>Most frequent risk categories identified</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Financial Documentation</span>
                          <span className="font-medium text-red-600">65%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">References Verification</span>
                          <span className="font-medium text-orange-600">45%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Legal Compliance</span>
                          <span className="font-medium text-yellow-600">35%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Technical Capability</span>
                          <span className="font-medium text-blue-600">25%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {renderAssessmentDetailsModal()}
    </div>
  );
}