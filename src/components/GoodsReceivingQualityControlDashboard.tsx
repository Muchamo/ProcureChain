import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { Textarea } from './ui/textarea';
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
  Package,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Search,
  Filter,
  Eye,
  Edit,
  FileText,
  Download,
  Upload,
  Camera,
  Shield,
  Truck,
  Building2,
  User,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Target,
  Award,
  AlertCircle,
  Info,
  RotateCcw,
  Send,
  Phone,
  Mail,
  MapPin,
  Scale,
  Clipboard,
  Archive,
  RefreshCw,
  Plus,
  Minus,
  Star,
  ThumbsUp,
  ThumbsDown,
  Layers,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Zap,
  Flag
} from 'lucide-react';
import { toast } from 'sonner';

// Types for Goods Receiving & QC
interface QualityCheckItem {
  id: string;
  parameter: string;
  required: string;
  actual: string;
  status: 'pass' | 'fail' | 'warning';
  notes?: string;
}

interface RejectionDetails {
  id: string;
  type: 'minor' | 'major' | 'critical';
  category: 'quality' | 'quantity' | 'specification' | 'packaging' | 'documentation';
  description: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
  action: 'return' | 'replace' | 'credit_note' | 'discount';
  evidence: string[];
  reportedBy: string;
  reportedAt: string;
  vendorNotified: boolean;
  vendorResponse?: string;
  resolution?: string;
  resolvedAt?: string;
}

interface GoodsReceiving {
  id: string;
  grNumber: string;
  poNumber: string;
  poLineItem: string;
  itemCode: string;
  itemName: string;
  description: string;
  specification: string;
  category: string;
  vendor: string;
  vendorId: string;
  deliveryNote: string;
  invoice: string;
  
  // Quantities
  poQuantity: number;
  deliveredQuantity: number;
  acceptedQuantity: number;
  rejectedQuantity: number;
  underDeliveryQuantity: number;
  unit: string;
  
  // Pricing
  unitPrice: number;
  totalOrderValue: number;
  deliveredValue: number;
  acceptedValue: number;
  rejectedValue: number;
  
  // Quality Control
  qcRequired: boolean;
  qcStatus: 'pending' | 'in_progress' | 'passed' | 'failed' | 'conditional';
  qcPerformedBy: string;
  qcDate: string;
  qualityChecks: QualityCheckItem[];
  
  // Receiving Details
  receivedBy: string;
  receivedDate: string;
  deliveryLocation: string;
  warehouse: string;
  
  // Status & Workflow
  status: 'pending_receiving' | 'received' | 'qc_pending' | 'qc_passed' | 'qc_failed' | 'completed' | 'disputed';
  paymentStatus: 'cleared' | 'on_hold' | 'disputed' | 'partial_hold';
  
  // Rejection Details
  rejections: RejectionDetails[];
  
  // Under Delivery
  isUnderDelivery: boolean;
  pendingQuantity: number;
  pendingValue: number;
  expectedCompletionDate?: string;
  
  // Compliance & Audit
  requiresCertification: boolean;
  certificationReceived: boolean;
  certificationDocuments: string[];
  auditTrail: Array<{
    action: string;
    performedBy: string;
    timestamp: string;
    details: string;
  }>;
  
  // Escalation
  isEscalated: boolean;
  escalatedTo?: string;
  escalationReason?: string;
  escalatedAt?: string;
}

