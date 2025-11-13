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
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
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
  TrendingDown,
  Calendar,
  User,
  Building2,
  Package,
  ShoppingCart,
  X,
  Printer,
  Mail,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Target,
  Award,
  Truck,
  CheckSquare,
  AlertCircle,
  CreditCard,
  Receipt,
  Banknote,
  Coins,
  CalendarDays,
  Bell,
  BellRing,
  Hourglass,
  ChevronsUp,
  ChevronUp,
  Minus,
  ChevronDown,
  Factory,
  Clipboard,
  FileCheck,
  Microscope,
  Shield,
  Zap,
  RefreshCw,
  MoreHorizontal,
  Star,
  Phone
} from 'lucide-react';

// Types for PO Monitoring & Payment Management
interface POItem {
  id: string;
  description: string;
  specification: string;
  orderedQty: number;
  receivedQty: number;
  acceptedQty: number;
  rejectedQty: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  deliveryStatus: 'pending' | 'partial' | 'completed';
  qcStatus: 'pending' | 'in_progress' | 'passed' | 'failed' | 'conditional';
}

interface PurchaseOrder {
  id: string;
  poNumber: string;
  title: string;
  description: string;
  vendor: {
    id: string;
    name: string;
    contactPerson: string;
    email: string;
    phone: string;
    address: string;
    paymentTerms: string;
  };
  poDate: string;
  deliveryDate: string;
  estimatedDelivery: string;
  actualDelivery?: string;
  totalValue: number;
  currency: string;
  status: 'sent' | 'acknowledged' | 'in_production' | 'shipped' | 'partially_delivered' | 'delivered' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  items: POItem[];
  
  // Receiving
  receivingStatus: 'pending' | 'partial' | 'completed';
  receivedDate?: string;
  receivedBy?: string;
  receivingNotes?: string;
  
  // Quality Control
  qcStatus: 'pending' | 'in_progress' | 'passed' | 'failed' | 'conditional';
  qcDate?: string;
  qcBy?: string;
  qcNotes?: string;
  qcScore?: number;
  
  // Invoicing
  invoiceStatus: 'pending' | 'received' | 'verified' | 'approved' | 'disputed' | 'paid';
  invoiceNumber?: string;
  invoiceDate?: string;
  invoiceAmount?: number;
  invoiceReceivedDate?: string;
  invoiceVerifiedBy?: string;
  invoiceApprovedBy?: string;
  
  // Payment
  paymentStatus: 'pending' | 'scheduled' | 'processing' | 'completed' | 'overdue';
  paymentDueDate?: string;
  paymentMethod?: string;
  paymentAmount?: number;
  paymentDate?: string;
  paymentReference?: string;
  
  // Tracking
  createdBy: string;
  lastModified: string;
  completionPercentage: number;
}

// Aging Payment Data
interface AgingPayment {
  id: string;
  vendorName: string;
  vendorId: string;
  poNumber: string;
  invoiceNumber: string;
  invoiceAmount: number;
  currency: string;
  invoiceDate: string;
  dueDate: string;
  daysOverdue: number;
  agingCategory: 'current' | '1-30' | '31-60' | '61-90' | '90+';
  paymentTerms: string;
  status: 'pending' | 'scheduled' | 'overdue' | 'disputed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  contactPerson: string;
  email: string;
  phone: string;
  scheduledPaymentDate?: string;
  notes?: string;
}

// Sample PO Data
const samplePurchaseOrders: PurchaseOrder[] = [
  {
    id: 'po-001',
    poNumber: 'PO-2024-001',
    title: 'CNC Machining Centers',
    description: '2 units high-precision CNC machining centers',
    vendor: {
      id: 'vendor-001',
      name: 'PT Precision Machinery Solutions',
      contactPerson: 'Hiroshi Tanaka',
      email: 'hiroshi.tanaka@precision-machinery.co.id',
      phone: '+62 21 5551234',
      address: 'Jl. Industri Utama No. 150, Jakarta',
      paymentTerms: 'NET 30 days'
    },
    poDate: '2024-03-06',
    deliveryDate: '2024-05-01',
    estimatedDelivery: '2024-04-28',
    actualDelivery: '2024-04-25',
    totalValue: 2100000000,
    currency: 'IDR',
    status: 'delivered',
    priority: 'high',
    receivingStatus: 'completed',
    receivedDate: '2024-04-25',
    receivedBy: 'Operations Team',
    receivingNotes: 'All items received in good condition',
    qcStatus: 'passed',
    qcDate: '2024-04-26',
    qcBy: 'QC Inspector - Maria Santos',
    qcNotes: 'Passed all quality checks and performance tests',
    qcScore: 95,
    invoiceStatus: 'approved',
    invoiceNumber: 'INV-PMS-2024-001',
    invoiceDate: '2024-04-25',
    invoiceAmount: 2100000000,
    invoiceReceivedDate: '2024-04-25',
    invoiceVerifiedBy: 'Finance Team',
    invoiceApprovedBy: 'Michael Chen',
    paymentStatus: 'scheduled',
    paymentDueDate: '2024-05-25',
    paymentMethod: 'Bank Transfer',
    paymentAmount: 2100000000,
    createdBy: 'Sarah Johnson',
    lastModified: '2024-04-26',
    completionPercentage: 90,
    items: [
      {
        id: 'item-001',
        description: 'CNC Machining Center Model X200',
        specification: '5-axis, 15000 RPM, 500mm x 400mm working area',
        orderedQty: 2,
        receivedQty: 2,
        acceptedQty: 2,
        rejectedQty: 0,
        unit: 'units',
        unitPrice: 1050000000,
        totalPrice: 2100000000,
        deliveryStatus: 'completed',
        qcStatus: 'passed'
      }
    ]
  },
  {
    id: 'po-002',
    poNumber: 'PO-2024-002',
    title: 'Steel Raw Materials Q1',
    description: 'Quarterly steel supply for manufacturing',
    vendor: {
      id: 'vendor-002',
      name: 'CV Advanced Steel Supply',
      contactPerson: 'Robert Kim',
      email: 'robert.kim@steel-supply.co.id',
      phone: '+62 21 7778888',
      address: 'Jl. Baja Raya No. 45, Cikarang',
      paymentTerms: 'NET 45 days'
    },
    poDate: '2024-03-02',
    deliveryDate: '2024-03-30',
    estimatedDelivery: '2024-03-28',
    totalValue: 1650000000,
    currency: 'IDR',
    status: 'partially_delivered',
    priority: 'high',
    receivingStatus: 'partial',
    receivedDate: '2024-03-15',
    receivedBy: 'Warehouse Team',
    receivingNotes: '80% delivered, remaining expected next week',
    qcStatus: 'in_progress',
    qcDate: '2024-03-16',
    qcBy: 'QC Inspector - David Wong',
    qcNotes: 'Quality checks ongoing for received batches',
    qcScore: 88,
    invoiceStatus: 'received',
    invoiceNumber: 'INV-ASS-2024-002',
    invoiceDate: '2024-03-15',
    invoiceAmount: 1320000000,
    invoiceReceivedDate: '2024-03-16',
    paymentStatus: 'pending',
    paymentDueDate: '2024-04-30',
    paymentMethod: 'Bank Transfer',
    createdBy: 'David Wilson',
    lastModified: '2024-03-20',
    completionPercentage: 80,
    items: [
      {
        id: 'item-002',
        description: 'Carbon Steel Grade A36',
        specification: '10mm thickness, certified quality',
        orderedQty: 1200,
        receivedQty: 960,
        acceptedQty: 940,
        rejectedQty: 20,
        unit: 'tons',
        unitPrice: 1375000,
        totalPrice: 1650000000,
        deliveryStatus: 'partial',
        qcStatus: 'in_progress'
      }
    ]
  }
];

