import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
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
  Combine,
  Package,
  Building2,
  Calendar,
  User,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Percent,
  Target,
  Award,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  RefreshCw,
  X,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Calculator,
  Zap,
  CheckSquare,
  MoreHorizontal,
  Flag,
  Layers,
  ArrowRight,
  Truck,
  ShoppingCart,
  Handshake,
  Scale,
  Database,
  Loader2,
  Sparkles,
  Brain,
  Scan
} from 'lucide-react';
import { toast } from 'sonner';
import { PRConsolidationForm } from './PRConsolidationForm';

// Types for PR Consolidation
interface ConsolidationPRItem {
  id: string;
  itemCode: string;
  itemName: string;
  description: string;
  specification: string;
  category: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  vendor: string;
  vendorId: string;
}

interface ConsolidationPR {
  id: string;
  prNumber: string;
  title: string;
  description: string;
  requestedBy: string;
  department: string;
  division: string;
  businessUnit: string;
  region: string;
  costCenter: string;
  requestDate: string;
  requiredDate: string;
  status: 'approved' | 'awaiting_consolidation';
  priority: 'low' | 'medium' | 'high' | 'critical';
  totalValue: number;
  currency: string;
  budgetCode: string;
  paymentTerms: string;
  deliveryLocation: string;
  items: ConsolidationPRItem[];
  preferredVendors: string[];
  consolidationEligible: boolean;
  consolidationScore: number; // 0-100 compatibility score
  lastConsolidationCheck: string;
  createdBy: string;
  approvedBy: string;
  approvedDate: string;
}

interface ConsolidationGroup {
  id: string;
  groupName: string;
  itemCode: string;
  itemName: string;
  category: string;
  consolidatedQuantity: number;
  unit: string;
  estimatedUnitPrice: number;
  currentUnitPrice: number;
  estimatedSavings: number;
  savingsPercentage: number;
  prs: ConsolidationPR[];
  recommendedVendor: string;
  vendorOptions: string[];
  estimatedDeliveryDate: string;
  consolidationStatus: 'pending' | 'in_review' | 'approved' | 'consolidated' | 'rejected';
  riskLevel: 'low' | 'medium' | 'high';
  compatibilityScore: number;
  businessJustification: string;
}

interface ConsolidatedPO {
  id: string;
  poNumber: string;
  consolidationGroupId: string;
  originalPRs: string[];
  vendor: string;
  totalValue: number;
  status: 'created' | 'sent' | 'confirmed' | 'delivered';
  createdDate: string;
  expectedDelivery: string;
  consolidationSavings: number;
  departmentBreakdown: {
    department: string;
    quantity: number;
    value: number;
    costCenter: string;
  }[];
}