// Sample Data
const sampleGoodsReceiving: GoodsReceiving[] = [
  {
    id: 'gr-001',
    grNumber: 'GR-2024-001',
    poNumber: 'PO-2024-045',
    poLineItem: 'L001',
    itemCode: 'LAP-BUS-001',
    itemName: 'Business Laptop Standard',
    description: 'Standard business laptop for office work',
    specification: 'Intel Core i5, 8GB RAM, 256GB SSD, 14-inch display',
    category: 'IT Equipment',
    vendor: 'PT Tech Solutions Indonesia',
    vendorId: 'vendor-tech-001',
    deliveryNote: 'DN-2024-789',
    invoice: 'INV-2024-456',
    
    poQuantity: 10,
    deliveredQuantity: 8,
    acceptedQuantity: 7,
    rejectedQuantity: 1,
    underDeliveryQuantity: 2,
    unit: 'Units',
    
    unitPrice: 22000000,
    totalOrderValue: 220000000,
    deliveredValue: 176000000,
    acceptedValue: 154000000,
    rejectedValue: 22000000,
    
    qcRequired: true,
    qcStatus: 'conditional',
    qcPerformedBy: 'Ahmad Susanto - QC Supervisor',
    qcDate: '2024-12-22',
    qualityChecks: [
      { id: 'qc-001', parameter: 'Physical Condition', required: 'No damage', actual: 'Good condition', status: 'pass' },
      { id: 'qc-002', parameter: 'Specifications', required: 'Core i5, 8GB RAM', actual: 'Core i5, 8GB RAM', status: 'pass' },
      { id: 'qc-003', parameter: 'Warranty Card', required: 'Present', actual: 'Missing 1 unit', status: 'fail', notes: 'One laptop missing warranty card' },
      { id: 'qc-004', parameter: 'Accessories', required: 'Charger, mouse', actual: 'Complete', status: 'pass' }
    ],
    
    receivedBy: 'Warehouse Team - John Doe',
    receivedDate: '2024-12-22',
    deliveryLocation: 'Jakarta Head Office - Warehouse',
    warehouse: 'WH-JKT-001',
    
    status: 'qc_failed',
    paymentStatus: 'partial_hold',
    
    rejections: [
      {
        id: 'rej-001',
        type: 'minor',
        category: 'documentation',
        description: 'Missing warranty card for 1 unit',
        quantity: 1,
        unitPrice: 22000000,
        totalValue: 22000000,
        action: 'replace',
        evidence: ['warranty_missing_001.jpg'],
        reportedBy: 'Ahmad Susanto - QC Supervisor',
        reportedAt: '2024-12-22T14:30:00Z',
        vendorNotified: true,
        vendorResponse: 'Will provide replacement warranty card within 3 days',
        resolution: 'Pending vendor action'
      }
    ],
    
    isUnderDelivery: true,
    pendingQuantity: 2,
    pendingValue: 44000000,
    expectedCompletionDate: '2024-12-30',
    
    requiresCertification: false,
    certificationReceived: false,
    certificationDocuments: [],
    
    auditTrail: [
      { action: 'Goods Received', performedBy: 'John Doe', timestamp: '2024-12-22T10:00:00Z', details: '8 units delivered, 2 units short' },
      { action: 'QC Started', performedBy: 'Ahmad Susanto', timestamp: '2024-12-22T11:00:00Z', details: 'Quality control inspection initiated' },
      { action: 'QC Issue Found', performedBy: 'Ahmad Susanto', timestamp: '2024-12-22T14:30:00Z', details: 'Missing warranty card for 1 unit' },
      { action: 'Vendor Notified', performedBy: 'System', timestamp: '2024-12-22T14:35:00Z', details: 'Automatic notification sent to vendor' }
    ],
    
    isEscalated: false
  },
  {
    id: 'gr-002',
    grNumber: 'GR-2024-002',
    poNumber: 'PO-2024-056',
    poLineItem: 'L001',
    itemCode: 'CHR-ERG-001',
    itemName: 'Ergonomic Office Chair',
    description: 'High-back ergonomic office chair with lumbar support',
    specification: 'Mesh back, adjustable height, armrests, 5-year warranty',
    category: 'Office Furniture',
    vendor: 'PT Furniture Nusantara',
    vendorId: 'vendor-furn-001',
    deliveryNote: 'DN-2024-856',
    invoice: 'INV-2024-523',
    
    poQuantity: 15,
    deliveredQuantity: 12,
    acceptedQuantity: 10,
    rejectedQuantity: 2,
    underDeliveryQuantity: 3,
    unit: 'Units',
    
    unitPrice: 7000000,
    totalOrderValue: 105000000,
    deliveredValue: 84000000,
    acceptedValue: 70000000,
    rejectedValue: 14000000,
    
    qcRequired: true,
    qcStatus: 'failed',
    qcPerformedBy: 'Siti Rahayu - QC Inspector',
    qcDate: '2024-12-21',
    qualityChecks: [
      { id: 'qc-011', parameter: 'Assembly Quality', required: 'Proper assembly', actual: 'Loose screws found', status: 'fail' },
      { id: 'qc-012', parameter: 'Material Quality', required: 'No defects', actual: '2 chairs with torn mesh', status: 'fail' },
      { id: 'qc-013', parameter: 'Functionality', required: 'All adjustments work', actual: 'Height adjustment stuck on 2 units', status: 'fail' },
      { id: 'qc-014', parameter: 'Color Match', required: 'Black', actual: 'Matches specification', status: 'pass' }
    ],
    
    receivedBy: 'Warehouse Team - Maria Santos',
    receivedDate: '2024-12-21',
    deliveryLocation: 'Jakarta Operations Center - Warehouse',
    warehouse: 'WH-JKT-002',
    
    status: 'disputed',
    paymentStatus: 'on_hold',
    
    rejections: [
      {
        id: 'rej-011',
        type: 'major',
        category: 'quality',
        description: 'Loose screws and assembly issues',
        quantity: 2,
        unitPrice: 7000000,
        totalValue: 14000000,
        action: 'return',
        evidence: ['chair_defect_001.jpg', 'chair_defect_002.jpg', 'assembly_issue.mp4'],
        reportedBy: 'Siti Rahayu - QC Inspector',
        reportedAt: '2024-12-21T16:00:00Z',
        vendorNotified: true,
        vendorResponse: 'Requesting photo evidence and will send replacement units',
        resolution: 'Under discussion'
      }
    ],
    
    isUnderDelivery: true,
    pendingQuantity: 3,
    pendingValue: 21000000,
    expectedCompletionDate: '2024-12-28',
    
    requiresCertification: true,
    certificationReceived: false,
    certificationDocuments: [],
    
    auditTrail: [
      { action: 'Goods Received', performedBy: 'Maria Santos', timestamp: '2024-12-21T09:00:00Z', details: '12 units delivered, 3 units short' },
      { action: 'QC Started', performedBy: 'Siti Rahayu', timestamp: '2024-12-21T10:00:00Z', details: 'Quality control inspection initiated' },
      { action: 'Quality Issues Found', performedBy: 'Siti Rahayu', timestamp: '2024-12-21T16:00:00Z', details: 'Multiple quality defects identified' },
      { action: 'Payment Blocked', performedBy: 'System', timestamp: '2024-12-21T16:05:00Z', details: 'Automatic payment hold due to quality issues' },
      { action: 'Vendor Notified', performedBy: 'System', timestamp: '2024-12-21T16:10:00Z', details: 'Dispute notification sent to vendor' }
    ],
    
    isEscalated: true,
    escalatedTo: 'Procurement Manager',
    escalationReason: 'Major quality issues affecting multiple units',
    escalatedAt: '2024-12-21T17:00:00Z'
  }
];

