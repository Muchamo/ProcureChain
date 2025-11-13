import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from './ui/table';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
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
  MessageSquare,
  Phone,
  Video,
  FileCheck,
  PlayCircle,
  Gavel,
  Scale,
  Handshake,
  Timer,
  Percent,
  Calculator,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  Truck,
  Loader2,
  Save,
  Star,
  MapPin,
  Globe,
  Calendar as CalendarIcon,
  PenTool,
  Paperclip,
  Trash2,
  Info,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';

// Types for Negotiation & PO Management
interface NegotiationItem {
  id: string;
  description: string;
  specification: string;
  quantity: number;
  unit: string;
  initialPrice: number;
  negotiatedPrice: number;
  finalPrice?: number;
  savings: number;
  savingsPercent: number;
}

interface Negotiation {
  id: string;
  negotiationId: string;
  title: string;
  description: string;
  vendor: {
    id: string;
    name: string;
    contactPerson: string;
    email: string;
    phone: string;
    rating: number;
  };
  rfqId: string;
  status: 'initiated' | 'in_progress' | 'pending_approval' | 'approved' | 'rejected' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  startDate: string;
  targetDate: string;
  lastActivity: string;
  negotiator: string;
  items: NegotiationItem[];
  totalInitialValue: number;
  totalNegotiatedValue: number;
  totalSavings: number;
  savingsPercent: number;
  terms: {
    paymentTerms: string;
    deliveryTerms: string;
    warrantyTerms: string;
    penaltyClause: string;
  };
  meetings: {
    id: string;
    date: string;
    type: 'phone' | 'video' | 'in_person';
    duration: number;
    attendees: string[];
    outcomes: string;
  }[];
  documents: string[];
  notes: string;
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
  };
  negotiationId: string;
  status: 'draft' | 'sent' | 'acknowledged' | 'in_production' | 'partially_delivered' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  poDate: string;
  deliveryDate: string;
  estimatedDelivery: string;
  totalValue: number;
  currency: string;
  paymentTerms: string;
  deliveryTerms: string;
  items: NegotiationItem[];
  approvedBy: string;
  approvalDate: string;
  createdBy: string;
  lastModified: string;
  deliveryProgress: number;
  invoiceStatus: 'pending' | 'partial' | 'completed';
  paymentStatus: 'pending' | 'partial' | 'completed';
}

// New Negotiation Form interface
interface NewNegotiationFormData {
  title: string;
  description: string;
  rfqId: string;
  vendorId: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  targetDate: string;
  negotiator: string;
  department: string;
  category: string;
  objectives: string;
  negotiationStrategy: string;
  maxBudget: string;
  minSavingsTarget: string;
  paymentTermsTarget: string;
  deliveryTermsTarget: string;
  warrantyRequirements: string;
  penaltyRequirements: string;
  specialRequirements: string;
  riskAssessment: string;
  approvalRequired: boolean;
  autoCreatePO: boolean;
}

// Sample vendor data for negotiation creation
const availableVendors = [
  {
    id: 'vendor-001',
    name: 'PT Precision Machinery Solutions',
    contactPerson: 'Hiroshi Tanaka',
    email: 'hiroshi.tanaka@precision-machinery.co.id',
    phone: '+62 21 5551234',
    rating: 4.5,
    category: 'Manufacturing Equipment',
    location: 'Jakarta'
  },
  {
    id: 'vendor-002',
    name: 'CV Advanced Steel Supply',
    contactPerson: 'Robert Kim',
    email: 'robert.kim@steel-supply.co.id',
    phone: '+62 21 7778888',
    rating: 4.2,
    category: 'Raw Materials',
    location: 'Surabaya'
  },
  {
    id: 'vendor-003',
    name: 'PT Digital Solutions Indonesia',
    contactPerson: 'Lisa Chen',
    email: 'lisa.chen@digital-solutions.co.id',
    phone: '+62 21 9990000',
    rating: 4.8,
    category: 'IT Services',
    location: 'Jakarta'
  },
  {
    id: 'vendor-004',
    name: 'PT Construction Materials Pro',
    contactPerson: 'Ahmad Santoso',
    email: 'ahmad@construction-pro.co.id',
    phone: '+62 21 3334444',
    rating: 4.1,
    category: 'Construction',
    location: 'Bandung'
  },
  {
    id: 'vendor-005',
    name: 'CV Safety Equipment Indonesia',
    contactPerson: 'Maya Sari',
    email: 'maya@safety-equipment.co.id',
    phone: '+62 21 5556666',
    rating: 4.3,
    category: 'Safety Equipment',
    location: 'Jakarta'
  }
];