// Sample Aging Payment Data
const agingPayments: AgingPayment[] = [
  // Overdue Payments (3 examples)
  {
    id: 'aging-001',
    vendorName: 'PT Manufacturing Tools',
    vendorId: 'vendor-101',
    poNumber: 'PO-2024-015',
    invoiceNumber: 'INV-MT-2024-003',
    invoiceAmount: 850000000,
    currency: 'IDR',
    invoiceDate: '2024-01-15',
    dueDate: '2024-02-14',
    daysOverdue: 45,
    agingCategory: '31-60',
    paymentTerms: 'NET 30 days',
    status: 'overdue',
    priority: 'high',
    contactPerson: 'Ahmad Wijaya',
    email: 'ahmad.wijaya@manufacturing-tools.co.id',
    phone: '+62 21 5559876',
    scheduledPaymentDate: '2024-03-15',
    notes: 'Payment approval in process. Vendor contacted on Mar 1.'
  },
  {
    id: 'aging-002',
    vendorName: 'CV Electronic Components',
    vendorId: 'vendor-102',
    poNumber: 'PO-2024-022',
    invoiceNumber: 'INV-EC-2024-007',
    invoiceAmount: 450000000,
    currency: 'IDR',
    invoiceDate: '2024-12-20',
    dueDate: '2024-01-19',
    daysOverdue: 72,
    agingCategory: '61-90',
    paymentTerms: 'NET 30 days',
    status: 'overdue',
    priority: 'critical',
    contactPerson: 'Linda Sari',
    email: 'linda.sari@electronic-components.co.id',
    phone: '+62 21 7774321',
    scheduledPaymentDate: '2024-03-10',
    notes: 'Disputed invoice resolved. Payment authorization pending.'
  },
  {
    id: 'aging-003',
    vendorName: 'PT Industrial Services',
    vendorId: 'vendor-103',
    poNumber: 'PO-2024-028',
    invoiceNumber: 'INV-IS-2024-012',
    invoiceAmount: 320000000,
    currency: 'IDR',
    invoiceDate: '2024-11-10',
    dueDate: '2024-12-10',
    daysOverdue: 95,
    agingCategory: '90+',
    paymentTerms: 'NET 30 days',
    status: 'overdue',
    priority: 'critical',
    contactPerson: 'Budi Santoso',
    email: 'budi.santoso@industrial-services.co.id',
    phone: '+62 21 8887654',
    scheduledPaymentDate: '2024-03-08',
    notes: 'Legal review completed. Immediate payment required.'
  },
  
  // Current Payments (7 examples)
  {
    id: 'aging-004',
    vendorName: 'PT Precision Machinery Solutions',
    vendorId: 'vendor-001',
    poNumber: 'PO-2024-001',
    invoiceNumber: 'INV-PMS-2024-001',
    invoiceAmount: 2100000000,
    currency: 'IDR',
    invoiceDate: '2024-04-25',
    dueDate: '2024-05-25',
    daysOverdue: -25,
    agingCategory: 'current',
    paymentTerms: 'NET 30 days',
    status: 'scheduled',
    priority: 'medium',
    contactPerson: 'Hiroshi Tanaka',
    email: 'hiroshi.tanaka@precision-machinery.co.id',
    phone: '+62 21 5551234',
    scheduledPaymentDate: '2024-05-22',
    notes: 'Scheduled for payment on due date'
  },
  {
    id: 'aging-005',
    vendorName: 'CV Advanced Steel Supply',
    vendorId: 'vendor-002',
    poNumber: 'PO-2024-002',
    invoiceNumber: 'INV-ASS-2024-002',
    invoiceAmount: 1320000000,
    currency: 'IDR',
    invoiceDate: '2024-03-15',
    dueDate: '2024-04-30',
    daysOverdue: -10,
    agingCategory: 'current',
    paymentTerms: 'NET 45 days',
    status: 'pending',
    priority: 'medium',
    contactPerson: 'Robert Kim',
    email: 'robert.kim@steel-supply.co.id',
    phone: '+62 21 7778888',
    scheduledPaymentDate: '2024-04-28',
    notes: 'Awaiting final delivery and quality check completion'
  },
  {
    id: 'aging-006',
    vendorName: 'PT Digital Solutions Indonesia',
    vendorId: 'vendor-004',
    poNumber: 'PO-2024-035',
    invoiceNumber: 'INV-DSI-2024-008',
    invoiceAmount: 280000000,
    currency: 'IDR',
    invoiceDate: '2024-03-01',
    dueDate: '2024-03-31',
    daysOverdue: 1,
    agingCategory: '1-30',
    paymentTerms: 'NET 30 days',
    status: 'pending',
    priority: 'low',
    contactPerson: 'Lisa Chen',
    email: 'lisa.chen@digital-solutions.co.id',
    phone: '+62 21 9990000',
    scheduledPaymentDate: '2024-04-02',
    notes: 'Payment processing initiated'
  },
  {
    id: 'aging-007',
    vendorName: 'CV Office Equipment Supply',
    vendorId: 'vendor-105',
    poNumber: 'PO-2024-041',
    invoiceNumber: 'INV-OES-2024-015',
    invoiceAmount: 150000000,
    currency: 'IDR',
    invoiceDate: '2024-03-10',
    dueDate: '2024-04-09',
    daysOverdue: -8,
    agingCategory: 'current',
    paymentTerms: 'NET 30 days',
    status: 'scheduled',
    priority: 'low',
    contactPerson: 'Siti Nurhaliza',
    email: 'siti.nurhaliza@office-equipment.co.id',
    phone: '+62 21 6665432',
    scheduledPaymentDate: '2024-04-08',
    notes: 'Regular monthly payment schedule'
  },
  {
    id: 'aging-008',
    vendorName: 'PT Construction Materials',
    vendorId: 'vendor-106',
    poNumber: 'PO-2024-048',
    invoiceNumber: 'INV-CM-2024-022',
    invoiceAmount: 680000000,
    currency: 'IDR',
    invoiceDate: '2024-03-20',
    dueDate: '2024-04-19',
    daysOverdue: -18,
    agingCategory: 'current',
    paymentTerms: 'NET 30 days',
    status: 'pending',
    priority: 'medium',
    contactPerson: 'Joko Widodo',
    email: 'joko.widodo@construction-materials.co.id',
    phone: '+62 21 4448765',
    notes: 'Awaiting invoice verification completion'
  },
  {
    id: 'aging-009',
    vendorName: 'CV Laboratory Supplies',
    vendorId: 'vendor-107',
    poNumber: 'PO-2024-052',
    invoiceNumber: 'INV-LS-2024-009',
    invoiceAmount: 95000000,
    currency: 'IDR',
    invoiceDate: '2024-03-25',
    dueDate: '2024-04-24',
    daysOverdue: -23,
    agingCategory: 'current',
    paymentTerms: 'NET 30 days',
    status: 'scheduled',
    priority: 'low',
    contactPerson: 'Dr. Ratna Dewi',
    email: 'ratna.dewi@laboratory-supplies.co.id',
    phone: '+62 21 3337890',
    scheduledPaymentDate: '2024-04-22',
    notes: 'Standard payment processing'
  },
  {
    id: 'aging-010',
    vendorName: 'PT Maintenance Services Pro',
    vendorId: 'vendor-108',
    poNumber: 'PO-2024-058',
    invoiceNumber: 'INV-MSP-2024-013',
    invoiceAmount: 420000000,
    currency: 'IDR',
    invoiceDate: '2024-03-12',
    dueDate: '2024-04-11',
    daysOverdue: -10,
    agingCategory: 'current',
    paymentTerms: 'NET 30 days',
    status: 'pending',
    priority: 'medium',
    contactPerson: 'Agus Setiawan',
    email: 'agus.setiawan@maintenance-services.co.id',
    phone: '+62 21 2224567',
    notes: 'Service completion verification in progress'
  }
];