// Analytics Data
const qcTrendsData = [
  { month: 'Jul', passed: 85, failed: 15, conditional: 8 },
  { month: 'Aug', passed: 78, failed: 22, conditional: 12 },
  { month: 'Sep', passed: 82, failed: 18, conditional: 10 },
  { month: 'Oct', passed: 88, failed: 12, conditional: 6 },
  { month: 'Nov', passed: 90, failed: 10, conditional: 5 },
  { month: 'Dec', passed: 75, failed: 25, conditional: 15 }
];

const rejectionCategoryData = [
  { category: 'Quality', count: 45, value: 450000000 },
  { category: 'Quantity', count: 28, value: 280000000 },
  { category: 'Specification', count: 18, value: 180000000 },
  { category: 'Packaging', count: 12, value: 120000000 },
  { category: 'Documentation', count: 8, value: 80000000 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function GoodsReceivingQualityControlDashboard() {
  const [activeTab, setActiveTab] = useState('receiving');
  const [selectedReceiving, setSelectedReceiving] = useState<string>('');
  const [showReceivingForm, setShowReceivingForm] = useState(false);
  const [showQCForm, setShowQCForm] = useState(false);
  const [showRejectionForm, setShowRejectionForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [vendorFilter, setVendorFilter] = useState('all');
  const [qcFilter, setQcFilter] = useState('all');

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
      pending_receiving: { label: 'Pending Receiving', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      received: { label: 'Received', className: 'bg-blue-100 text-blue-800', icon: Package },
      qc_pending: { label: 'QC Pending', className: 'bg-orange-100 text-orange-800', icon: Shield },
      qc_passed: { label: 'QC Passed', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      qc_failed: { label: 'QC Failed', className: 'bg-red-100 text-red-800', icon: XCircle },
      completed: { label: 'Completed', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      disputed: { label: 'Disputed', className: 'bg-red-100 text-red-800', icon: AlertTriangle }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.received;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getPaymentStatusBadge = (status: string) => {
    const config = {
      cleared: { label: 'Payment Cleared', className: 'bg-green-100 text-green-800' },
      on_hold: { label: 'Payment On Hold', className: 'bg-red-100 text-red-800' },
      disputed: { label: 'Payment Disputed', className: 'bg-orange-100 text-orange-800' },
      partial_hold: { label: 'Partial Hold', className: 'bg-yellow-100 text-yellow-800' }
    };
    
    const { label, className } = config[status as keyof typeof config] || config.on_hold;
    return <Badge className={className}>{label}</Badge>;
  };

  const getQCStatusBadge = (status: string) => {
    const config = {
      pending: { label: 'QC Pending', className: 'bg-yellow-100 text-yellow-800' },
      in_progress: { label: 'QC In Progress', className: 'bg-blue-100 text-blue-800' },
      passed: { label: 'QC Passed', className: 'bg-green-100 text-green-800' },
      failed: { label: 'QC Failed', className: 'bg-red-100 text-red-800' },
      conditional: { label: 'Conditional Pass', className: 'bg-orange-100 text-orange-800' }
    };
    
    const { label, className } = config[status as keyof typeof config] || config.pending;
    return <Badge className={className}>{label}</Badge>;
  };

  const getRejectionTypeBadge = (type: string) => {
    const config = {
      minor: { label: 'Minor', className: 'bg-yellow-100 text-yellow-800' },
      major: { label: 'Major', className: 'bg-orange-100 text-orange-800' },
      critical: { label: 'Critical', className: 'bg-red-100 text-red-800' }
    };
    
    const { label, className } = config[type as keyof typeof config] || config.minor;
    return <Badge className={className}>{label}</Badge>;
  };

  const handleReceiveGoods = (grId: string) => {
    toast.success('Goods receiving process initiated');
    setSelectedReceiving(grId);
    setShowReceivingForm(true);
  };

  const handleStartQC = (grId: string) => {
    toast.info('Quality control inspection started');
    setSelectedReceiving(grId);
    setShowQCForm(true);
  };

  const handleCreateRejection = (grId: string) => {
    toast.warning('Creating rejection report');
    setSelectedReceiving(grId);
    setShowRejectionForm(true);
  };

  const handleEscalateIssue = (grId: string) => {
    toast.warning('Issue escalated to Procurement Manager');
  };

  const handleNotifyVendor = (grId: string) => {
    toast.info('Vendor notification sent');
  };

  const filteredReceiving = sampleGoodsReceiving.filter(gr => {
    const matchesSearch = gr.grNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         gr.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         gr.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         gr.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || gr.status === statusFilter;
    const matchesVendor = vendorFilter === 'all' || gr.vendorId === vendorFilter;
    const matchesQC = qcFilter === 'all' || gr.qcStatus === qcFilter;
    
    return matchesSearch && matchesStatus && matchesVendor && matchesQC;
  });

  const totalReceived = sampleGoodsReceiving.reduce((sum, gr) => sum + gr.deliveredValue, 0);
  const totalAccepted = sampleGoodsReceiving.reduce((sum, gr) => sum + gr.acceptedValue, 0);
  const totalRejected = sampleGoodsReceiving.reduce((sum, gr) => sum + gr.rejectedValue, 0);
  const rejectionRate = totalReceived > 0 ? (totalRejected / totalReceived) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Goods Receiving & Quality Control</h2>
          <p className="text-muted-foreground">
            Comprehensive receiving, quality control, rejection management, and payment integration
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button onClick={() => setShowReceivingForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Receiving
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Package className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{sampleGoodsReceiving.length}</div>
                <div className="text-sm text-muted-foreground">Total Receivings</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">
                  {sampleGoodsReceiving.filter(gr => gr.qcStatus === 'passed').length}
                </div>
                <div className="text-sm text-muted-foreground">QC Passed</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <XCircle className="h-8 w-8 text-red-600" />
              <div>
                <div className="text-2xl font-medium">
                  {sampleGoodsReceiving.filter(gr => gr.qcStatus === 'failed').length}
                </div>
                <div className="text-sm text-muted-foreground">QC Failed</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">
                  {sampleGoodsReceiving.filter(gr => gr.isUnderDelivery).length}
                </div>
                <div className="text-sm text-muted-foreground">Under Deliveries</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium">{rejectionRate.toFixed(1)}%</div>
                <div className="text-sm text-muted-foreground">Rejection Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div>
                <div className="text-2xl font-medium">
                  {sampleGoodsReceiving.filter(gr => gr.paymentStatus === 'on_hold' || gr.paymentStatus === 'disputed').length}
                </div>
                <div className="text-sm text-muted-foreground">Payments On Hold</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="receiving">Goods Receiving</TabsTrigger>
          <TabsTrigger value="quality-control">Quality Control</TabsTrigger>
          <TabsTrigger value="rejections">Rejections & Disputes</TabsTrigger>
          <TabsTrigger value="under-delivery">Under Deliveries</TabsTrigger>
          <TabsTrigger value="payment-impact">Payment Impact</TabsTrigger>
          <TabsTrigger value="analytics">Analytics & Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="receiving" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-5 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search GR, PO, Item..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending_receiving">Pending Receiving</SelectItem>
                    <SelectItem value="received">Received</SelectItem>
                    <SelectItem value="qc_pending">QC Pending</SelectItem>
                    <SelectItem value="qc_passed">QC Passed</SelectItem>
                    <SelectItem value="qc_failed">QC Failed</SelectItem>
                    <SelectItem value="disputed">Disputed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={vendorFilter} onValueChange={setVendorFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Vendors</SelectItem>
                    <SelectItem value="vendor-tech-001">PT Tech Solutions Indonesia</SelectItem>
                    <SelectItem value="vendor-furn-001">PT Furniture Nusantara</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={qcFilter} onValueChange={setQcFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="QC Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All QC Status</SelectItem>
                    <SelectItem value="pending">QC Pending</SelectItem>
                    <SelectItem value="in_progress">QC In Progress</SelectItem>
                    <SelectItem value="passed">QC Passed</SelectItem>
                    <SelectItem value="failed">QC Failed</SelectItem>
                    <SelectItem value="conditional">Conditional</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Goods Receiving List */}
          <Card>
            <CardHeader>
              <CardTitle>Goods Receiving Records</CardTitle>
              <CardDescription>Track all incoming goods, quality control, and receiving status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>GR Number</TableHead>
                    <TableHead>PO Number</TableHead>
                    <TableHead>Item Details</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Quantities</TableHead>
                    <TableHead>QC Status</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReceiving.map((gr) => (
                    <TableRow key={gr.id} className={gr.isEscalated ? 'bg-red-50' : ''}>
                      <TableCell className="font-mono">{gr.grNumber}</TableCell>
                      <TableCell className="font-mono">{gr.poNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{gr.itemName}</div>
                          <div className="text-sm text-muted-foreground">{gr.itemCode}</div>
                          <div className="text-xs text-muted-foreground">{gr.category}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{gr.vendor}</div>
                          <div className="text-sm text-muted-foreground">DN: {gr.deliveryNote}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">
                            <span className="text-muted-foreground">PO:</span> {gr.poQuantity} {gr.unit}
                          </div>
                          <div className="text-sm">
                            <span className="text-muted-foreground">Delivered:</span> {gr.deliveredQuantity} {gr.unit}
                          </div>
                          <div className="text-sm">
                            <span className="text-green-600">Accepted:</span> {gr.acceptedQuantity}
                          </div>
                          {gr.rejectedQuantity > 0 && (
                            <div className="text-sm">
                              <span className="text-red-600">Rejected:</span> {gr.rejectedQuantity}
                            </div>
                          )}
                          {gr.underDeliveryQuantity > 0 && (
                            <div className="text-sm">
                              <span className="text-orange-600">Pending:</span> {gr.underDeliveryQuantity}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {getQCStatusBadge(gr.qcStatus)}
                          {gr.qcRequired && (
                            <div className="text-xs text-muted-foreground">
                              By: {gr.qcPerformedBy}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {getStatusBadge(gr.status)}
                          {gr.isEscalated && (
                            <Badge className="bg-red-100 text-red-800">
                              <Flag className="h-3 w-3 mr-1" />
                              Escalated
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {getPaymentStatusBadge(gr.paymentStatus)}
                          <div className="text-xs text-muted-foreground">
                            {formatCurrency(gr.acceptedValue)}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm" onClick={() => handleReceiveGoods(gr.id)}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          {gr.qcRequired && gr.qcStatus === 'pending' && (
                            <Button variant="outline" size="sm" onClick={() => handleStartQC(gr.id)}>
                              <Shield className="h-3 w-3" />
                            </Button>
                          )}
                          {gr.qcStatus === 'failed' && (
                            <Button variant="outline" size="sm" onClick={() => handleCreateRejection(gr.id)}>
                              <AlertTriangle className="h-3 w-3" />
                            </Button>
                          )}
                          <Button variant="outline" size="sm" onClick={() => handleNotifyVendor(gr.id)}>
                            <Send className="h-3 w-3" />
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

        <TabsContent value="quality-control" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>QC Performance Trends</CardTitle>
                <CardDescription>Monthly quality control results</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={qcTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="passed" stackId="1" stroke="#22C55E" fill="#22C55E" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="conditional" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="failed" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>QC Checklist Template</CardTitle>
                <CardDescription>Standard quality control parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Physical Condition</div>
                      <div className="text-sm text-muted-foreground">No damage, scratches, or defects</div>
                    </div>
                    <Checkbox checked />
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Specifications Match</div>
                      <div className="text-sm text-muted-foreground">Meets technical specifications</div>
                    </div>
                    <Checkbox checked />
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Documentation Complete</div>
                      <div className="text-sm text-muted-foreground">Certificates, warranty, manuals</div>
                    </div>
                    <Checkbox />
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Packaging Intact</div>
                      <div className="text-sm text-muted-foreground">Proper packaging and labeling</div>
                    </div>
                    <Checkbox checked />
                  </div>
                </div>
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Start QC Inspection
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="rejections" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Rejection Categories</CardTitle>
                <CardDescription>Distribution of rejection reasons</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={rejectionCategoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      dataKey="count"
                      label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                    >
                      {rejectionCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value, name) => [value, 'Count']} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active Rejections</CardTitle>
                <CardDescription>Current rejection cases requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sampleGoodsReceiving
                    .filter(gr => gr.rejections.length > 0)
                    .map(gr => (
                    <div key={gr.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium">{gr.grNumber}</div>
                        {getRejectionTypeBadge(gr.rejections[0].type)}
                      </div>
                      <div className="text-sm text-muted-foreground mb-2">
                        {gr.rejections[0].description}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">
                          Value: {formatCurrency(gr.rejections[0].totalValue)}
                        </span>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Send className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="under-delivery" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Under Delivery Management</CardTitle>
              <CardDescription>Track and manage incomplete deliveries</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PO Number</TableHead>
                    <TableHead>Item</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Ordered Qty</TableHead>
                    <TableHead>Delivered Qty</TableHead>
                    <TableHead>Pending Qty</TableHead>
                    <TableHead>Pending Value</TableHead>
                    <TableHead>Expected Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleGoodsReceiving
                    .filter(gr => gr.isUnderDelivery)
                    .map(gr => (
                    <TableRow key={gr.id}>
                      <TableCell className="font-mono">{gr.poNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{gr.itemName}</div>
                          <div className="text-sm text-muted-foreground">{gr.itemCode}</div>
                        </div>
                      </TableCell>
                      <TableCell>{gr.vendor}</TableCell>
                      <TableCell>{gr.poQuantity} {gr.unit}</TableCell>
                      <TableCell>{gr.deliveredQuantity} {gr.unit}</TableCell>
                      <TableCell className="text-orange-600 font-medium">
                        {gr.pendingQuantity} {gr.unit}
                      </TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(gr.pendingValue)}
                      </TableCell>
                      <TableCell>
                        {gr.expectedCompletionDate ? 
                          new Date(gr.expectedCompletionDate).toLocaleDateString('id-ID') : 
                          'TBD'
                        }
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Phone className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Calendar className="h-3 w-3" />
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

        <TabsContent value="payment-impact" className="space-y-6">
          <div className="grid grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Status Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Payments Cleared:</span>
                  <span className="font-medium text-green-600">
                    {formatCurrency(totalAccepted)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Payments On Hold:</span>
                  <span className="font-medium text-red-600">
                    {formatCurrency(totalRejected)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Disputed Amount:</span>
                  <span className="font-medium text-orange-600">
                    {formatCurrency(totalRejected * 0.6)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span>Total Impact:</span>
                  <span className="font-medium">
                    {formatCurrency(totalReceived)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Blocked Invoices</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sampleGoodsReceiving
                    .filter(gr => gr.paymentStatus === 'on_hold' || gr.paymentStatus === 'disputed')
                    .map(gr => (
                    <div key={gr.id} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium">{gr.invoice}</div>
                          <div className="text-sm text-muted-foreground">{gr.vendor}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatCurrency(gr.rejectedValue)}</div>
                          {getPaymentStatusBadge(gr.paymentStatus)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resolution Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Release Approved Payments
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Escalate Disputes
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Send className="h-4 w-4 mr-2" />
                  Send Vendor Notifications
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Credit Notes
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly QC Performance</CardTitle>
                <CardDescription>Quality control pass/fail trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={qcTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="passed" stroke="#22C55E" strokeWidth={2} />
                    <Line type="monotone" dataKey="failed" stroke="#EF4444" strokeWidth={2} />
                    <Line type="monotone" dataKey="conditional" stroke="#F59E0B" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Rejection Value by Category</CardTitle>
                <CardDescription>Financial impact of rejections</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={rejectionCategoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                    <YAxis tickFormatter={(value) => formatCurrency(value / 1000000) + 'M'} />
                    <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Value']} />
                    <Bar dataKey="value" fill="#EF4444" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Key Metrics Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>Key performance indicators for receiving and quality control</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-medium text-green-600">92.5%</div>
                  <div className="text-sm text-muted-foreground">QC Pass Rate</div>
                  <div className="text-xs text-green-600 mt-1">+2.1% vs last month</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-medium text-blue-600">1.8</div>
                  <div className="text-sm text-muted-foreground">Avg Days to QC</div>
                  <div className="text-xs text-green-600 mt-1">-0.3 days improvement</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-medium text-orange-600">{rejectionRate.toFixed(1)}%</div>
                  <div className="text-sm text-muted-foreground">Rejection Rate</div>
                  <div className="text-xs text-red-600 mt-1">+1.2% vs target</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-medium text-purple-600">97.2%</div>
                  <div className="text-sm text-muted-foreground">On-Time Resolution</div>
                  <div className="text-xs text-green-600 mt-1">+0.8% vs last quarter</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}