// Sample RFQ data for reference
const availableRFQs = [
  {
    id: 'RFQ-2025-001',
    title: 'Manufacturing Equipment Procurement',
    description: 'CNC Machine and supporting equipment',
    estimatedValue: 2500000000,
    deadline: '2025-02-15',
    status: 'evaluation_complete'
  },
  {
    id: 'RFQ-2025-002',
    title: 'Annual Raw Materials Supply',
    description: 'Steel and aluminum materials for production',
    estimatedValue: 1800000000,
    deadline: '2025-02-20',
    status: 'evaluation_complete'
  },
  {
    id: 'RFQ-2025-003',
    title: 'IT Infrastructure Upgrade',
    description: 'Cloud services and software licenses',
    estimatedValue: 950000000,
    deadline: '2025-02-25',
    status: 'evaluation_complete'
  },
  {
    id: 'RFQ-2025-004',
    title: 'Construction Services Contract',
    description: 'Facility expansion and renovation',
    estimatedValue: 3200000000,
    deadline: '2025-03-01',
    status: 'evaluation_complete'
  },
  {
    id: 'RFQ-2025-005',
    title: 'Safety Equipment Procurement',
    description: 'Personal protective equipment and safety systems',
    estimatedValue: 650000000,
    deadline: '2025-03-05',
    status: 'evaluation_complete'
  }
];

// Sample Negotiation Data
const sampleNegotiations: Negotiation[] = [
  {
    id: 'neg-001',
    negotiationId: 'NEG-2024-001',
    title: 'CNC Machine Procurement Negotiation',
    description: 'Price negotiation for 2 units CNC Machining Centers',
    vendor: {
      id: 'vendor-001',
      name: 'PT Precision Machinery Solutions',
      contactPerson: 'Hiroshi Tanaka',
      email: 'hiroshi.tanaka@precision-machinery.co.id',
      phone: '+62 21 5551234',
      rating: 4.5
    },
    rfqId: 'RFQ-2024-001',
    status: 'in_progress',
    priority: 'high',
    startDate: '2024-02-20',
    targetDate: '2024-03-05',
    lastActivity: '2024-02-28',
    negotiator: 'Sarah Johnson',
    totalInitialValue: 2400000000,
    totalNegotiatedValue: 2100000000,
    totalSavings: 300000000,
    savingsPercent: 12.5,
    terms: {
      paymentTerms: '30% advance, 70% on delivery',
      deliveryTerms: 'FOB Jakarta, 8 weeks delivery',
      warrantyTerms: '2 years comprehensive warranty',
      penaltyClause: '1% per week delay penalty'
    },
    meetings: [
      {
        id: 'meet-001',
        date: '2024-02-22',
        type: 'video',
        duration: 120,
        attendees: ['Sarah Johnson', 'Hiroshi Tanaka', 'Michael Chen'],
        outcomes: 'Agreed on technical specifications, discussing price'
      },
      {
        id: 'meet-002',
        date: '2024-02-26',
        type: 'phone',
        duration: 45,
        attendees: ['Sarah Johnson', 'Hiroshi Tanaka'],
        outcomes: 'Price reduction from 2.4B to 2.2B, warranty terms agreed'
      }
    ],
    documents: ['technical_specs.pdf', 'price_proposal_v2.xlsx', 'warranty_terms.docx'],
    notes: 'Vendor is flexible on pricing but firm on delivery timeline. Good potential for long-term partnership.',
    items: [
      {
        id: 'item-001',
        description: 'CNC Machining Center Model X200',
        specification: '5-axis, 15000 RPM, 500mm x 400mm working area',
        quantity: 2,
        unit: 'units',
        initialPrice: 1200000000,
        negotiatedPrice: 1050000000,
        savings: 150000000,
        savingsPercent: 12.5
      }
    ]
  },
  {
    id: 'neg-002',
    negotiationId: 'NEG-2024-002',
    title: 'Steel Material Supply Contract',
    description: 'Annual contract negotiation for steel raw materials',
    vendor: {
      id: 'vendor-002',
      name: 'CV Advanced Steel Supply',
      contactPerson: 'Robert Kim',
      email: 'robert.kim@steel-supply.co.id',
      phone: '+62 21 7778888',
      rating: 4.2
    },
    rfqId: 'RFQ-2024-008',
    status: 'pending_approval',
    priority: 'high',
    startDate: '2024-02-15',
    targetDate: '2024-03-01',
    lastActivity: '2024-02-27',
    negotiator: 'David Wilson',
    totalInitialValue: 1800000000,
    totalNegotiatedValue: 1650000000,
    totalSavings: 150000000,
    savingsPercent: 8.3,
    terms: {
      paymentTerms: '45 days NET payment terms',
      deliveryTerms: 'Weekly delivery, 500 ton capacity',
      warrantyTerms: 'Material quality guarantee',
      penaltyClause: 'Quality non-compliance penalty 5%'
    },
    meetings: [
      {
        id: 'meet-003',
        date: '2024-02-18',
        type: 'in_person',
        duration: 180,
        attendees: ['David Wilson', 'Robert Kim', 'Jennifer Liu', 'Production Team'],
        outcomes: 'Annual volume commitment secured 8% discount'
      }
    ],
    documents: ['annual_contract_draft.pdf', 'quality_specifications.pdf'],
    notes: 'Excellent long-term supplier. Volume commitment allows significant savings.',
    items: [
      {
        id: 'item-002',
        description: 'Carbon Steel Grade A36',
        specification: '10mm thickness, certified quality',
        quantity: 1200,
        unit: 'tons',
        initialPrice: 15000000,
        negotiatedPrice: 13750000,
        savings: 1250000,
        savingsPercent: 8.3
      }
    ]
  },
  {
    id: 'neg-003',
    negotiationId: 'NEG-2024-003',
    title: 'IT Infrastructure Services',
    description: 'Negotiation for cloud infrastructure and managed services',
    vendor: {
      id: 'vendor-003',
      name: 'PT Digital Solutions Indonesia',
      contactPerson: 'Lisa Chen',
      email: 'lisa.chen@digital-solutions.co.id',
      phone: '+62 21 9990000',
      rating: 4.8
    },
    rfqId: 'RFQ-2024-012',
    status: 'completed',
    priority: 'medium',
    startDate: '2024-02-08',
    targetDate: '2024-02-25',
    lastActivity: '2024-02-24',
    negotiator: 'Carlos Rivera',
    totalInitialValue: 960000000,
    totalNegotiatedValue: 840000000,
    totalSavings: 120000000,
    savingsPercent: 12.5,
    terms: {
      paymentTerms: 'Monthly billing, NET 30 days',
      deliveryTerms: 'Cloud service activation within 48 hours',
      warrantyTerms: '99.9% uptime SLA guarantee',
      penaltyClause: 'SLA breach penalty credits'
    },
    meetings: [
      {
        id: 'meet-004',
        date: '2024-02-12',
        type: 'video',
        duration: 90,
        attendees: ['Carlos Rivera', 'Lisa Chen', 'IT Team'],
        outcomes: 'Service levels defined, pricing structure agreed'
      }
    ],
    documents: ['service_agreement.pdf', 'sla_terms.pdf', 'pricing_schedule.xlsx'],
    notes: 'Successfully negotiated multi-year contract with significant cost savings and improved SLA terms.',
    items: [
      {
        id: 'item-003',
        description: 'Cloud Infrastructure Services',
        specification: '24/7 managed services, scalable resources',
        quantity: 12,
        unit: 'months',
        initialPrice: 80000000,
        negotiatedPrice: 70000000,
        savings: 10000000,
        savingsPercent: 12.5
      }
    ]
  }
];