// Sample Data for PR Consolidation
const sampleConsolidationPRs: ConsolidationPR[] = [
  // IT Equipment Consolidation Group
  {
    id: 'pr-cons-001',
    prNumber: 'PR-2024-045',
    title: 'Laptop for New Employees - Sales Team',
    description: 'Business laptops for new sales team members',
    requestedBy: 'Amanda Wilson',
    department: 'Sales',
    division: 'Sales',
    businessUnit: 'Commercial',
    region: 'Jakarta',
    costCenter: 'CC-SALES-2024',
    requestDate: '2024-03-15',
    requiredDate: '2024-04-01',
    status: 'approved',
    priority: 'medium',
    totalValue: 110000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-SALES-2024',
    paymentTerms: '30 days',
    deliveryLocation: 'Jakarta Head Office',
    items: [
      {
        id: 'item-001',
        itemCode: 'LAP-BUS-001',
        itemName: 'Business Laptop Standard',
        description: 'Standard business laptop for office work',
        specification: 'Intel Core i5, 8GB RAM, 256GB SSD, 14-inch display',
        category: 'IT Equipment',
        unit: 'Units',
        quantity: 5,
        unitPrice: 22000000,
        totalPrice: 110000000,
        vendor: 'PT Tech Solutions Indonesia',
        vendorId: 'vendor-tech-001'
      }
    ],
    preferredVendors: ['PT Tech Solutions Indonesia', 'CV Digital World'],
    consolidationEligible: true,
    consolidationScore: 95,
    lastConsolidationCheck: '2024-03-15',
    createdBy: 'Amanda Wilson',
    approvedBy: 'Sales Manager',
    approvedDate: '2024-03-15'
  },

  {
    id: 'pr-cons-002',
    prNumber: 'PR-2024-048',
    title: 'IT Equipment for R&D Department',
    description: 'Laptops for R&D team expansion',
    requestedBy: 'Dr. Kevin Park',
    department: 'Research & Development',
    division: 'R&D',
    businessUnit: 'Innovation',
    region: 'Jakarta',
    costCenter: 'CC-RND-2024',
    requestDate: '2024-03-16',
    requiredDate: '2024-04-05',
    status: 'approved',
    priority: 'high',
    totalValue: 154000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-RND-2024',
    paymentTerms: '30 days',
    deliveryLocation: 'Jakarta R&D Center',
    items: [
      {
        id: 'item-002',
        itemCode: 'LAP-BUS-001',
        itemName: 'Business Laptop Standard',
        description: 'Standard business laptop for office work',
        specification: 'Intel Core i5, 8GB RAM, 256GB SSD, 14-inch display',
        category: 'IT Equipment',
        unit: 'Units',
        quantity: 7,
        unitPrice: 22000000,
        totalPrice: 154000000,
        vendor: 'PT Tech Solutions Indonesia',
        vendorId: 'vendor-tech-001'
      }
    ],
    preferredVendors: ['PT Tech Solutions Indonesia', 'CV Digital World'],
    consolidationEligible: true,
    consolidationScore: 95,
    lastConsolidationCheck: '2024-03-16',
    createdBy: 'Dr. Kevin Park',
    approvedBy: 'R&D Manager',
    approvedDate: '2024-03-16'
  },

  {
    id: 'pr-cons-003',
    prNumber: 'PR-2024-052',
    title: 'HR Department Laptop Procurement',
    description: 'Laptops for HR team digital transformation',
    requestedBy: 'Sarah Martinez',
    department: 'Human Resources',
    division: 'HRD',
    businessUnit: 'Support',
    region: 'Jakarta',
    costCenter: 'CC-HRD-2024',
    requestDate: '2024-03-17',
    requiredDate: '2024-04-10',
    status: 'approved',
    priority: 'medium',
    totalValue: 66000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-HRD-2024',
    paymentTerms: '30 days',
    deliveryLocation: 'Jakarta Head Office',
    items: [
      {
        id: 'item-003',
        itemCode: 'LAP-BUS-001',
        itemName: 'Business Laptop Standard',
        description: 'Standard business laptop for office work',
        specification: 'Intel Core i5, 8GB RAM, 256GB SSD, 14-inch display',
        category: 'IT Equipment',
        unit: 'Units',
        quantity: 3,
        unitPrice: 22000000,
        totalPrice: 66000000,
        vendor: 'PT Tech Solutions Indonesia',
        vendorId: 'vendor-tech-001'
      }
    ],
    preferredVendors: ['PT Tech Solutions Indonesia', 'CV Digital World'],
    consolidationEligible: true,
    consolidationScore: 95,
    lastConsolidationCheck: '2024-03-17',
    createdBy: 'Sarah Martinez',
    approvedBy: 'HRD Manager',
    approvedDate: '2024-03-17'
  },

  // Office Furniture Consolidation Group
  {
    id: 'pr-cons-004',
    prNumber: 'PR-2024-056',
    title: 'Office Chairs for Operations Team',
    description: 'Ergonomic office chairs for operations department',
    requestedBy: 'Michael Torres',
    department: 'Operations',
    division: 'Operations',
    businessUnit: 'Operations',
    region: 'Jakarta',
    costCenter: 'CC-OPS-2024',
    requestDate: '2024-03-18',
    requiredDate: '2024-04-15',
    status: 'approved',
    priority: 'medium',
    totalValue: 84000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-OPS-2024',
    paymentTerms: '45 days',
    deliveryLocation: 'Jakarta Operations Center',
    items: [
      {
        id: 'item-004',
        itemCode: 'CHR-ERG-001',
        itemName: 'Ergonomic Office Chair',
        description: 'High-back ergonomic office chair with lumbar support',
        specification: 'Mesh back, adjustable height, armrests, 5-year warranty',
        category: 'Office Furniture',
        unit: 'Units',
        quantity: 12,
        unitPrice: 7000000,
        totalPrice: 84000000,
        vendor: 'PT Furniture Nusantara',
        vendorId: 'vendor-furn-001'
      }
    ],
    preferredVendors: ['PT Furniture Nusantara', 'CV Office Plus'],
    consolidationEligible: true,
    consolidationScore: 88,
    lastConsolidationCheck: '2024-03-18',
    createdBy: 'Michael Torres',
    approvedBy: 'Operations Manager',
    approvedDate: '2024-03-18'
  },

  {
    id: 'pr-cons-005',
    prNumber: 'PR-2024-059',
    title: 'Finance Department Office Chairs',
    description: 'Ergonomic chairs for finance team workspace upgrade',
    requestedBy: 'Robert Johnson',
    department: 'Finance',
    division: 'Finance',
    businessUnit: 'Support',
    region: 'Jakarta',
    costCenter: 'CC-FIN-2024',
    requestDate: '2024-03-19',
    requiredDate: '2024-04-20',
    status: 'approved',
    priority: 'low',
    totalValue: 42000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-FIN-2024',
    paymentTerms: '45 days',
    deliveryLocation: 'Jakarta Head Office',
    items: [
      {
        id: 'item-005',
        itemCode: 'CHR-ERG-001',
        itemName: 'Ergonomic Office Chair',
        description: 'High-back ergonomic office chair with lumbar support',
        specification: 'Mesh back, adjustable height, armrests, 5-year warranty',
        category: 'Office Furniture',
        unit: 'Units',
        quantity: 6,
        unitPrice: 7000000,
        totalPrice: 42000000,
        vendor: 'PT Furniture Nusantara',
        vendorId: 'vendor-furn-001'
      }
    ],
    preferredVendors: ['PT Furniture Nusantara', 'CV Office Plus'],
    consolidationEligible: true,
    consolidationScore: 88,
    lastConsolidationCheck: '2024-03-19',
    createdBy: 'Robert Johnson',
    approvedBy: 'Finance Manager',
    approvedDate: '2024-03-19'
  },

  // Industrial Equipment - Different vendor, cannot consolidate
  {
    id: 'pr-cons-006',
    prNumber: 'PR-2024-061',
    title: 'Production Line Safety Equipment',
    description: 'Safety equipment for production line compliance',
    requestedBy: 'Lisa Wong',
    department: 'Production',
    division: 'Operations',
    businessUnit: 'Manufacturing',
    region: 'Karawang',
    costCenter: 'CC-PROD-2024',
    requestDate: '2024-03-20',
    requiredDate: '2024-05-01',
    status: 'approved',
    priority: 'high',
    totalValue: 450000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-PROD-2024',
    paymentTerms: '60 days',
    deliveryLocation: 'Karawang Manufacturing Plant',
    items: [
      {
        id: 'item-006',
        itemCode: 'SAF-EQP-001',
        itemName: 'Industrial Safety Equipment',
        description: 'Comprehensive safety equipment package',
        specification: 'HSE compliant, includes helmets, vests, gloves, boots',
        category: 'Safety Equipment',
        unit: 'Set',
        quantity: 50,
        unitPrice: 9000000,
        totalPrice: 450000000,
        vendor: 'PT Safety Industries',
        vendorId: 'vendor-safe-001'
      }
    ],
    preferredVendors: ['PT Safety Industries'],
    consolidationEligible: false,
    consolidationScore: 45,
    lastConsolidationCheck: '2024-03-20',
    createdBy: 'Lisa Wong',
    approvedBy: 'Production Manager',
    approvedDate: '2024-03-20'
  }
];