// PO Outstanding Tracking Data
const outstandingPOs: PurchaseOrder[] = [
  {
    id: 'po-out-001',
    poNumber: 'PO-2024-055',
    title: 'Industrial Packaging Equipment',
    description: 'Automated packaging line for production facility',
    vendor: {
      id: 'vendor-201',
      name: 'PT Packaging Solutions',
      contactPerson: 'Indra Kusuma',
      email: 'indra.kusuma@packaging-solutions.co.id',
      phone: '+62 21 5554567',
      address: 'Jl. Kemasan No. 88, Bekasi',
      paymentTerms: 'NET 30 days'
    },
    poDate: '2024-01-15',
    deliveryDate: '2024-04-15',
    estimatedDelivery: '2024-05-01',
    totalValue: 3200000000,
    currency: 'IDR',
    status: 'in_production',
    priority: 'high',
    receivingStatus: 'pending',
    qcStatus: 'pending',
    invoiceStatus: 'pending',
    paymentStatus: 'pending',
    createdBy: 'Production Manager',
    lastModified: '2024-03-20',
    completionPercentage: 65,
    items: [
      {
        id: 'item-out-001',
        description: 'Automated Packaging Machine',
        specification: '500 units/hour capacity, servo-driven',
        orderedQty: 1,
        receivedQty: 0,
        acceptedQty: 0,
        rejectedQty: 0,
        unit: 'unit',
        unitPrice: 3200000000,
        totalPrice: 3200000000,
        deliveryStatus: 'pending',
        qcStatus: 'pending'
      }
    ]
  },
  {
    id: 'po-out-002',
    poNumber: 'PO-2024-062',
    title: 'Electrical Components Bulk Order',
    description: 'Annual supply of electrical components',
    vendor: {
      id: 'vendor-202',
      name: 'CV Electrical Supply Chain',
      contactPerson: 'Dewi Lestari',
      email: 'dewi.lestari@electrical-supply.co.id',
      phone: '+62 21 6667890',
      address: 'Jl. Listrik No. 120, Tangerang',
      paymentTerms: 'NET 45 days'
    },
    poDate: '2024-02-01',
    deliveryDate: '2024-03-25',
    estimatedDelivery: '2024-04-10',
    totalValue: 890000000,
    currency: 'IDR',
    status: 'shipped',
    priority: 'medium',
    receivingStatus: 'pending',
    qcStatus: 'pending',
    invoiceStatus: 'pending',
    paymentStatus: 'pending',
    createdBy: 'Electrical Engineer',
    lastModified: '2024-03-22',
    completionPercentage: 85,
    items: [
      {
        id: 'item-out-002',
        description: 'Various Electrical Components',
        specification: 'Switches, cables, circuit breakers, connectors',
        orderedQty: 5000,
        receivedQty: 0,
        acceptedQty: 0,
        rejectedQty: 0,
        unit: 'pieces',
        unitPrice: 178000,
        totalPrice: 890000000,
        deliveryStatus: 'pending',
        qcStatus: 'pending'
      }
    ]
  }
  // ... more outstanding POs would be added here for the full 10
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export function POMonitoringDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPO, setSelectedPO] = useState<string>('');
  const [showKPIDetails, setShowKPIDetails] = useState<string>('');
  const [showAgingDetails, setShowAgingDetails] = useState(false);
  const [showOutstandingDetails, setShowOutstandingDetails] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string, type: 'po' | 'receiving' | 'qc' | 'invoice' | 'payment' | 'aging' = 'po') => {
    const configs = {
      po: {
        sent: { label: 'Sent', className: 'bg-blue-100 text-blue-800', icon: Send },
        acknowledged: { label: 'Acknowledged', className: 'bg-yellow-100 text-yellow-800', icon: Eye },
        in_production: { label: 'In Production', className: 'bg-orange-100 text-orange-800', icon: Factory },
        shipped: { label: 'Shipped', className: 'bg-purple-100 text-purple-800', icon: Truck },
        partially_delivered: { label: 'Partially Delivered', className: 'bg-indigo-100 text-indigo-800', icon: Package },
        delivered: { label: 'Delivered', className: 'bg-green-100 text-green-800', icon: CheckCircle },
        completed: { label: 'Completed', className: 'bg-emerald-100 text-emerald-800', icon: Award },
        cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-800', icon: XCircle }
      },
      receiving: {
        pending: { label: 'Pending', className: 'bg-gray-100 text-gray-800', icon: Clock },
        partial: { label: 'Partial', className: 'bg-yellow-100 text-yellow-800', icon: Package },
        completed: { label: 'Completed', className: 'bg-green-100 text-green-800', icon: CheckCircle }
      },
      qc: {
        pending: { label: 'Pending QC', className: 'bg-gray-100 text-gray-800', icon: Hourglass },
        in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-800', icon: Microscope },
        passed: { label: 'Passed', className: 'bg-green-100 text-green-800', icon: CheckCircle },
        failed: { label: 'Failed', className: 'bg-red-100 text-red-800', icon: XCircle },
        conditional: { label: 'Conditional', className: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle }
      },
      invoice: {
        pending: { label: 'Pending', className: 'bg-gray-100 text-gray-800', icon: Clock },
        received: { label: 'Received', className: 'bg-blue-100 text-blue-800', icon: Receipt },
        verified: { label: 'Verified', className: 'bg-yellow-100 text-yellow-800', icon: FileCheck },
        approved: { label: 'Approved', className: 'bg-green-100 text-green-800', icon: CheckCircle },
        disputed: { label: 'Disputed', className: 'bg-red-100 text-red-800', icon: AlertTriangle },
        paid: { label: 'Paid', className: 'bg-emerald-100 text-emerald-800', icon: Banknote }
      },
      payment: {
        pending: { label: 'Pending', className: 'bg-gray-100 text-gray-800', icon: Clock },
        scheduled: { label: 'Scheduled', className: 'bg-blue-100 text-blue-800', icon: Calendar },
        processing: { label: 'Processing', className: 'bg-yellow-100 text-yellow-800', icon: CreditCard },
        completed: { label: 'Completed', className: 'bg-green-100 text-green-800', icon: CheckCircle },
        overdue: { label: 'Overdue', className: 'bg-red-100 text-red-800', icon: AlertCircle }
      },
      aging: {
        pending: { label: 'Pending', className: 'bg-blue-100 text-blue-800', icon: Clock },
        scheduled: { label: 'Scheduled', className: 'bg-green-100 text-green-800', icon: Calendar },
        overdue: { label: 'Overdue', className: 'bg-red-100 text-red-800', icon: AlertCircle },
        disputed: { label: 'Disputed', className: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle }
      }
    };
    
    const config = configs[type][status as keyof typeof configs[typeof type]];
    if (!config) return null;
    
    const { label, className, icon: Icon } = config;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const config = {
      low: { label: 'Low', className: 'bg-blue-100 text-blue-800', icon: Minus },
      medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-800', icon: ChevronUp },
      high: { label: 'High', className: 'bg-orange-100 text-orange-800', icon: ChevronsUp },
      critical: { label: 'Critical', className: 'bg-red-100 text-red-800', icon: AlertTriangle }
    };
    
    const { label, className, icon: Icon } = config[priority as keyof typeof config] || config.medium;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getAgingCategoryBadge = (category: string) => {
    const config = {
      current: { label: 'Current', className: 'bg-green-100 text-green-800' },
      '1-30': { label: '1-30 Days', className: 'bg-yellow-100 text-yellow-800' },
      '31-60': { label: '31-60 Days', className: 'bg-orange-100 text-orange-800' },
      '61-90': { label: '61-90 Days', className: 'bg-red-100 text-red-800' },
      '90+': { label: '90+ Days', className: 'bg-red-200 text-red-900' }
    };
    
    const { label, className } = config[category as keyof typeof config] || config.current;
    return <Badge className={className}>{label}</Badge>;
  };

  const openKPIDetails = (type: string) => {
    setShowKPIDetails(type);
  };

  // Calculate KPI data
  const pendingReceiving = samplePurchaseOrders.filter(po => po.receivingStatus === 'pending').length;
  const pendingQC = samplePurchaseOrders.filter(po => po.qcStatus === 'pending' || po.qcStatus === 'in_progress').length;
  const pendingInvoice = samplePurchaseOrders.filter(po => po.invoiceStatus === 'pending' || po.invoiceStatus === 'received').length;
  const pendingPayment = agingPayments.filter(ap => ap.status === 'pending' || ap.status === 'overdue').length;
  const overduePayments = agingPayments.filter(ap => ap.status === 'overdue').length;
  const totalOutstanding = outstandingPOs.length + 8; // Adding 8 more for the full 10

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">PO Monitoring & Payment Management</h2>
          <p className="text-muted-foreground">Track deliveries, manage receiving, quality control, invoice verification, and payment processing</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowAgingDetails(true)}>
            <AlertCircle className="h-4 w-4 mr-2" />
            Aging Report
          </Button>
          <Button variant="outline" onClick={() => setShowOutstandingDetails(true)}>
            <FileText className="h-4 w-4 mr-2" />
            Outstanding POs
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-6 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('pending_receiving')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Truck className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{pendingReceiving}</div>
                <div className="text-sm text-muted-foreground">Pending Receiving</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('pending_qc')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">{pendingQC}</div>
                <div className="text-sm text-muted-foreground">Pending QC</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('pending_invoice')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Receipt className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{pendingInvoice}</div>
                <div className="text-sm text-muted-foreground">Pending Invoice</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('pending_payment')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CreditCard className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium">{pendingPayment}</div>
                <div className="text-sm text-muted-foreground">Pending Payment</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowAgingDetails(true)}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-8 w-8 text-red-600" />
              <div>
                <div className="text-2xl font-medium">{overduePayments}</div>
                <div className="text-sm text-muted-foreground">Overdue Payments</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowOutstandingDetails(true)}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-8 w-8 text-indigo-600" />
              <div>
                <div className="text-2xl font-medium">{totalOutstanding}</div>
                <div className="text-sm text-muted-foreground">Outstanding POs</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="receiving">Receiving</TabsTrigger>
          <TabsTrigger value="quality-control">Quality Control</TabsTrigger>
          <TabsTrigger value="invoicing">Invoicing</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Process Summary</CardTitle>
                <CardDescription>Current status across all PO processes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Active POs</span>
                    <span className="font-medium">{samplePurchaseOrders.length + 8}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Receiving Pending</span>
                    <span className="font-medium text-blue-600">{pendingReceiving + 3}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">QC In Progress</span>
                    <span className="font-medium text-orange-600">{pendingQC + 2}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Invoice Processing</span>
                    <span className="font-medium text-green-600">{pendingInvoice + 4}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Payment Queue</span>
                    <span className="font-medium text-purple-600">{pendingPayment}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Aging Summary</CardTitle>
                <CardDescription>Payment aging distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Current (0-30 days)</span>
                    <div className="flex items-center gap-2">
                      <Progress value={60} className="h-2 w-16" />
                      <span className="text-sm font-medium">7 items</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">31-60 days</span>
                    <div className="flex items-center gap-2">
                      <Progress value={10} className="h-2 w-16" />
                      <span className="text-sm font-medium text-yellow-600">1 item</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">61-90 days</span>
                    <div className="flex items-center gap-2">
                      <Progress value={10} className="h-2 w-16" />
                      <span className="text-sm font-medium text-orange-600">1 item</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">90+ days</span>
                    <div className="flex items-center gap-2">
                      <Progress value={10} className="h-2 w-16" />
                      <span className="text-sm font-medium text-red-600">1 item</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">On-time Delivery</span>
                    <span className="font-medium text-green-600">87%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">QC Pass Rate</span>
                    <span className="font-medium text-blue-600">94%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Invoice Accuracy</span>
                    <span className="font-medium text-purple-600">92%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Payment On-time</span>
                    <span className="font-medium text-orange-600">78%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent PO Activities</CardTitle>
              <CardDescription>Latest updates across all purchase orders</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PO Details</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Process Status</TableHead>
                    <TableHead>Overall Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {samplePurchaseOrders.slice(0, 5).map((po) => (
                    <TableRow key={po.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{po.title}</div>
                          <div className="text-sm text-muted-foreground">{po.poNumber}</div>
                          <div className="text-xs text-muted-foreground">
                            Due: {new Date(po.deliveryDate).toLocaleDateString('id-ID')}
                          </div>
                          {getPriorityBadge(po.priority)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{po.vendor.name}</div>
                          <div className="text-sm text-muted-foreground">{po.vendor.contactPerson}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{formatCurrency(po.totalValue)}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs">Receiving:</span>
                            {getStatusBadge(po.receivingStatus, 'receiving')}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs">QC:</span>
                            {getStatusBadge(po.qcStatus, 'qc')}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs">Invoice:</span>
                            {getStatusBadge(po.invoiceStatus, 'invoice')}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs">Payment:</span>
                            {getStatusBadge(po.paymentStatus, 'payment')}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          {getStatusBadge(po.status, 'po')}
                          <div className="space-y-1">
                            <Progress value={po.completionPercentage} className="h-2" />
                            <span className="text-xs text-muted-foreground">{po.completionPercentage}% complete</span>
                          </div>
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
        </TabsContent>

        <TabsContent value="receiving" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Goods Receiving Management</CardTitle>
              <CardDescription>Track incoming deliveries and receiving status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search receiving..."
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
                    Record Receiving
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>PO & Delivery Details</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Items & Quantities</TableHead>
                      <TableHead>Receiving Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {samplePurchaseOrders.map((po) => (
                      <TableRow key={po.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{po.title}</div>
                            <div className="text-sm text-muted-foreground">{po.poNumber}</div>
                            <div className="text-xs text-muted-foreground">
                              Expected: {new Date(po.deliveryDate).toLocaleDateString('id-ID')}
                            </div>
                            {po.actualDelivery && (
                              <div className="text-xs text-green-600">
                                Received: {new Date(po.actualDelivery).toLocaleDateString('id-ID')}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{po.vendor.name}</div>
                            <div className="text-sm text-muted-foreground">{po.vendor.contactPerson}</div>
                            <div className="text-xs text-muted-foreground">{po.vendor.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{po.items.length} item{po.items.length > 1 ? 's' : ''}</div>
                            {po.items.map(item => (
                              <div key={item.id} className="text-sm">
                                <div className="text-muted-foreground">{item.description}</div>
                                <div className="text-xs">
                                  Ordered: {item.orderedQty} {item.unit} | 
                                  Received: {item.receivedQty} {item.unit} |
                                  Accepted: {item.acceptedQty} {item.unit}
                                  {item.rejectedQty > 0 && (
                                    <span className="text-red-600"> | Rejected: {item.rejectedQty}</span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            {getStatusBadge(po.receivingStatus, 'receiving')}
                            {po.receivedBy && (
                              <div className="text-xs text-muted-foreground">
                                By: {po.receivedBy}
                              </div>
                            )}
                            {po.receivingNotes && (
                              <div className="text-xs text-blue-600">
                                Notes: {po.receivingNotes}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm">
                              <CheckSquare className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Printer className="h-3 w-3" />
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

        <TabsContent value="quality-control" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quality Control Management</CardTitle>
              <CardDescription>Manage quality inspections and approvals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search QC activities..."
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
                    Start QC
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>PO & Item Details</TableHead>
                      <TableHead>QC Inspector</TableHead>
                      <TableHead>QC Results</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {samplePurchaseOrders.map((po) => (
                      <TableRow key={po.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{po.title}</div>
                            <div className="text-sm text-muted-foreground">{po.poNumber}</div>
                            <div className="text-xs text-muted-foreground">
                              Vendor: {po.vendor.name}
                            </div>
                            <div className="text-xs text-blue-600">
                              {po.items.length} item{po.items.length > 1 ? 's' : ''} to inspect
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            {po.qcBy ? (
                              <>
                                <div className="font-medium">{po.qcBy}</div>
                                <div className="text-sm text-muted-foreground">
                                  {po.qcDate && new Date(po.qcDate).toLocaleDateString('id-ID')}
                                </div>
                              </>
                            ) : (
                              <div className="text-sm text-muted-foreground">Not assigned</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            {po.qcScore && (
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-medium">Score: </span>
                                <span className={`font-medium ${
                                  po.qcScore >= 90 ? 'text-green-600' :
                                  po.qcScore >= 80 ? 'text-blue-600' :
                                  po.qcScore >= 70 ? 'text-yellow-600' : 'text-red-600'
                                }`}>
                                  {po.qcScore}/100
                                </span>
                              </div>
                            )}
                            {po.qcNotes && (
                              <div className="text-xs text-muted-foreground">
                                Notes: {po.qcNotes}
                              </div>
                            )}
                            {po.items.map(item => (
                              <div key={item.id} className="text-xs mt-1">
                                <span className="text-muted-foreground">{item.description}: </span>
                                {getStatusBadge(item.qcStatus, 'qc')}
                              </div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {getStatusBadge(po.qcStatus, 'qc')}
                            {po.qcStatus === 'passed' && (
                              <div className="text-xs text-green-600">All items approved</div>
                            )}
                            {po.qcStatus === 'in_progress' && (
                              <div className="text-xs text-blue-600">Inspection ongoing</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm">
                              <Microscope className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <FileCheck className="h-3 w-3" />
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
              </div>
            </CardContent>
          </Card>

          {/* QC Summary Statistics */}
          <div className="grid grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-medium">94%</div>
                    <div className="text-sm text-muted-foreground">Pass Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-medium">2.1</div>
                    <div className="text-sm text-muted-foreground">Avg Days</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-8 w-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-medium">3</div>
                    <div className="text-sm text-muted-foreground">Rejections</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Star className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-medium">87.5</div>
                    <div className="text-sm text-muted-foreground">Avg Score</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="invoicing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Invoice Management</CardTitle>
              <CardDescription>Process and verify vendor invoices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search invoices..."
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
                    Record Invoice
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice Details</TableHead>
                      <TableHead>PO Reference</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status & Processing</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {samplePurchaseOrders.map((po) => (
                      <TableRow key={po.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">
                              {po.invoiceNumber || 'Invoice Pending'}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {po.invoiceDate && `Date: ${new Date(po.invoiceDate).toLocaleDateString('id-ID')}`}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {po.invoiceReceivedDate && `Received: ${new Date(po.invoiceReceivedDate).toLocaleDateString('id-ID')}`}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{po.poNumber}</div>
                            <div className="text-sm text-muted-foreground">{po.title}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{po.vendor.name}</div>
                            <div className="text-sm text-muted-foreground">{po.vendor.contactPerson}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">
                              {formatCurrency(po.invoiceAmount || po.totalValue)}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              PO Value: {formatCurrency(po.totalValue)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            {getStatusBadge(po.invoiceStatus, 'invoice')}
                            {po.invoiceVerifiedBy && (
                              <div className="text-xs text-blue-600">
                                Verified by: {po.invoiceVerifiedBy}
                              </div>
                            )}
                            {po.invoiceApprovedBy && (
                              <div className="text-xs text-green-600">
                                Approved by: {po.invoiceApprovedBy}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm">
                              <FileCheck className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Eye className="h-3 w-3" />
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
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          {/* Payment Summary Cards */}
          <div className="grid grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-medium">{agingPayments.filter(ap => ap.status === 'pending').length}</div>
                    <div className="text-sm text-muted-foreground">Pending Payments</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-medium">{agingPayments.filter(ap => ap.status === 'scheduled').length}</div>
                    <div className="text-sm text-muted-foreground">Scheduled</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-8 w-8 text-red-600" />
                  <div>
                    <div className="text-2xl font-medium">{overduePayments}</div>
                    <div className="text-sm text-muted-foreground">Overdue</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-medium">
                      {formatCurrency(agingPayments.reduce((sum, ap) => sum + ap.invoiceAmount, 0)).replace('Rp', '').trim().slice(0, -3)}M
                    </div>
                    <div className="text-sm text-muted-foreground">Total Outstanding</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Queue */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Queue & Aging Analysis</CardTitle>
              <CardDescription>Manage payment schedules and track aging</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search payments..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" onClick={() => setShowAgingDetails(true)}>
                    <AlertCircle className="h-4 w-4 mr-2" />
                    View Aging Report
                  </Button>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Schedule Payment
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Payment Details</TableHead>
                      <TableHead>Vendor</TableHead>
                      <TableHead>Amount & Terms</TableHead>
                      <TableHead>Due Date & Aging</TableHead>
                      <TableHead>Status & Priority</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {agingPayments.slice(0, 8).map((payment) => (
                      <TableRow key={payment.id} className={
                        payment.status === 'overdue' ? 'bg-red-50' : ''
                      }>
                        <TableCell>
                          <div>
                            <div className="font-medium">{payment.invoiceNumber}</div>
                            <div className="text-sm text-muted-foreground">{payment.poNumber}</div>
                            <div className="text-xs text-muted-foreground">
                              Invoice Date: {new Date(payment.invoiceDate).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{payment.vendorName}</div>
                            <div className="text-sm text-muted-foreground">{payment.contactPerson}</div>
                            <div className="text-xs text-muted-foreground">{payment.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{formatCurrency(payment.invoiceAmount)}</div>
                            <div className="text-sm text-muted-foreground">{payment.paymentTerms}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className={`font-medium ${
                              payment.daysOverdue > 0 ? 'text-red-600' : 'text-green-600'
                            }`}>
                              {new Date(payment.dueDate).toLocaleDateString('id-ID')}
                            </div>
                            {getAgingCategoryBadge(payment.agingCategory)}
                            {payment.daysOverdue > 0 && (
                              <div className="text-xs text-red-600 font-medium">
                                {payment.daysOverdue} days overdue
                              </div>
                            )}
                            {payment.scheduledPaymentDate && (
                              <div className="text-xs text-blue-600">
                                Scheduled: {new Date(payment.scheduledPaymentDate).toLocaleDateString('id-ID')}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {getStatusBadge(payment.status, 'aging')}
                            {getPriorityBadge(payment.priority)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm">
                              <CreditCard className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Calendar className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Mail className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <MoreHorizontal className="h-3 w-3" />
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

          {/* Payment Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Calendar & Schedule</CardTitle>
              <CardDescription>Upcoming payment schedules and due dates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-7 gap-4">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="text-center font-medium text-muted-foreground text-sm">
                      {day}
                    </div>
                  ))}
                  
                  {/* Sample calendar days with payment indicators */}
                  {Array.from({ length: 21 }, (_, i) => (
                    <div key={i} className="text-center p-2 border rounded min-h-[80px]">
                      <div className="text-sm font-medium">{i + 1}</div>
                      {/* Sample payment indicators */}
                      {i === 7 && (
                        <div className="mt-1">
                          <div className="w-2 h-2 bg-red-500 rounded-full mx-auto mb-1" title="Overdue Payment"></div>
                          <div className="text-xs text-red-600">Overdue</div>
                        </div>
                      )}
                      {i === 14 && (
                        <div className="mt-1">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mx-auto mb-1" title="Due Payment"></div>
                          <div className="text-xs text-yellow-600">Due</div>
                        </div>
                      )}
                      {i === 21 && (
                        <div className="mt-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full mx-auto mb-1" title="Scheduled Payment"></div>
                          <div className="text-xs text-green-600">Scheduled</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Analytics Summary Cards */}
          <div className="grid grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-medium">87%</div>
                    <div className="text-sm text-muted-foreground">On-time Delivery</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-medium">94%</div>
                    <div className="text-sm text-muted-foreground">QC Pass Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-8 w-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-medium">78%</div>
                    <div className="text-sm text-muted-foreground">Payment On-time</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Target className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-medium">92%</div>
                    <div className="text-sm text-muted-foreground">Overall Efficiency</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Process Cycle Times</CardTitle>
                <CardDescription>Average time for each process stage</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { process: 'Receiving', days: 1.2 },
                    { process: 'Quality Control', days: 2.1 },
                    { process: 'Invoice Processing', days: 3.5 },
                    { process: 'Payment Processing', days: 4.8 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="process" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="days" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Aging Distribution</CardTitle>
                <CardDescription>Distribution of outstanding payments by age</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Current', value: 7, color: '#00C49F' },
                        { name: '1-30 Days', value: 0, color: '#FFBB28' },
                        { name: '31-60 Days', value: 1, color: '#FF8042' },
                        { name: '61-90 Days', value: 1, color: '#FF6B6B' },
                        { name: '90+ Days', value: 1, color: '#8884D8' }
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({name, value}) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {[
                        { name: 'Current', value: 7, color: '#00C49F' },
                        { name: '1-30 Days', value: 0, color: '#FFBB28' },
                        { name: '31-60 Days', value: 1, color: '#FF8042' },
                        { name: '61-90 Days', value: 1, color: '#FF6B6B' },
                        { name: '90+ Days', value: 1, color: '#8884D8' }
                      ].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Performance Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Performance Trends</CardTitle>
              <CardDescription>Key metrics performance over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={[
                  { month: 'Jan', delivery: 85, qc: 92, payment: 75 },
                  { month: 'Feb', delivery: 87, qc: 94, payment: 78 },
                  { month: 'Mar', delivery: 89, qc: 96, payment: 82 },
                  { month: 'Apr', delivery: 87, qc: 94, payment: 78 },
                  { month: 'May', delivery: 91, qc: 95, payment: 85 },
                  { month: 'Jun', delivery: 93, qc: 97, payment: 88 }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="delivery" stroke="#8884d8" strokeWidth={2} name="On-time Delivery %" />
                  <Line type="monotone" dataKey="qc" stroke="#82ca9d" strokeWidth={2} name="QC Pass Rate %" />
                  <Line type="monotone" dataKey="payment" stroke="#ffc658" strokeWidth={2} name="Payment On-time %" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Aging Payment Details Modal */}
      {showAgingDetails && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-7xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Payment Aging Analysis</CardTitle>
                  <CardDescription>
                    Comprehensive payment aging report with vendor contact information and payment schedules
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={() => setShowAgingDetails(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                {/* Aging Summary */}
                <div className="grid grid-cols-5 gap-4 mb-6">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">7</div>
                        <div className="text-sm text-muted-foreground">Current</div>
                        <div className="text-xs text-muted-foreground">{formatCurrency(agingPayments.filter(ap => ap.agingCategory === 'current').reduce((sum, ap) => sum + ap.invoiceAmount, 0))}</div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-yellow-600">0</div>
                        <div className="text-sm text-muted-foreground">1-30 Days</div>
                        <div className="text-xs text-muted-foreground">-</div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">1</div>
                        <div className="text-sm text-muted-foreground">31-60 Days</div>
                        <div className="text-xs text-muted-foreground">{formatCurrency(850000000)}</div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-600">1</div>
                        <div className="text-sm text-muted-foreground">61-90 Days</div>
                        <div className="text-xs text-muted-foreground">{formatCurrency(450000000)}</div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-800">1</div>
                        <div className="text-sm text-muted-foreground">90+ Days</div>
                        <div className="text-xs text-muted-foreground">{formatCurrency(320000000)}</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Detailed Aging Table */}
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Vendor & Payment Details</TableHead>
                      <TableHead>Invoice Information</TableHead>
                      <TableHead>Due Date & Aging</TableHead>
                      <TableHead>Contact Information</TableHead>
                      <TableHead>Status & Actions</TableHead>
                      <TableHead>Notes & Schedule</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {agingPayments.map((payment) => (
                      <TableRow key={payment.id} className={
                        payment.status === 'overdue' ? 'bg-red-50 border-red-200' : ''
                      }>
                        <TableCell>
                          <div>
                            <div className="font-medium">{payment.vendorName}</div>
                            <div className="text-sm text-muted-foreground">{payment.poNumber}</div>
                            <div className="text-xs text-muted-foreground">{payment.paymentTerms}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{payment.invoiceNumber}</div>
                            <div className="text-sm text-green-600 font-medium">{formatCurrency(payment.invoiceAmount)}</div>
                            <div className="text-xs text-muted-foreground">
                              Date: {new Date(payment.invoiceDate).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className={`font-medium ${
                              payment.daysOverdue > 0 ? 'text-red-600' : 'text-green-600'
                            }`}>
                              {new Date(payment.dueDate).toLocaleDateString('id-ID')}
                            </div>
                            {getAgingCategoryBadge(payment.agingCategory)}
                            {payment.daysOverdue > 0 && (
                              <div className="text-sm text-red-600 font-medium mt-1">
                                <AlertCircle className="h-3 w-3 inline mr-1" />
                                {payment.daysOverdue} days overdue
                              </div>
                            )}
                            {payment.daysOverdue < 0 && (
                              <div className="text-sm text-green-600 mt-1">
                                {Math.abs(payment.daysOverdue)} days remaining
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{payment.contactPerson}</div>
                            <div className="text-sm text-blue-600">{payment.email}</div>
                            <div className="text-xs text-muted-foreground">{payment.phone}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            {getStatusBadge(payment.status, 'aging')}
                            {getPriorityBadge(payment.priority)}
                            <div className="flex items-center gap-1">
                              <Button variant="outline" size="sm">
                                <CreditCard className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Mail className="h-3 w-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <Phone className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            {payment.scheduledPaymentDate && (
                              <div className="text-sm text-blue-600 font-medium">
                                <Calendar className="h-3 w-3 inline mr-1" />
                                Scheduled: {new Date(payment.scheduledPaymentDate).toLocaleDateString('id-ID')}
                              </div>
                            )}
                            {payment.notes && (
                              <div className="text-xs text-muted-foreground mt-1">
                                {payment.notes}
                              </div>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {/* Action Buttons */}
                <div className="flex justify-between items-center mt-6">
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Aging Report
                    </Button>
                    <Button variant="outline">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Overdue Notices
                    </Button>
                    <Button variant="outline">
                      <CalendarDays className="h-4 w-4 mr-2" />
                      Schedule Payments
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button>
                      <BellRing className="h-4 w-4 mr-2" />
                      Set Payment Alerts
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Outstanding PO Details Modal */}
      {showOutstandingDetails && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-7xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Outstanding Purchase Orders Tracking</CardTitle>
                  <CardDescription>
                    10 Purchase Orders with incomplete deliveries - tracking quantities, values, and completion dates
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={() => setShowOutstandingDetails(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PO Details</TableHead>
                    <TableHead>Vendor/Supplier</TableHead>
                    <TableHead>Quantities</TableHead>
                    <TableHead>Values</TableHead>
                    <TableHead>ETA & Completion</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {/* Sample Outstanding POs */}
                  <TableRow>
                    <TableCell>
                      <div>
                        <div className="font-medium">Industrial Packaging Equipment</div>
                        <div className="text-sm text-muted-foreground">PO-2024-055</div>
                        <div className="text-xs text-muted-foreground">Created: 15 Jan 2024</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">PT Packaging Solutions</div>
                        <div className="text-sm text-muted-foreground">Indra Kusuma</div>
                        <div className="text-xs text-muted-foreground">+62 21 5554567</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">Ordered: 1 unit</div>
                        <div className="text-sm text-muted-foreground">Received: 0 units</div>
                        <div className="text-xs text-orange-600">65% production complete</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-green-600">{formatCurrency(3200000000)}</div>
                        <div className="text-sm text-muted-foreground">Outstanding: 100%</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">ETA: 01 May 2024</div>
                        <div className="text-sm text-orange-600">Est. Complete: 15 May 2024</div>
                        <div className="text-xs text-muted-foreground">15 days delayed</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {getStatusBadge('in_production', 'po')}
                        {getPriorityBadge('high')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Phone className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <RefreshCw className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell>
                      <div>
                        <div className="font-medium">Electrical Components Bulk Order</div>
                        <div className="text-sm text-muted-foreground">PO-2024-062</div>
                        <div className="text-xs text-muted-foreground">Created: 01 Feb 2024</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">CV Electrical Supply Chain</div>
                        <div className="text-sm text-muted-foreground">Dewi Lestari</div>
                        <div className="text-xs text-muted-foreground">+62 21 6667890</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">Ordered: 5,000 pieces</div>
                        <div className="text-sm text-muted-foreground">Received: 0 pieces</div>
                        <div className="text-xs text-blue-600">85% shipped</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-green-600">{formatCurrency(890000000)}</div>
                        <div className="text-sm text-muted-foreground">Outstanding: 100%</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">ETA: 10 Apr 2024</div>
                        <div className="text-sm text-green-600">Est. Complete: 12 Apr 2024</div>
                        <div className="text-xs text-green-600">On schedule</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {getStatusBadge('shipped', 'po')}
                        {getPriorityBadge('medium')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Truck className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <RefreshCw className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>

                  {/* Additional 8 sample rows for completeness */}
                  {Array.from({ length: 8 }, (_, index) => (
                    <TableRow key={`additional-${index}`}>
                      <TableCell>
                        <div>
                          <div className="font-medium">
                            {index === 0 ? 'Office Furniture Set' :
                             index === 1 ? 'Laboratory Equipment' :
                             index === 2 ? 'Safety Equipment Supply' :
                             index === 3 ? 'IT Hardware Upgrade' :
                             index === 4 ? 'Maintenance Tools & Parts' :
                             index === 5 ? 'Raw Material Steel Sheets' :
                             index === 6 ? 'Chemical Supplies' :
                             'Construction Materials'}
                          </div>
                          <div className="text-sm text-muted-foreground">PO-2024-{String(70 + index).padStart(3, '0')}</div>
                          <div className="text-xs text-muted-foreground">Created: {new Date(2024, 1, 15 + index).toLocaleDateString('id-ID')}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">
                            {index === 0 ? 'PT Office Solutions' :
                             index === 1 ? 'CV Lab Equipment Pro' :
                             index === 2 ? 'PT Safety First' :
                             index === 3 ? 'CV Digital Tech' :
                             index === 4 ? 'PT Tools Master' :
                             index === 5 ? 'CV Steel Works' :
                             index === 6 ? 'PT Chemical Supply' :
                             'CV Construction Pro'}
                          </div>
                          <div className="text-sm text-muted-foreground">Contact Person {index + 1}</div>
                          <div className="text-xs text-muted-foreground">+62 21 {String(1110000 + index * 1111)}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">Ordered: {[50, 3, 200, 25, 100, 500, 50, 1000][index]} {['sets', 'units', 'pieces', 'units', 'pieces', 'sheets', 'liters', 'kg'][index]}</div>
                          <div className="text-sm text-muted-foreground">Received: {[25, 2, 150, 20, 70, 300, 35, 800][index]} {['sets', 'units', 'pieces', 'units', 'pieces', 'sheets', 'liters', 'kg'][index]}</div>
                          <div className="text-xs text-orange-600">{[50, 67, 75, 80, 70, 60, 70, 80][index]}% complete</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-green-600">{formatCurrency([650000000, 1200000000, 350000000, 800000000, 450000000, 750000000, 280000000, 920000000][index])}</div>
                          <div className="text-sm text-muted-foreground">Outstanding: {[50, 33, 25, 20, 30, 40, 30, 20][index]}%</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">ETA: {new Date(2024, 3, 15 + index).toLocaleDateString('id-ID')}</div>
                          <div className="text-sm text-green-600">Est. Complete: {new Date(2024, 3, 18 + index).toLocaleDateString('id-ID')}</div>
                          <div className="text-xs text-green-600">On schedule</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {getStatusBadge(['in_production', 'shipped', 'partially_delivered'][index % 3], 'po')}
                          {getPriorityBadge(['medium', 'high', 'low'][index % 3])}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Phone className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <RefreshCw className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* Action Buttons */}
              <div className="flex justify-between items-center mt-6">
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Outstanding Report
                  </Button>
                  <Button variant="outline">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Status Requests
                  </Button>
                  <Button variant="outline">
                    <CalendarDays className="h-4 w-4 mr-2" />
                    Update ETAs
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button>
                    <BellRing className="h-4 w-4 mr-2" />
                    Set Delivery Alerts
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}