// Sample Purchase Order Data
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
      phone: '+62 21 5551234'
    },
    negotiationId: 'NEG-2024-001',
    status: 'in_production',
    priority: 'high',
    poDate: '2024-03-06',
    deliveryDate: '2024-05-01',
    estimatedDelivery: '2024-04-28',
    totalValue: 2100000000,
    currency: 'IDR',
    paymentTerms: '30% advance, 70% on delivery',
    deliveryTerms: 'FOB Jakarta',
    approvedBy: 'Jennifer Walsh',
    approvalDate: '2024-03-06',
    createdBy: 'Sarah Johnson',
    lastModified: '2024-03-06',
    deliveryProgress: 65,
    invoiceStatus: 'partial',
    paymentStatus: 'partial',
    items: [
      {
        id: 'item-001',
        description: 'CNC Machining Center Model X200',
        specification: '5-axis, 15000 RPM, 500mm x 400mm working area',
        quantity: 2,
        unit: 'units',
        initialPrice: 1200000000,
        negotiatedPrice: 1050000000,
        finalPrice: 1050000000,
        savings: 150000000,
        savingsPercent: 12.5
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
      phone: '+62 21 7778888'
    },
    negotiationId: 'NEG-2024-002',
    status: 'partially_delivered',
    priority: 'high',
    poDate: '2024-03-02',
    deliveryDate: '2024-03-30',
    estimatedDelivery: '2024-03-28',
    totalValue: 1650000000,
    currency: 'IDR',
    paymentTerms: '45 days NET',
    deliveryTerms: 'Weekly delivery batches',
    approvedBy: 'Michael Chen',
    approvalDate: '2024-03-02',
    createdBy: 'David Wilson',
    lastModified: '2024-03-15',
    deliveryProgress: 80,
    invoiceStatus: 'partial',
    paymentStatus: 'pending',
    items: [
      {
        id: 'item-002',
        description: 'Carbon Steel Grade A36',
        specification: '10mm thickness, certified quality',
        quantity: 1200,
        unit: 'tons',
        initialPrice: 15000000,
        negotiatedPrice: 13750000,
        finalPrice: 13750000,
        savings: 1250000,
        savingsPercent: 8.3
      }
    ]
  },
  {
    id: 'po-003',
    poNumber: 'PO-2024-003',
    title: 'Cloud Infrastructure Services',
    description: '12-month cloud infrastructure and managed services',
    vendor: {
      id: 'vendor-003',
      name: 'PT Digital Solutions Indonesia',
      contactPerson: 'Lisa Chen',
      email: 'lisa.chen@digital-solutions.co.id',
      phone: '+62 21 9990000'
    },
    negotiationId: 'NEG-2024-003',
    status: 'completed',
    priority: 'medium',
    poDate: '2024-02-26',
    deliveryDate: '2024-02-28',
    estimatedDelivery: '2024-02-28',
    totalValue: 840000000,
    currency: 'IDR',
    paymentTerms: 'Monthly billing, NET 30',
    deliveryTerms: 'Service activation',
    approvedBy: 'Sarah Johnson',
    approvalDate: '2024-02-26',
    createdBy: 'Carlos Rivera',
    lastModified: '2024-02-28',
    deliveryProgress: 100,
    invoiceStatus: 'completed',
    paymentStatus: 'completed',
    items: [
      {
        id: 'item-003',
        description: 'Cloud Infrastructure Services',
        specification: '24/7 managed services, scalable resources',
        quantity: 12,
        unit: 'months',
        initialPrice: 80000000,
        negotiatedPrice: 70000000,
        finalPrice: 70000000,
        savings: 10000000,
        savingsPercent: 12.5
      }
    ]
  }
];