// Sample Consolidation Groups
const initialConsolidationGroups: ConsolidationGroup[] = [
  {
    id: 'group-001',
    groupName: 'Business Laptop Consolidation - Q1 2024',
    itemCode: 'LAP-BUS-001',
    itemName: 'Business Laptop Standard',
    category: 'IT Equipment',
    consolidatedQuantity: 15,
    unit: 'Units',
    estimatedUnitPrice: 20000000,
    currentUnitPrice: 22000000,
    estimatedSavings: 30000000,
    savingsPercentage: 9.1,
    prs: sampleConsolidationPRs.slice(0, 3),
    recommendedVendor: 'PT Tech Solutions Indonesia',
    vendorOptions: ['PT Tech Solutions Indonesia', 'CV Digital World', 'PT Computer Central'],
    estimatedDeliveryDate: '2024-04-05',
    consolidationStatus: 'pending',
    riskLevel: 'low',
    compatibilityScore: 95,
    businessJustification: 'High consolidation potential with 9.1% cost savings through bulk pricing. All departments have similar specifications and timeline requirements.'
  },
  {
    id: 'group-002',
    groupName: 'Ergonomic Office Chair Consolidation - Q1 2024',
    itemCode: 'CHR-ERG-001',
    itemName: 'Ergonomic Office Chair',
    category: 'Office Furniture',
    consolidatedQuantity: 18,
    unit: 'Units',
    estimatedUnitPrice: 6300000,
    currentUnitPrice: 7000000,
    estimatedSavings: 12600000,
    savingsPercentage: 10.0,
    prs: sampleConsolidationPRs.slice(3, 5),
    recommendedVendor: 'PT Furniture Nusantara',
    vendorOptions: ['PT Furniture Nusantara', 'CV Office Plus', 'PT Ergonomic Solutions'],
    estimatedDeliveryDate: '2024-04-15',
    consolidationStatus: 'in_review',
    riskLevel: 'low',
    compatibilityScore: 88,
    businessJustification: 'Excellent consolidation opportunity with 10% cost savings. Same delivery location and compatible timelines.'
  }
];

// Additional groups that can be discovered through auto-detection
const additionalConsolidationGroups: ConsolidationGroup[] = [
  {
    id: 'group-003',
    groupName: 'Office Supplies Bulk Purchase - Q2 2024',
    itemCode: 'SUP-OFF-001',
    itemName: 'Office Stationery Package',
    category: 'Office Supplies',
    consolidatedQuantity: 500,
    unit: 'Packages',
    estimatedUnitPrice: 125000,
    currentUnitPrice: 150000,
    estimatedSavings: 12500000,
    savingsPercentage: 16.7,
    prs: [],
    recommendedVendor: 'PT Office Supplies Central',
    vendorOptions: ['PT Office Supplies Central', 'CV Stationery Plus', 'PT Paper World'],
    estimatedDeliveryDate: '2024-05-01',
    consolidationStatus: 'pending',
    riskLevel: 'low',
    compatibilityScore: 92,
    businessJustification: 'High volume office supplies consolidation across multiple departments. Significant savings potential through bulk ordering.'
  },
  {
    id: 'group-004',
    groupName: 'IT Accessories Consolidation - Q2 2024',
    itemCode: 'ACC-IT-001',
    itemName: 'USB Accessories Package',
    category: 'IT Equipment',
    consolidatedQuantity: 200,
    unit: 'Sets',
    estimatedUnitPrice: 450000,
    currentUnitPrice: 550000,
    estimatedSavings: 20000000,
    savingsPercentage: 18.2,
    prs: [],
    recommendedVendor: 'PT Tech Accessories',
    vendorOptions: ['PT Tech Accessories', 'CV Digital Parts', 'PT Computer Components'],
    estimatedDeliveryDate: '2024-04-30',
    consolidationStatus: 'pending',
    riskLevel: 'low',
    compatibilityScore: 89,
    businessJustification: 'IT accessories needed across multiple departments. Bulk purchase can achieve significant cost reduction.'
  },
  {
    id: 'group-005',
    groupName: 'Cleaning Supplies Consolidation - Q2 2024',
    itemCode: 'CLN-SUP-001',
    itemName: 'Janitorial Supplies Package',
    category: 'Facility Management',
    consolidatedQuantity: 100,
    unit: 'Packages',
    estimatedUnitPrice: 850000,
    currentUnitPrice: 1000000,
    estimatedSavings: 15000000,
    savingsPercentage: 15.0,
    prs: [],
    recommendedVendor: 'PT Cleaning Solutions',
    vendorOptions: ['PT Cleaning Solutions', 'CV Hygiene Plus', 'PT Facility Care'],
    estimatedDeliveryDate: '2024-05-15',
    consolidationStatus: 'pending',
    riskLevel: 'medium',
    compatibilityScore: 75,
    businessJustification: 'Regular cleaning supplies needed for all office locations. Consolidation ensures consistent quality and pricing.'
  }
];