// Analytics Data
const negotiationPerformanceData = [
  { month: 'Jan', negotiations: 12, completed: 10, savings: 450000000, avgTime: 18 },
  { month: 'Feb', negotiations: 15, completed: 12, savings: 580000000, avgTime: 16 },
  { month: 'Mar', negotiations: 18, completed: 14, savings: 720000000, avgTime: 15 },
  { month: 'Apr', negotiations: 16, completed: 15, savings: 680000000, avgTime: 14 },
  { month: 'May', negotiations: 20, completed: 17, savings: 850000000, avgTime: 13 },
  { month: 'Jun', negotiations: 22, completed: 19, savings: 920000000, avgTime: 12 }
];

const savingsByCategory = [
  { category: 'Manufacturing Equipment', savings: 2100000000, percentage: 35 },
  { category: 'Raw Materials', savings: 1800000000, percentage: 30 },
  { category: 'IT Services', savings: 1200000000, percentage: 20 },
  { category: 'Maintenance Services', savings: 900000000, percentage: 15 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export function NegotiationPODashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedNegotiation, setSelectedNegotiation] = useState<string>('');
  const [selectedPO, setSelectedPO] = useState<string>('');
  const [showKPIDetails, setShowKPIDetails] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // New Negotiation Form State
  const [showNewNegotiationForm, setShowNewNegotiationForm] = useState(false);
  const [isCreatingNegotiation, setIsCreatingNegotiation] = useState(false);
  const [newNegotiation, setNewNegotiation] = useState<NewNegotiationFormData>({
    title: '',
    description: '',
    rfqId: '',
    vendorId: '',
    priority: 'medium',
    targetDate: '',
    negotiator: '',
    department: '',
    category: '',
    objectives: '',
    negotiationStrategy: '',
    maxBudget: '',
    minSavingsTarget: '',
    paymentTermsTarget: '',
    deliveryTermsTarget: '',
    warrantyRequirements: '',
    penaltyRequirements: '',
    specialRequirements: '',
    riskAssessment: '',
    approvalRequired: true,
    autoCreatePO: false
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string, type: 'negotiation' | 'po' = 'negotiation') => {
    if (type === 'negotiation') {
      const config = {
        initiated: { label: 'Initiated', className: 'bg-blue-100 text-blue-800', icon: PlayCircle },
        in_progress: { label: 'In Progress', className: 'bg-yellow-100 text-yellow-800', icon: Timer },
        pending_approval: { label: 'Pending Approval', className: 'bg-orange-100 text-orange-800', icon: Clock },
        approved: { label: 'Approved', className: 'bg-green-100 text-green-800', icon: CheckCircle },
        rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800', icon: XCircle },
        completed: { label: 'Completed', className: 'bg-emerald-100 text-emerald-800', icon: Award }
      };
      const { label, className, icon: Icon } = config[status as keyof typeof config] || config.initiated;
      return (
        <Badge className={className}>
          <Icon className="h-3 w-3 mr-1" />
          {label}
        </Badge>
      );
    } else {
      const config = {
        draft: { label: 'Draft', className: 'bg-gray-100 text-gray-800', icon: FileText },
        sent: { label: 'Sent', className: 'bg-blue-100 text-blue-800', icon: Send },
        acknowledged: { label: 'Acknowledged', className: 'bg-yellow-100 text-yellow-800', icon: Eye },
        in_production: { label: 'In Production', className: 'bg-orange-100 text-orange-800', icon: Package },
        partially_delivered: { label: 'Partially Delivered', className: 'bg-purple-100 text-purple-800', icon: Truck },
        completed: { label: 'Completed', className: 'bg-green-100 text-green-800', icon: CheckCircle },
        cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-800', icon: XCircle }
      };
      const { label, className, icon: Icon } = config[status as keyof typeof config] || config.draft;
      return (
        <Badge className={className}>
          <Icon className="h-3 w-3 mr-1" />
          {label}
        </Badge>
      );
    }
  };

  const getPriorityBadge = (priority: string) => {
    const config = {
      low: { label: 'Low', className: 'bg-blue-100 text-blue-800' },
      medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-800' },
      high: { label: 'High', className: 'bg-orange-100 text-orange-800' },
      critical: { label: 'Critical', className: 'bg-red-100 text-red-800' }
    };
    
    const { label, className } = config[priority as keyof typeof config] || config.medium;
    return <Badge className={className}>{label}</Badge>;
  };

  const openKPIDetails = (type: string) => {
    setShowKPIDetails(type);
  };

  // New Negotiation handlers
  const handleCreateNewNegotiation = () => {
    setShowNewNegotiationForm(true);
  };

  const handleInputChange = (field: keyof NewNegotiationFormData, value: any) => {
    setNewNegotiation(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmitNegotiation = async () => {
    setIsCreatingNegotiation(true);
    
    toast.loading('Creating new negotiation...', {
      id: 'create-negotiation-loading'
    });

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const negotiationId = `NEG-2025-${String(sampleNegotiations.length + 1).padStart(3, '0')}`;
      const selectedVendor = availableVendors.find(v => v.id === newNegotiation.vendorId);
      const selectedRFQ = availableRFQs.find(r => r.id === newNegotiation.rfqId);
      
      toast.success('✅ Negotiation created successfully!', {
        id: 'create-negotiation-loading',
        duration: 4000,
        description: `${negotiationId}: ${newNegotiation.title} with ${selectedVendor?.name} has been initiated and assigned to ${newNegotiation.negotiator}.`,
        action: {
          label: 'View Negotiation',
          onClick: () => setActiveTab('active-negotiations')
        }
      });

      // Reset form
      setNewNegotiation({
        title: '',
        description: '',
        rfqId: '',
        vendorId: '',
        priority: 'medium',
        targetDate: '',
        negotiator: '',
        department: '',
        category: '',
        objectives: '',
        negotiationStrategy: '',
        maxBudget: '',
        minSavingsTarget: '',
        paymentTermsTarget: '',
        deliveryTermsTarget: '',
        warrantyRequirements: '',
        penaltyRequirements: '',
        specialRequirements: '',
        riskAssessment: '',
        approvalRequired: true,
        autoCreatePO: false
      });
      
      setShowNewNegotiationForm(false);
      
    } catch (error) {
      toast.error('Failed to create negotiation. Please try again.', {
        id: 'create-negotiation-loading',
        duration: 4000
      });
    } finally {
      setIsCreatingNegotiation(false);
    }
  };

  const getSelectedVendor = () => {
    return availableVendors.find(v => v.id === newNegotiation.vendorId);
  };

  const getSelectedRFQ = () => {
    return availableRFQs.find(r => r.id === newNegotiation.rfqId);
  };

  // Calculate KPI data
  const activeNegotiations = sampleNegotiations.filter(n => n.status === 'in_progress').length;
  const pendingPOs = samplePurchaseOrders.filter(po => po.status === 'sent' || po.status === 'acknowledged').length;
  const totalSavings = sampleNegotiations.reduce((sum, n) => sum + n.totalSavings, 0);
  const completedThisMonth = samplePurchaseOrders.filter(po => po.status === 'completed' && 
    new Date(po.poDate).getMonth() === new Date().getMonth()
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Negotiation & Purchase Order Issuance</h2>
          <p className="text-muted-foreground">Finalize vendor negotiations and issue purchase orders with comprehensive approval workflows</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Reports
          </Button>
          <Button onClick={handleCreateNewNegotiation}>
            <Plus className="h-4 w-4 mr-2" />
            New Negotiation
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('active_negotiations')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Handshake className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{activeNegotiations}</div>
                <div className="text-sm text-muted-foreground">Active Negotiations</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('pending_pos')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileCheck className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">{pendingPOs}</div>
                <div className="text-sm text-muted-foreground">Pending POs</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('total_savings')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{formatCurrency(totalSavings).replace('Rp', '').trim().slice(0, -3)}M</div>
                <div className="text-sm text-muted-foreground">Total Savings</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('completed_month')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Award className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium">{completedThisMonth}</div>
                <div className="text-sm text-muted-foreground">Completed this Month</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="active-negotiations">Active Negotiations</TabsTrigger>
          <TabsTrigger value="purchase-orders">Purchase Orders</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Negotiations</CardTitle>
                <CardDescription>Latest negotiation activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sampleNegotiations.slice(0, 3).map((negotiation) => (
                    <div key={negotiation.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{negotiation.title}</div>
                        <div className="text-sm text-muted-foreground">{negotiation.vendor.name}</div>
                        <div className="flex items-center gap-2 mt-1">
                          {getStatusBadge(negotiation.status)}
                          <span className="text-xs text-green-600">
                            {negotiation.savingsPercent}% savings
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{formatCurrency(negotiation.totalNegotiatedValue)}</div>
                        <div className="text-xs text-muted-foreground">
                          Due: {new Date(negotiation.targetDate).toLocaleDateString('id-ID')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Purchase Orders</CardTitle>
                <CardDescription>Latest PO activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {samplePurchaseOrders.slice(0, 3).map((po) => (
                    <div key={po.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="font-medium">{po.title}</div>
                        <div className="text-sm text-muted-foreground">{po.vendor.name}</div>
                        <div className="flex items-center gap-2 mt-1">
                          {getStatusBadge(po.status, 'po')}
                          <span className="text-xs text-blue-600">
                            {po.deliveryProgress}% delivered
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{formatCurrency(po.totalValue)}</div>
                        <div className="text-xs text-muted-foreground">
                          ETA: {new Date(po.estimatedDelivery).toLocaleDateString('id-ID')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Charts */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Negotiation Performance Trends</CardTitle>
                <CardDescription>Monthly negotiation completion and savings</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={negotiationPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Line yAxisId="left" type="monotone" dataKey="completed" stroke="#8884d8" strokeWidth={2} name="Completed" />
                    <Line yAxisId="right" type="monotone" dataKey="savings" stroke="#82ca9d" strokeWidth={2} name="Savings (IDR)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Savings by Category</CardTitle>
                <CardDescription>Cost savings distribution across categories</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={savingsByCategory}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({category, percentage}) => `${category}: ${percentage}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="savings"
                    >
                      {savingsByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="active-negotiations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Negotiations</CardTitle>
              <CardDescription>Ongoing vendor negotiations and their status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6">
                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search negotiations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="initiated">Initiated</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="pending_approval">Pending Approval</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Negotiation ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Negotiator</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Savings</TableHead>
                    <TableHead>Target Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleNegotiations.map((negotiation) => (
                    <TableRow key={negotiation.id}>
                      <TableCell className="font-mono">{negotiation.negotiationId}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{negotiation.title}</div>
                          <div className="text-sm text-muted-foreground">{negotiation.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4" />
                          <div>
                            <div className="font-medium">{negotiation.vendor.name}</div>
                            <div className="text-sm text-muted-foreground">{negotiation.vendor.contactPerson}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          {negotiation.negotiator}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(negotiation.status)}</TableCell>
                      <TableCell>{getPriorityBadge(negotiation.priority)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium text-green-600">{formatCurrency(negotiation.totalSavings)}</div>
                          <div className="text-muted-foreground">{negotiation.savingsPercent}%</div>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(negotiation.targetDate).toLocaleDateString('id-ID')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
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

        <TabsContent value="purchase-orders" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Purchase Orders</CardTitle>
              <CardDescription>Purchase orders issued from completed negotiations</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PO Number</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Delivery Progress</TableHead>
                    <TableHead>Est. Delivery</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {samplePurchaseOrders.map((po) => (
                    <TableRow key={po.id}>
                      <TableCell className="font-mono">{po.poNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{po.title}</div>
                          <div className="text-sm text-muted-foreground">{po.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4" />
                          <div>
                            <div className="font-medium">{po.vendor.name}</div>
                            <div className="text-sm text-muted-foreground">{po.vendor.contactPerson}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(po.status, 'po')}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(po.totalValue)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={po.deliveryProgress} className="w-16" />
                          <span className="text-sm">{po.deliveryProgress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(po.estimatedDelivery).toLocaleDateString('id-ID')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Truck className="h-3 w-3" />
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

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key negotiation performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-blue-600">85%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-green-600">12.3%</div>
                    <div className="text-sm text-muted-foreground">Avg Savings</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-orange-600">14</div>
                    <div className="text-sm text-muted-foreground">Avg Days</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-purple-600">4.2</div>
                    <div className="text-sm text-muted-foreground">Vendor Rating</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Trend Analysis</CardTitle>
                <CardDescription>Negotiation efficiency over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={negotiationPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="avgTime" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* New Negotiation Form Modal */}
      <Dialog open={showNewNegotiationForm} onOpenChange={setShowNewNegotiationForm}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Handshake className="h-5 w-5" />
              Create New Negotiation
            </DialogTitle>
            <DialogDescription>
              Initiate a comprehensive vendor negotiation with strategic planning, objectives, and approval workflows
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Negotiation Title *</label>
                <Input
                  placeholder="Enter negotiation title"
                  value={newNegotiation.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Priority *</label>
                <Select value={newNegotiation.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="critical">Critical Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Description</label>
              <Textarea
                placeholder="Detailed description of the negotiation scope and purpose"
                value={newNegotiation.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
              />
            </div>

            {/* RFQ and Vendor Selection */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Source RFQ *</label>
                <Select value={newNegotiation.rfqId} onValueChange={(value) => handleInputChange('rfqId', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select source RFQ" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableRFQs.map((rfq) => (
                      <SelectItem key={rfq.id} value={rfq.id}>
                        <div className="flex flex-col">
                          <span>{rfq.title}</span>
                          <span className="text-xs text-muted-foreground">
                            {formatCurrency(rfq.estimatedValue)} • Due: {new Date(rfq.deadline).toLocaleDateString('id-ID')}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {getSelectedRFQ() && (
                  <div className="mt-2 p-2 bg-blue-50 rounded text-xs">
                    <strong>RFQ Details:</strong> {getSelectedRFQ()?.description}
                    <br />
                    <strong>Estimated Value:</strong> {formatCurrency(getSelectedRFQ()?.estimatedValue || 0)}
                  </div>
                )}
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Vendor *</label>
                <Select value={newNegotiation.vendorId} onValueChange={(value) => handleInputChange('vendorId', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vendor to negotiate with" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableVendors.map((vendor) => (
                      <SelectItem key={vendor.id} value={vendor.id}>
                        <div className="flex flex-col">
                          <span>{vendor.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {vendor.contactPerson} • Rating: {vendor.rating}/5 • {vendor.category}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {getSelectedVendor() && (
                  <div className="mt-2 p-2 bg-green-50 rounded text-xs">
                    <strong>Contact:</strong> {getSelectedVendor()?.contactPerson} ({getSelectedVendor()?.email})
                    <br />
                    <strong>Location:</strong> {getSelectedVendor()?.location} • <strong>Rating:</strong> {getSelectedVendor()?.rating}/5
                  </div>
                )}
              </div>
            </div>

            {/* Assignment and Timeline */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Negotiator *</label>
                <Select value={newNegotiation.negotiator} onValueChange={(value) => handleInputChange('negotiator', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Assign negotiator" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sarah Johnson">Sarah Johnson - Senior Procurement</SelectItem>
                    <SelectItem value="David Wilson">David Wilson - Category Manager</SelectItem>
                    <SelectItem value="Carlos Rivera">Carlos Rivera - IT Procurement</SelectItem>
                    <SelectItem value="Jennifer Liu">Jennifer Liu - Strategic Sourcing</SelectItem>
                    <SelectItem value="Michael Chen">Michael Chen - Operations</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Department *</label>
                <Select value={newNegotiation.department} onValueChange={(value) => handleInputChange('department', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Procurement">Procurement</SelectItem>
                    <SelectItem value="Production">Production</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Target Completion Date *</label>
                <Input
                  type="date"
                  value={newNegotiation.targetDate}
                  onChange={(e) => handleInputChange('targetDate', e.target.value)}
                />
              </div>
            </div>

            {/* Strategic Objectives */}
            <div className="space-y-4">
              <h4 className="font-medium text-lg">Strategic Objectives & Targets</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select value={newNegotiation.category} onValueChange={(value) => handleInputChange('category', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Manufacturing Equipment">Manufacturing Equipment</SelectItem>
                      <SelectItem value="Raw Materials">Raw Materials</SelectItem>
                      <SelectItem value="IT Services">IT Services</SelectItem>
                      <SelectItem value="Construction">Construction</SelectItem>
                      <SelectItem value="Safety Equipment">Safety Equipment</SelectItem>
                      <SelectItem value="Professional Services">Professional Services</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Maximum Budget (IDR)</label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={newNegotiation.maxBudget}
                    onChange={(e) => handleInputChange('maxBudget', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Primary Objectives</label>
                <Textarea
                  placeholder="Define the primary goals and objectives for this negotiation (cost reduction, improved terms, quality enhancement, etc.)"
                  value={newNegotiation.objectives}
                  onChange={(e) => handleInputChange('objectives', e.target.value)}
                  rows={3}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Negotiation Strategy</label>
                <Textarea
                  placeholder="Outline the negotiation approach, key leverage points, fallback positions, and tactics to be employed"
                  value={newNegotiation.negotiationStrategy}
                  onChange={(e) => handleInputChange('negotiationStrategy', e.target.value)}
                  rows={3}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Minimum Savings Target (%)</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={newNegotiation.minSavingsTarget}
                  onChange={(e) => handleInputChange('minSavingsTarget', e.target.value)}
                />
              </div>
            </div>

            {/* Terms and Conditions Targets */}
            <div className="space-y-4">
              <h4 className="font-medium text-lg">Terms & Conditions Targets</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Payment Terms Target</label>
                  <Input
                    placeholder="e.g., NET 45 days, 30% advance 70% delivery"
                    value={newNegotiation.paymentTermsTarget}
                    onChange={(e) => handleInputChange('paymentTermsTarget', e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Delivery Terms Target</label>
                  <Input
                    placeholder="e.g., FOB Jakarta, 8 weeks delivery"
                    value={newNegotiation.deliveryTermsTarget}
                    onChange={(e) => handleInputChange('deliveryTermsTarget', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Warranty Requirements</label>
                <Textarea
                  placeholder="Specify warranty terms, duration, coverage, and service level requirements"
                  value={newNegotiation.warrantyRequirements}
                  onChange={(e) => handleInputChange('warrantyRequirements', e.target.value)}
                  rows={2}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Penalty Requirements</label>
                <Textarea
                  placeholder="Define penalty clauses for delays, quality issues, or non-compliance"
                  value={newNegotiation.penaltyRequirements}
                  onChange={(e) => handleInputChange('penaltyRequirements', e.target.value)}
                  rows={2}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Special Requirements</label>
                <Textarea
                  placeholder="Any special terms, conditions, or requirements specific to this negotiation"
                  value={newNegotiation.specialRequirements}
                  onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
                  rows={2}
                />
              </div>
            </div>

            {/* Risk Assessment */}
            <div>
              <label className="text-sm font-medium mb-2 block">Risk Assessment</label>
              <Textarea
                placeholder="Identify potential risks, challenges, and mitigation strategies for this negotiation"
                value={newNegotiation.riskAssessment}
                onChange={(e) => handleInputChange('riskAssessment', e.target.value)}
                rows={3}
              />
            </div>

            {/* Workflow Options */}
            <div className="space-y-3">
              <h4 className="font-medium text-lg">Workflow Options</h4>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={newNegotiation.approvalRequired}
                  onCheckedChange={(checked) => handleInputChange('approvalRequired', checked)}
                />
                <label className="text-sm font-medium">Require management approval for negotiated terms</label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={newNegotiation.autoCreatePO}
                  onCheckedChange={(checked) => handleInputChange('autoCreatePO', checked)}
                />
                <label className="text-sm font-medium">Automatically create PO upon successful negotiation completion</label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowNewNegotiationForm(false)}>
                Cancel
              </Button>
              <Button variant="outline">
                Save as Draft
              </Button>
              <Button 
                onClick={handleSubmitNegotiation}
                disabled={isCreatingNegotiation || !newNegotiation.title || !newNegotiation.rfqId || !newNegotiation.vendorId || !newNegotiation.negotiator}
              >
                {isCreatingNegotiation ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Handshake className="h-4 w-4 mr-2" />
                    Start Negotiation
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* KPI Details Modal */}
      <Dialog open={!!showKPIDetails} onOpenChange={() => setShowKPIDetails('')}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              {showKPIDetails === 'active_negotiations' && 'Active Negotiations Details'}
              {showKPIDetails === 'pending_pos' && 'Pending Purchase Orders Details'}
              {showKPIDetails === 'total_savings' && 'Total Savings Details'}
              {showKPIDetails === 'completed_month' && 'This Month Completions Details'}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            {showKPIDetails === 'active_negotiations' && (
              <div className="space-y-3">
                {sampleNegotiations.filter(n => n.status === 'in_progress').map((negotiation) => (
                  <div key={negotiation.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{negotiation.title}</div>
                      <div className="text-sm text-muted-foreground">{negotiation.vendor.name}</div>
                      <div className="text-xs text-muted-foreground">Negotiator: {negotiation.negotiator}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{formatCurrency(negotiation.totalNegotiatedValue)}</div>
                      <div className="text-xs text-green-600">{negotiation.savingsPercent}% savings</div>
                      <div className="text-xs text-muted-foreground">Due: {new Date(negotiation.targetDate).toLocaleDateString('id-ID')}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {showKPIDetails === 'pending_pos' && (
              <div className="space-y-3">
                {samplePurchaseOrders.filter(po => po.status === 'sent' || po.status === 'acknowledged').map((po) => (
                  <div key={po.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{po.title}</div>
                      <div className="text-sm text-muted-foreground">{po.vendor.name}</div>
                      <div className="text-xs text-muted-foreground">PO: {po.poNumber}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{formatCurrency(po.totalValue)}</div>
                      {getStatusBadge(po.status, 'po')}
                      <div className="text-xs text-muted-foreground">ETA: {new Date(po.estimatedDelivery).toLocaleDateString('id-ID')}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {showKPIDetails === 'total_savings' && (
              <div className="space-y-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-medium text-green-600">{formatCurrency(totalSavings)}</div>
                  <div className="text-sm text-muted-foreground">Total Cost Savings from Negotiations</div>
                </div>
                <div className="space-y-2">
                  {sampleNegotiations.map((negotiation) => (
                    <div key={negotiation.id} className="flex items-center justify-between p-2 border rounded">
                      <span className="text-sm">{negotiation.title}</span>
                      <div className="text-right">
                        <div className="text-sm font-medium text-green-600">{formatCurrency(negotiation.totalSavings)}</div>
                        <div className="text-xs text-muted-foreground">{negotiation.savingsPercent}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showKPIDetails === 'completed_month' && (
              <div className="space-y-3">
                {samplePurchaseOrders.filter(po => po.status === 'completed' && 
                  new Date(po.poDate).getMonth() === new Date().getMonth()
                ).map((po) => (
                  <div key={po.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{po.title}</div>
                      <div className="text-sm text-muted-foreground">{po.vendor.name}</div>
                      <div className="text-xs text-muted-foreground">Completed: {new Date(po.lastModified).toLocaleDateString('id-ID')}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{formatCurrency(po.totalValue)}</div>
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Completed
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}