// Sample Consolidated POs
const sampleConsolidatedPOs: ConsolidatedPO[] = [
  {
    id: 'cpo-001',
    poNumber: 'CPO-2024-001',
    consolidationGroupId: 'group-003',
    originalPRs: ['PR-2024-032', 'PR-2024-034', 'PR-2024-037'],
    vendor: 'PT Office Supplies United',
    totalValue: 125000000,
    status: 'confirmed',
    createdDate: '2024-03-10',
    expectedDelivery: '2024-03-25',
    consolidationSavings: 18500000,
    departmentBreakdown: [
      { department: 'Marketing', quantity: 150, value: 45000000, costCenter: 'CC-MKT-2024' },
      { department: 'Sales', quantity: 200, value: 60000000, costCenter: 'CC-SALES-2024' },
      { department: 'HR', quantity: 100, value: 20000000, costCenter: 'CC-HRD-2024' }
    ]
  }
];

// Analytics Data
const consolidationTrendsData = [
  { month: 'Jan', opportunities: 12, consolidated: 8, savings: 85000000 },
  { month: 'Feb', opportunities: 15, consolidated: 11, savings: 125000000 },
  { month: 'Mar', opportunities: 18, consolidated: 14, savings: 165000000 },
  { month: 'Apr', opportunities: 14, consolidated: 9, savings: 98000000 },
  { month: 'May', opportunities: 20, consolidated: 16, savings: 220000000 },
  { month: 'Jun', opportunities: 22, consolidated: 18, savings: 280000000 }
];

const categoryConsolidationData = [
  { category: 'IT Equipment', opportunities: 45, consolidated: 38, savings: 450000000 },
  { category: 'Office Furniture', opportunities: 28, consolidated: 22, savings: 280000000 },
  { category: 'Office Supplies', opportunities: 52, consolidated: 48, savings: 156000000 },
  { category: 'Safety Equipment', opportunities: 18, consolidated: 12, savings: 89000000 },
  { category: 'Maintenance Tools', opportunities: 15, consolidated: 10, savings: 125000000 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export function PRConsolidationDashboard() {
  const [activeTab, setActiveTab] = useState('opportunities');
  const [selectedPRs, setSelectedPRs] = useState<Set<string>>(new Set());
  const [selectedGroup, setSelectedGroup] = useState<string>('');
  const [showConsolidationDetails, setShowConsolidationDetails] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [dateRangeFilter, setDateRangeFilter] = useState('7_days');
  const [vendorFilter, setVendorFilter] = useState('all');
  
  // Auto-detection states
  const [isAutoDetecting, setIsAutoDetecting] = useState(false);
  const [consolidationGroups, setConsolidationGroups] = useState<ConsolidationGroup[]>(initialConsolidationGroups);
  const [detectionProgress, setDetectionProgress] = useState(0);
  const [detectionStep, setDetectionStep] = useState('');

  // Consolidation form states
  const [showConsolidationForm, setShowConsolidationForm] = useState(false);
  const [selectedConsolidationGroup, setSelectedConsolidationGroup] = useState<ConsolidationGroup | null>(null);
  const [consolidatedPOs, setConsolidatedPOs] = useState<ConsolidatedPO[]>(sampleConsolidatedPOs);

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
      pending: { label: 'Pending Review', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      in_review: { label: 'In Review', className: 'bg-blue-100 text-blue-800', icon: Eye },
      approved: { label: 'Approved', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      consolidated: { label: 'Consolidated', className: 'bg-purple-100 text-purple-800', icon: Combine },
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
      high: { label: 'High Risk', className: 'bg-red-100 text-red-800' }
    };
    
    const { label, className } = config[risk as keyof typeof config] || config.medium;
    return <Badge className={className}>{label}</Badge>;
  };

  const handlePRSelection = (prId: string, checked: boolean) => {
    const newSelected = new Set(selectedPRs);
    if (checked) {
      newSelected.add(prId);
      // Show helpful toast when approaching minimum
      if (newSelected.size === 1) {
        toast.info('Select at least 1 more PR to enable consolidation');
      } else if (newSelected.size === 2) {
        toast.success('Great! You can now consolidate these PRs');
      }
    } else {
      newSelected.delete(prId);
      // Show warning if falling below minimum
      if (newSelected.size === 1) {
        toast.warning('Select at least 1 more PR to enable consolidation');
      }
    }
    setSelectedPRs(newSelected);
  };

  const handleSelectAllPRs = (groupId: string, checked: boolean) => {
    const group = consolidationGroups.find(g => g.id === groupId);
    if (!group) return;

    const newSelected = new Set(selectedPRs);
    group.prs.forEach(pr => {
      if (checked) {
        newSelected.add(pr.id);
      } else {
        newSelected.delete(pr.id);
      }
    });
    setSelectedPRs(newSelected);
  };

  const handleConsolidate = (groupId: string) => {
    const group = consolidationGroups.find(g => g.id === groupId);
    if (!group) return;

    // For groups with PRs, check selection
    if (group.prs.length > 0) {
      const selectedGroupPRs = group.prs.filter(pr => selectedPRs.has(pr.id));
      if (selectedGroupPRs.length < 2) {
        toast.error('Please select at least 2 PRs to consolidate');
        return;
      }
    }

    // Open consolidation form with the selected group
    setSelectedConsolidationGroup(group);
    setShowConsolidationForm(true);
  };

  const handleConsolidationFormSubmit = (formData: any) => {
    if (!selectedConsolidationGroup) return;

    // Generate new PO number
    const poNumber = `CPO-2024-${String(consolidatedPOs.length + 1).padStart(3, '0')}`;
    
    // Create new consolidated PO
    const newConsolidatedPO: ConsolidatedPO = {
      id: `cpo-${Date.now()}`,
      poNumber,
      consolidationGroupId: selectedConsolidationGroup.id,
      originalPRs: formData.selectedPRs || [],
      vendor: formData.selectedVendor === 'vendor-1' ? 'PT Tech Solutions Indonesia' : formData.selectedVendor,
      totalValue: selectedConsolidationGroup.consolidatedQuantity * formData.estimatedUnitPrice,
      status: 'created',
      createdDate: new Date().toISOString().split('T')[0],
      expectedDelivery: formData.expectedDeliveryDate,
      consolidationSavings: selectedConsolidationGroup.estimatedSavings,
      departmentBreakdown: selectedConsolidationGroup.prs.map(pr => ({
        department: pr.department,
        quantity: pr.items[0]?.quantity || 0,
        value: (pr.items[0]?.quantity || 0) * formData.estimatedUnitPrice,
        costCenter: pr.costCenter
      }))
    };

    // Add to consolidated POs
    setConsolidatedPOs(prev => [...prev, newConsolidatedPO]);

    // Update consolidation group status
    setConsolidationGroups(prev => 
      prev.map(g => 
        g.id === selectedConsolidationGroup.id 
          ? { ...g, consolidationStatus: 'consolidated' as const }
          : g
      )
    );

    // Close form and reset selection
    setShowConsolidationForm(false);
    setSelectedConsolidationGroup(null);
    setSelectedPRs(new Set());

    // Show success message
    toast.success(
      `🎉 Consolidation Successful! Purchase Order ${poNumber} has been created with savings of ${formatCurrency(selectedConsolidationGroup.estimatedSavings)}.`,
      {
        duration: 6000,
        action: {
          label: 'View PO',
          onClick: () => setActiveTab('completed')
        }
      }
    );
  };

  const handleConsolidationFormSaveDraft = (formData: any) => {
    toast.info('Consolidation draft saved successfully. You can continue editing later.');
  };

  const handleConsolidationFormClose = () => {
    setShowConsolidationForm(false);
    setSelectedConsolidationGroup(null);
  };

  // Auto-Detection Logic
  const handleAutoDetectOpportunities = async () => {
    setIsAutoDetecting(true);
    setDetectionProgress(0);
    setDetectionStep('Initializing AI detection algorithms...');

    // Simulate detection steps with realistic progress
    const detectionSteps = [
      { step: 'Scanning approved purchase requests...', duration: 800, progress: 20 },
      { step: 'Analyzing item codes and specifications...', duration: 1200, progress: 40 },
      { step: 'Checking vendor compatibility...', duration: 900, progress: 60 },
      { step: 'Calculating bulk pricing opportunities...', duration: 1000, progress: 80 },
      { step: 'Finalizing consolidation recommendations...', duration: 700, progress: 100 }
    ];

    let newOpportunities = 0;
    let totalSavings = 0;

    for (const detectionStepInfo of detectionSteps) {
      setDetectionStep(detectionStepInfo.step);
      
      // Simulate progress with smooth animation
      const startProgress = detectionProgress;
      const targetProgress = detectionStepInfo.progress;
      const duration = detectionStepInfo.duration;
      const steps = 20;
      const progressIncrement = (targetProgress - startProgress) / steps;
      
      for (let i = 0; i < steps; i++) {
        await new Promise(resolve => setTimeout(resolve, duration / steps));
        setDetectionProgress(prev => Math.min(prev + progressIncrement, targetProgress));
      }
    }

    // Add new consolidation opportunities
    const newGroups = [...consolidationGroups];
    let addedCount = 0;

    for (const newGroup of additionalConsolidationGroups) {
      if (!consolidationGroups.find(g => g.id === newGroup.id)) {
        newGroups.push(newGroup);
        addedCount++;
        totalSavings += newGroup.estimatedSavings;
      }
    }

    if (addedCount > 0) {
      setConsolidationGroups(newGroups);
      newOpportunities = addedCount;
    }

    // Final step
    setDetectionStep('Detection completed successfully!');
    await new Promise(resolve => setTimeout(resolve, 500));

    setIsAutoDetecting(false);
    setDetectionProgress(0);
    setDetectionStep('');

    // Show results
    if (newOpportunities > 0) {
      toast.success(
        `🎯 Auto-Detection Complete! Found ${newOpportunities} new consolidation opportunities with potential savings of ${formatCurrency(totalSavings)}.`,
        {
          duration: 5000,
          action: {
            label: 'View Opportunities',
            onClick: () => setActiveTab('opportunities')
          }
        }
      );
    } else {
      toast.info(
        '🔍 Auto-Detection Complete! No new consolidation opportunities found at this time. All current PRs have been analyzed.',
        {
          duration: 4000
        }
      );
    }
  };

  const handleRefreshAnalysis = () => {
    toast.info('Refreshing consolidation analysis...', { duration: 2000 });
    // Simulate refresh by updating last check dates
    const updatedGroups = consolidationGroups.map(group => ({
      ...group,
      prs: group.prs.map(pr => ({
        ...pr,
        lastConsolidationCheck: new Date().toISOString().split('T')[0]
      }))
    }));
    setConsolidationGroups(updatedGroups);
  };

  const renderConsolidationDetailsModal = () => {
    if (!showConsolidationDetails) return null;
    
    const group = consolidationGroups.find(g => g.id === showConsolidationDetails);
    if (!group) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{group.groupName}</CardTitle>
                <CardDescription>
                  Consolidation opportunity for {group.itemName} • {group.prs.length} Purchase Requests
                </CardDescription>
              </div>
              <Button variant="outline" onClick={() => setShowConsolidationDetails('')}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Consolidation Summary */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Consolidation Benefits</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Quantity:</span>
                    <span className="font-medium">{group.consolidatedQuantity} {group.unit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Current Unit Price:</span>
                    <span className="font-medium">{formatCurrency(group.currentUnitPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Estimated Unit Price:</span>
                    <span className="font-medium text-green-600">{formatCurrency(group.estimatedUnitPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Savings:</span>
                    <span className="font-medium text-green-600">{formatCurrency(group.estimatedSavings)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Savings Percentage:</span>
                    <span className="font-medium text-green-600">{group.savingsPercentage}%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Consolidation Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Status:</span>
                    {getStatusBadge(group.consolidationStatus)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Risk Level:</span>
                    {getRiskBadge(group.riskLevel)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Compatibility Score:</span>
                    <span className="font-medium">{group.compatibilityScore}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Recommended Vendor:</span>
                    <span className="font-medium">{group.recommendedVendor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Estimated Delivery:</span>
                    <span className="font-medium">{new Date(group.estimatedDeliveryDate).toLocaleDateString('id-ID')}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Business Justification */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Business Justification</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{group.businessJustification}</p>
              </CardContent>
            </Card>

            {/* Purchase Requests in Group */}
            {group.prs.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Purchase Requests in Consolidation</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>PR Number</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Unit Price</TableHead>
                        <TableHead>Total Value</TableHead>
                        <TableHead>Required Date</TableHead>
                        <TableHead>Delivery Location</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {group.prs.map((pr) => (
                        <TableRow key={pr.id}>
                          <TableCell className="font-mono">{pr.prNumber}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{pr.department}</div>
                              <div className="text-sm text-muted-foreground">{pr.requestedBy}</div>
                            </div>
                          </TableCell>
                          <TableCell>{pr.items[0]?.quantity} {pr.items[0]?.unit}</TableCell>
                          <TableCell>{formatCurrency(pr.items[0]?.unitPrice || 0)}</TableCell>
                          <TableCell className="font-medium">{formatCurrency(pr.totalValue)}</TableCell>
                          <TableCell>{new Date(pr.requiredDate).toLocaleDateString('id-ID')}</TableCell>
                          <TableCell>{pr.deliveryLocation}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}

            {/* Vendor Options */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Vendor Options</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {group.vendorOptions.map((vendor, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${vendor === group.recommendedVendor ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                        <span className="font-medium">{vendor}</span>
                        {vendor === group.recommendedVendor && (
                          <Badge className="bg-green-100 text-green-800">Recommended</Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Compatible with all PRs
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </CardContent>

          <div className="border-t p-6">
            <div className="flex justify-between">
              <div className="flex gap-2">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Details
                </Button>
                <Button variant="outline">
                  <Calculator className="h-4 w-4 mr-2" />
                  Recalculate
                </Button>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <X className="h-4 w-4 mr-2" />
                  Reject Consolidation
                </Button>
                <Button onClick={() => handleConsolidate(group.id)}>
                  <Combine className="h-4 w-4 mr-2" />
                  Start Consolidation
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">PR Consolidation Management</h2>
          <p className="text-muted-foreground">
            Consolidate purchase requests to achieve bulk pricing benefits and streamline procurement processes
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleRefreshAnalysis}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Analysis
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button 
            onClick={handleAutoDetectOpportunities} 
            disabled={isAutoDetecting}
            className="relative"
          >
            {isAutoDetecting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Detecting...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4 mr-2" />
                Auto-Detect Opportunities
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Auto-Detection Progress */}
      {isAutoDetecting && (
        <Card className="border-blue-200 bg-blue-50/50">
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Brain className="h-6 w-6 text-blue-600 animate-pulse" />
                  <Sparkles className="h-3 w-3 text-yellow-500 absolute -top-1 -right-1 animate-ping" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-blue-900">AI-Powered Consolidation Detection</div>
                  <div className="text-sm text-blue-700">{detectionStep}</div>
                </div>
                <div className="text-sm font-medium text-blue-600">{Math.round(detectionProgress)}%</div>
              </div>
              <Progress value={detectionProgress} className="h-2" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{consolidationGroups.length}</div>
                <div className="text-sm text-muted-foreground">Active Opportunities</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Combine className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{consolidatedPOs.length}</div>
                <div className="text-sm text-muted-foreground">Consolidated This Month</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-8 w-8 text-emerald-600" />
              <div>
                <div className="text-2xl font-medium">
                  {formatCurrency(consolidationGroups.reduce((sum, g) => sum + g.estimatedSavings, 0) / 1000000)}M
                </div>
                <div className="text-sm text-muted-foreground">Potential Savings</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Percent className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium">
                  {Math.round(consolidationGroups.reduce((sum, g) => sum + g.savingsPercentage, 0) / consolidationGroups.length)}%
                </div>
                <div className="text-sm text-muted-foreground">Avg Savings Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Award className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">
                  {Math.round(consolidationGroups.reduce((sum, g) => sum + g.compatibilityScore, 0) / consolidationGroups.length)}%
                </div>
                <div className="text-sm text-muted-foreground">Avg Compatibility</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="opportunities">Consolidation Opportunities</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="opportunities" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-5 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search items..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="it-equipment">IT Equipment</SelectItem>
                    <SelectItem value="office-furniture">Office Furniture</SelectItem>
                    <SelectItem value="office-supplies">Office Supplies</SelectItem>
                    <SelectItem value="safety-equipment">Safety Equipment</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="rnd">R&D</SelectItem>
                    <SelectItem value="hr">Human Resources</SelectItem>
                    <SelectItem value="operations">Operations</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={dateRangeFilter} onValueChange={setDateRangeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Date Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7_days">Within 7 days</SelectItem>
                    <SelectItem value="14_days">Within 14 days</SelectItem>
                    <SelectItem value="30_days">Within 30 days</SelectItem>
                    <SelectItem value="60_days">Within 60 days</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={vendorFilter} onValueChange={setVendorFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Vendors</SelectItem>
                    <SelectItem value="tech-solutions">PT Tech Solutions Indonesia</SelectItem>
                    <SelectItem value="furniture-nusantara">PT Furniture Nusantara</SelectItem>
                    <SelectItem value="office-supplies">PT Office Supplies United</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Consolidation Opportunities */}
          <div className="space-y-4">
            {consolidationGroups.map((group) => (
              <Card key={group.id} className="border-l-4 border-l-blue-500">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Group Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-medium">{group.groupName}</h3>
                          {getStatusBadge(group.consolidationStatus)}
                          {getRiskBadge(group.riskLevel)}
                          {group.prs.length === 0 && (
                            <Badge className="bg-blue-100 text-blue-800">
                              <Sparkles className="h-3 w-3 mr-1" />
                              Auto-Detected
                            </Badge>
                          )}
                        </div>
                        <div className="grid grid-cols-4 gap-6 text-sm">
                          <div>
                            <span className="text-muted-foreground">Item:</span>
                            <div className="font-medium">{group.itemName}</div>
                            <div className="text-xs text-muted-foreground">Code: {group.itemCode}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Total Quantity:</span>
                            <div className="font-medium">{group.consolidatedQuantity} {group.unit}</div>
                            <div className="text-xs text-muted-foreground">{group.prs.length} PRs</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Estimated Savings:</span>
                            <div className="font-medium text-green-600">{formatCurrency(group.estimatedSavings)}</div>
                            <div className="text-xs text-green-600">{group.savingsPercentage}% reduction</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Compatibility:</span>
                            <div className="font-medium">{group.compatibilityScore}%</div>
                            <div className="text-xs text-muted-foreground">Vendor: {group.recommendedVendor}</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setShowConsolidationDetails(group.id)}>
                          <Eye className="h-3 w-3 mr-1" />
                          Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <Calculator className="h-3 w-3 mr-1" />
                          Recalculate
                        </Button>
                      </div>
                    </div>

                    {/* PR Selection */}
                    {group.prs.length > 0 && (
                      <div className="border rounded-lg p-4 bg-muted/30">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <Checkbox
                              checked={group.prs.every(pr => selectedPRs.has(pr.id))}
                              onCheckedChange={(checked) => handleSelectAllPRs(group.id, checked as boolean)}
                              className="border-2 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                            />
                            <span className="font-medium">Select Purchase Requests for Consolidation</span>
                            {group.prs.filter(pr => selectedPRs.has(pr.id)).length < 2 && (
                              <Badge variant="outline" className="text-xs bg-yellow-50 text-yellow-700 border-yellow-200">
                                Select at least 2 PRs
                              </Badge>
                            )}
                          </div>
                          <div className={`text-sm ${
                            group.prs.filter(pr => selectedPRs.has(pr.id)).length >= 2 
                              ? 'text-green-600 font-medium' 
                              : 'text-muted-foreground'
                          }`}>
                            {group.prs.filter(pr => selectedPRs.has(pr.id)).length} of {group.prs.length} selected
                            {group.prs.filter(pr => selectedPRs.has(pr.id)).length >= 2 && (
                              <span className="ml-1">✓ Ready to consolidate</span>
                            )}
                          </div>
                        </div>

                        <div className="grid gap-3">
                          {group.prs.map((pr) => (
                            <div key={pr.id} className={`flex items-center justify-between p-3 border rounded-lg transition-colors ${
                              selectedPRs.has(pr.id) ? 'bg-blue-50 border-blue-200' : 'bg-background'
                            }`}>
                              <div className="flex items-center gap-3">
                                <Checkbox
                                  checked={selectedPRs.has(pr.id)}
                                  onCheckedChange={(checked) => handlePRSelection(pr.id, checked as boolean)}
                                  className="border-2 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                                />
                                <div className="flex-1">
                                  <div className="grid grid-cols-6 gap-4 text-sm">
                                    <div>
                                      <div className="font-medium">{pr.prNumber}</div>
                                      <div className="text-muted-foreground">{pr.department}</div>
                                    </div>
                                    <div>
                                      <div className="font-medium">{pr.requestedBy}</div>
                                      <div className="text-muted-foreground">{pr.businessUnit}</div>
                                    </div>
                                    <div>
                                      <div className="font-medium">{pr.items[0]?.quantity} {pr.items[0]?.unit}</div>
                                      <div className="text-muted-foreground">Quantity</div>
                                    </div>
                                    <div>
                                      <div className="font-medium">{formatCurrency(pr.totalValue)}</div>
                                      <div className="text-muted-foreground">Total Value</div>
                                    </div>
                                    <div>
                                      <div className="font-medium">{new Date(pr.requiredDate).toLocaleDateString('id-ID')}</div>
                                      <div className="text-muted-foreground">Required Date</div>
                                    </div>
                                    <div>
                                      <div className="font-medium">{pr.deliveryLocation}</div>
                                      <div className="text-muted-foreground">Delivery Location</div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <Button variant="outline" size="sm">
                                <Eye className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Consolidation Actions */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="text-sm text-muted-foreground">
                        {group.prs.length > 0 ? (
                          <>
                            Selected PRs: {group.prs.filter(pr => selectedPRs.has(pr.id)).length} • 
                            Estimated savings: {formatCurrency(
                              group.estimatedSavings * (group.prs.filter(pr => selectedPRs.has(pr.id)).length / group.prs.length)
                            )}
                          </>
                        ) : (
                          `Auto-detected opportunity • Estimated savings: ${formatCurrency(group.estimatedSavings)}`
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Flag className="h-3 w-3 mr-1" />
                          Mark for Later
                        </Button>
                        <Button 
                          size="sm"
                          disabled={group.prs.length > 0 && group.prs.filter(pr => selectedPRs.has(pr.id)).length < 2}
                          onClick={() => handleConsolidate(group.id)}
                          className={
                            group.prs.length > 0 && group.prs.filter(pr => selectedPRs.has(pr.id)).length >= 2 
                              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg ring-2 ring-blue-200' 
                              : group.prs.length > 0 && group.prs.filter(pr => selectedPRs.has(pr.id)).length < 2
                              ? 'opacity-50 cursor-not-allowed'
                              : ''
                          }
                          title={
                            group.prs.length > 0 && group.prs.filter(pr => selectedPRs.has(pr.id)).length < 2 
                              ? 'Please select at least 2 PRs to consolidate' 
                              : 'Click to start consolidation process'
                          }
                        >
                          <Combine className="h-3 w-3 mr-1" />
                          {group.prs.length > 0 ? 'Consolidate to PO' : 'Create Consolidation'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Consolidations In Progress</CardTitle>
              <CardDescription>Purchase request consolidations currently being processed</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {consolidationGroups
                  .filter(group => ['in_review', 'approved'].includes(group.consolidationStatus))
                  .map((group) => (
                  <div key={group.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{group.groupName}</div>
                      <div className="text-sm text-muted-foreground">
                        {group.prs.length} PRs • {group.consolidatedQuantity} {group.unit} • 
                        Savings: {formatCurrency(group.estimatedSavings)}
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        {getStatusBadge(group.consolidationStatus)}
                        <Progress value={group.consolidationStatus === 'in_review' ? 50 : 80} className="w-32 h-2" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3 mr-1" />
                        View Progress
                      </Button>
                      <Button variant="outline" size="sm">
                        <Send className="h-3 w-3 mr-1" />
                        Expedite
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Completed Consolidations</CardTitle>
              <CardDescription>Successfully consolidated purchase orders with realized savings</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Consolidated PO</TableHead>
                    <TableHead>Original PRs</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Total Value</TableHead>
                    <TableHead>Savings Achieved</TableHead>
                    <TableHead>Department Breakdown</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {consolidatedPOs.map((cpo) => (
                    <TableRow key={cpo.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{cpo.poNumber}</div>
                          <div className="text-sm text-muted-foreground">
                            Created: {new Date(cpo.createdDate).toLocaleDateString('id-ID')}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {cpo.originalPRs.map(pr => (
                            <Badge key={pr} variant="outline" className="text-xs">{pr}</Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{cpo.vendor}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{formatCurrency(cpo.totalValue)}</div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-green-600">{formatCurrency(cpo.consolidationSavings)}</div>
                        <div className="text-xs text-green-600">
                          {Math.round((cpo.consolidationSavings / cpo.totalValue) * 100)}% saved
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {cpo.departmentBreakdown.map(dept => (
                            <div key={dept.department} className="text-xs">
                              {dept.department}: {dept.quantity} units ({formatCurrency(dept.value)})
                            </div>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={
                          cpo.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          cpo.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }>
                          {cpo.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <ExternalLink className="h-3 w-3" />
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
                <CardTitle>Consolidation Trends</CardTitle>
                <CardDescription>Monthly consolidation opportunities and achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={consolidationTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip formatter={(value, name) => [
                      name === 'savings' ? formatCurrency(Number(value)) : value,
                      name === 'opportunities' ? 'Opportunities' :
                      name === 'consolidated' ? 'Consolidated' : 'Savings'
                    ]} />
                    <Area yAxisId="left" type="monotone" dataKey="opportunities" fill="#3B82F6" fillOpacity={0.3} stroke="#3B82F6" />
                    <Area yAxisId="left" type="monotone" dataKey="consolidated" fill="#22C55E" fillOpacity={0.3} stroke="#22C55E" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Category Performance</CardTitle>
                <CardDescription>Consolidation success rate by item category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={categoryConsolidationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip formatter={(value, name) => [
                      name === 'savings' ? formatCurrency(Number(value)) : value,
                      name === 'opportunities' ? 'Opportunities' :
                      name === 'consolidated' ? 'Consolidated' : 'Savings'
                    ]} />
                    <Bar yAxisId="left" dataKey="opportunities" fill="#8B5CF6" />
                    <Bar yAxisId="left" dataKey="consolidated" fill="#22C55E" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Consolidation Performance Metrics</CardTitle>
              <CardDescription>Key performance indicators for PR consolidation program</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-medium text-blue-600">78%</div>
                  <div className="text-sm text-muted-foreground">Consolidation Success Rate</div>
                  <div className="text-xs text-green-600 mt-1">+5% vs last month</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-medium text-green-600">9.2%</div>
                  <div className="text-sm text-muted-foreground">Average Cost Savings</div>
                  <div className="text-xs text-green-600 mt-1">+1.2% vs target</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-medium text-purple-600">4.5</div>
                  <div className="text-sm text-muted-foreground">Days Average Processing</div>
                  <div className="text-xs text-green-600 mt-1">-0.8 days improvement</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-medium text-orange-600">92%</div>
                  <div className="text-sm text-muted-foreground">Vendor Compliance Rate</div>
                  <div className="text-xs text-green-600 mt-1">+3% vs last quarter</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {renderConsolidationDetailsModal()}

      {/* Consolidation Form Modal */}
      {showConsolidationForm && selectedConsolidationGroup && (
        <PRConsolidationForm
          onClose={handleConsolidationFormClose}
          onSubmit={handleConsolidationFormSubmit}
          onSaveDraft={handleConsolidationFormSaveDraft}
          consolidationGroup={selectedConsolidationGroup}
          initialData={{
            consolidationName: selectedConsolidationGroup.groupName,
            itemCode: selectedConsolidationGroup.itemCode,
            itemName: selectedConsolidationGroup.itemName,
            category: selectedConsolidationGroup.category,
            totalQuantity: selectedConsolidationGroup.consolidatedQuantity,
            unit: selectedConsolidationGroup.unit,
            estimatedUnitPrice: selectedConsolidationGroup.estimatedUnitPrice,
            currentUnitPrice: selectedConsolidationGroup.currentUnitPrice,
            expectedDeliveryDate: selectedConsolidationGroup.estimatedDeliveryDate,
            businessJustification: selectedConsolidationGroup.businessJustification
          }}
        />
      )}
    </div>
  );
}