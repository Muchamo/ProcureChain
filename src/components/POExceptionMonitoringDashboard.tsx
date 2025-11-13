import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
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
  AlertTriangle,
  XCircle,
  Clock,
  CheckCircle,
  Search,
  Filter,
  Eye,
  Edit,
  Send,
  Phone,
  Mail,
  FileText,
  Download,
  RefreshCw,
  Plus,
  Calendar,
  User,
  Building2,
  Package,
  DollarSign,
  Shield,
  Truck,
  Camera,
  Upload,
  MessageCircle,
  Target,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckSquare,
  Archive,
  RotateCcw,
  Flag,
  Zap,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  History,
  Star,
  ThumbsUp,
  ThumbsDown,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

// Enhanced PO Exception interface
interface POExceptionDetail {
  id: string;
  poNumber: string;
  vendor: {
    id: string;
    name: string;
    contact: string;
    email: string;
    phone: string;
    rating: number;
  };
  item: {
    code: string;
    name: string;
    category: string;
    specification: string;
  };
  problem: {
    type: 'quantity_mismatch' | 'quality_reject' | 'invoice_dispute' | 'delivery_delay' | 'specification_issue';
    severity: 'low' | 'medium' | 'high' | 'critical';
    description: string;
    detectedDate: string;
    detectedBy: string;
    rootCause?: string;
    evidence: string[];
  };
  impact: {
    financial: number;
    operational: string;
    timeline: number; // days delayed
    customerImpact: 'none' | 'low' | 'medium' | 'high';
  };
  status: {
    current: 'pending' | 'investigating' | 'vendor_contacted' | 'in_progress' | 'resolved' | 'escalated';
    assignedTo: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
    sla: string;
    dueDate: string;
  };
  actions: {
    taken: Array<{
      id: string;
      action: string;
      performedBy: string;
      performedAt: string;
      notes: string;
      attachments?: string[];
    }>;
    recommended: Array<{
      id: string;
      action: string;
      type: 'immediate' | 'short_term' | 'long_term';
      priority: 'low' | 'medium' | 'high';
      description: string;
      estimatedDuration: string;
      responsible: string;
    }>;
  };
  resolution: {
    isResolved: boolean;
    resolvedDate?: string;
    resolvedBy?: string;
    resolutionType?: 'vendor_action' | 'replacement' | 'refund' | 'price_adjustment' | 'accept_deviation';
    finalCost?: number;
    customerSatisfaction?: 'satisfied' | 'neutral' | 'unsatisfied';
    lessons?: string;
  };
  communications: Array<{
    id: string;
    type: 'email' | 'phone' | 'meeting' | 'document';
    direction: 'outbound' | 'inbound';
    timestamp: string;
    summary: string;
    details: string;
    attachments?: string[];
  }>;
}

// Sample detailed PO exception data
const samplePOExceptions: POExceptionDetail[] = [
  {
    id: 'exc-001',
    poNumber: 'PO-09812',
    vendor: {
      id: 'vendor-001',
      name: 'PT Mekar Abadi',
      contact: 'Ahmad Sutrisno',
      email: 'ahmad@mekarabadi.co.id',
      phone: '+62-21-5556789',
      rating: 3.8
    },
    item: {
      code: 'PAINT-EXT-001',
      name: 'Cat Eksterior Premium',
      category: 'Finishing Materials',
      specification: 'Cat berbasis air, tahan cuaca, warna putih'
    },
    problem: {
      type: 'quality_reject',
      severity: 'high',
      description: '120 unit dari 1.000 dikembalikan karena kualitas cat mengelupas',
      detectedDate: '2025-07-10T08:30:00Z',
      detectedBy: 'Tim Quality Control - Siti Rahayu',
      rootCause: 'Formula cat tidak sesuai standar, kemungkinan batch produksi bermasalah',
      evidence: ['qc_report_001.pdf', 'defect_photos_001.jpg', 'defect_photos_002.jpg', 'lab_test_results.pdf']
    },
    impact: {
      financial: 120000000,
      operational: 'Penundaan proyek finishing gedung kantor baru',
      timeline: 7,
      customerImpact: 'high'
    },
    status: {
      current: 'in_progress',
      assignedTo: 'Budi Procurement Manager',
      priority: 'high',
      sla: '72 jam',
      dueDate: '2025-07-13T17:00:00Z'
    },
    actions: {
      taken: [
        {
          id: 'action-001',
          action: 'Isolasi produk bermasalah',
          performedBy: 'Tim Warehouse',
          performedAt: '2025-07-10T09:00:00Z',
          notes: 'Semua unit dari batch yang sama diisolasi di area karantina'
        },
        {
          id: 'action-002',
          action: 'Kontak vendor untuk klarifikasi',
          performedBy: 'Budi Procurement Manager',
          performedAt: '2025-07-10T10:30:00Z',
          notes: 'Vendor mengakui ada masalah di batch produksi tanggal 1 Juli 2025'
        },
        {
          id: 'action-003',
          action: 'Invoice ditahan sementara',
          performedBy: 'Finance Team',
          performedAt: '2025-07-10T11:00:00Z',
          notes: 'Pembayaran untuk 120 unit bermasalah ditahan hingga resolusi'
        }
      ],
      recommended: [
        {
          id: 'rec-001',
          action: 'Minta penggantian produk',
          type: 'immediate',
          priority: 'high',
          description: 'Vendor mengganti 120 unit dengan batch produksi baru',
          estimatedDuration: '7 hari kerja',
          responsible: 'Vendor + Procurement Team'
        },
        {
          id: 'rec-002',
          action: 'Audit kualitas vendor',
          type: 'short_term',
          priority: 'medium',
          description: 'Lakukan audit sistem QC vendor untuk mencegah masalah serupa',
          estimatedDuration: '2-3 minggu',
          responsible: 'Quality Assurance Team'
        }
      ]
    },
    resolution: {
      isResolved: false
    },
    communications: [
      {
        id: 'comm-001',
        type: 'email',
        direction: 'outbound',
        timestamp: '2025-07-10T10:30:00Z',
        summary: 'Notifikasi masalah kualitas ke vendor',
        details: 'Email resmi menginformasikan penolakan 120 unit cat dengan detail masalah'
      },
      {
        id: 'comm-002',
        type: 'phone',
        direction: 'inbound',
        timestamp: '2025-07-10T14:00:00Z',
        summary: 'Konfirmasi vendor akan melakukan penggantian',
        details: 'Ahmad dari PT Mekar Abadi konfirmasi akan kirim replacement dalam 7 hari'
      }
    ]
  },
  {
    id: 'exc-002',
    poNumber: 'PO-09833',
    vendor: {
      id: 'vendor-002',
      name: 'PT Sinar Paku',
      contact: 'Dewi Kartika',
      email: 'dewi@sinarpaku.co.id',
      phone: '+62-21-4445678',
      rating: 4.2
    },
    item: {
      code: 'BOLT-STD-001',
      name: 'Baut Standar M12',
      category: 'Fasteners',
      specification: 'Baut galvanis M12x50mm, grade 8.8'
    },
    problem: {
      type: 'quantity_mismatch',
      severity: 'medium',
      description: 'Terkirim 480 pcs, PO seharusnya 500 pcs',
      detectedDate: '2025-07-15T14:20:00Z',
      detectedBy: 'Tim Receiving - John Warehouse',
      rootCause: 'Kesalahan counting di warehouse vendor',
      evidence: ['delivery_note_scan.pdf', 'receiving_count_sheet.pdf']
    },
    impact: {
      financial: 5000000,
      operational: 'Kekurangan material untuk assembly line produksi',
      timeline: 2,
      customerImpact: 'low'
    },
    status: {
      current: 'pending',
      assignedTo: 'Linda Purchasing Supervisor',
      priority: 'medium',
      sla: '48 jam',
      dueDate: '2025-07-17T14:20:00Z'
    },
    actions: {
      taken: [
        {
          id: 'action-011',
          action: 'Verifikasi jumlah penerimaan',
          performedBy: 'John Warehouse',
          performedAt: '2025-07-15T14:30:00Z',
          notes: 'Double check counting - confirmed hanya 480 pcs yang diterima'
        }
      ],
      recommended: [
        {
          id: 'rec-011',
          action: 'Klarifikasi dengan vendor',
          type: 'immediate',
          priority: 'medium',
          description: 'Konfirmasi kekurangan 20 pcs dan minta pengiriman sisanya',
          estimatedDuration: '1-2 hari kerja',
          responsible: 'Purchasing Team'
        },
        {
          id: 'rec-012',
          action: 'Sesuaikan pembayaran',
          type: 'immediate',
          priority: 'medium',
          description: 'Bayar sesuai jumlah yang diterima (480 pcs)',
          estimatedDuration: '1 hari kerja',
          responsible: 'Finance Team'
        }
      ]
    },
    resolution: {
      isResolved: false
    },
    communications: []
  }
];

// Analytics data
const exceptionTrendData = [
  { month: 'Jan', quality: 8, quantity: 5, invoice: 3, delivery: 4 },
  { month: 'Feb', quality: 6, quantity: 7, invoice: 2, delivery: 6 },
  { month: 'Mar', quality: 9, quantity: 4, invoice: 5, delivery: 3 },
  { month: 'Apr', quality: 7, quantity: 6, invoice: 4, delivery: 5 },
  { month: 'May', quality: 5, quantity: 8, invoice: 3, delivery: 7 },
  { month: 'Jun', quality: 4, quantity: 3, invoice: 6, delivery: 2 },
  { month: 'Jul', quality: 6, quantity: 5, invoice: 4, delivery: 4 }
];

const resolutionTimeData = [
  { category: 'Quality Reject', avgDays: 5.2, target: 3 },
  { category: 'Quantity Mismatch', avgDays: 1.8, target: 2 },
  { category: 'Invoice Dispute', avgDays: 7.5, target: 5 },
  { category: 'Delivery Delay', avgDays: 3.2, target: 2 }
];

const COLORS = ['#EF4444', '#F59E0B', '#3B82F6', '#10B981', '#8B5CF6'];

export function POExceptionMonitoringDashboard() {
  const [activeTab, setActiveTab] = useState('monitoring');
  const [selectedException, setSelectedException] = useState<string>('');
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [problemTypeFilter, setProblemTypeFilter] = useState('all');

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
      pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      investigating: { label: 'Investigating', className: 'bg-blue-100 text-blue-800', icon: Search },
      vendor_contacted: { label: 'Vendor Contacted', className: 'bg-purple-100 text-purple-800', icon: Phone },
      in_progress: { label: 'In Progress', className: 'bg-orange-100 text-orange-800', icon: Activity },
      resolved: { label: 'Resolved', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      escalated: { label: 'Escalated', className: 'bg-red-100 text-red-800', icon: Flag }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.pending;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getSeverityBadge = (severity: string) => {
    const config = {
      critical: { label: 'Critical', className: 'bg-red-100 text-red-800' },
      high: { label: 'High', className: 'bg-orange-100 text-orange-800' },
      medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-800' },
      low: { label: 'Low', className: 'bg-blue-100 text-blue-800' }
    };
    
    const { label, className } = config[severity as keyof typeof config] || config.medium;
    return <Badge className={className}>{label}</Badge>;
  };

  const getProblemTypeIcon = (type: string) => {
    const icons = {
      quality_reject: XCircle,
      quantity_mismatch: Package,
      invoice_dispute: DollarSign,
      delivery_delay: Truck,
      specification_issue: Shield
    };
    return icons[type as keyof typeof icons] || AlertTriangle;
  };

  const getProblemTypeLabel = (type: string) => {
    const labels = {
      quality_reject: 'Quality Reject',
      quantity_mismatch: 'Quantity Mismatch',
      invoice_dispute: 'Invoice Dispute',
      delivery_delay: 'Delivery Delay',
      specification_issue: 'Specification Issue'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const handleViewDetails = (exceptionId: string) => {
    setSelectedException(exceptionId);
    setShowDetailModal(true);
  };

  const handleTakeAction = (exceptionId: string, actionType: string) => {
    toast.success(`Action "${actionType}" initiated for ${exceptionId}`);
  };

  const handleContactVendor = (vendorContact: string) => {
    toast.info(`Contacting vendor: ${vendorContact}`);
  };

  const filteredExceptions = samplePOExceptions.filter(exception => {
    const matchesSearch = exception.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exception.vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exception.item.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || exception.status.current === statusFilter;
    const matchesSeverity = severityFilter === 'all' || exception.problem.severity === severityFilter;
    const matchesProblemType = problemTypeFilter === 'all' || exception.problem.type === problemTypeFilter;
    
    return matchesSearch && matchesStatus && matchesSeverity && matchesProblemType;
  });

  const selectedExceptionData = samplePOExceptions.find(e => e.id === selectedException);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">PO Exception Monitoring</h2>
          <p className="text-muted-foreground">
            Monitor and resolve purchase order exceptions with real-time tracking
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
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Report Exception
          </Button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <div>
                <div className="text-2xl font-medium">{samplePOExceptions.length}</div>
                <div className="text-sm text-muted-foreground">Total Exceptions</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">
                  {samplePOExceptions.filter(e => e.status.current === 'pending').length}
                </div>
                <div className="text-sm text-muted-foreground">Pending Action</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">
                  {samplePOExceptions.filter(e => e.status.current === 'in_progress').length}
                </div>
                <div className="text-sm text-muted-foreground">In Progress</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Flag className="h-8 w-8 text-red-600" />
              <div>
                <div className="text-2xl font-medium">
                  {samplePOExceptions.filter(e => e.problem.severity === 'critical' || e.problem.severity === 'high').length}
                </div>
                <div className="text-sm text-muted-foreground">High/Critical</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">
                  {formatCurrency(samplePOExceptions.reduce((sum, e) => sum + e.impact.financial, 0) / 1000000)}M
                </div>
                <div className="text-sm text-muted-foreground">Financial Impact</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium">3.8</div>
                <div className="text-sm text-muted-foreground">Avg Resolution Days</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="monitoring">Exception Monitoring</TabsTrigger>
          <TabsTrigger value="analytics">Analytics & Trends</TabsTrigger>
          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
          <TabsTrigger value="reports">Reports & Audit</TabsTrigger>
        </TabsList>

        <TabsContent value="monitoring" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-5 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search PO, Vendor, Item..."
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
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="investigating">Investigating</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="escalated">Escalated</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={severityFilter} onValueChange={setSeverityFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severity</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={problemTypeFilter} onValueChange={setProblemTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Problem Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Problems</SelectItem>
                    <SelectItem value="quality_reject">Quality Reject</SelectItem>
                    <SelectItem value="quantity_mismatch">Quantity Mismatch</SelectItem>
                    <SelectItem value="invoice_dispute">Invoice Dispute</SelectItem>
                    <SelectItem value="delivery_delay">Delivery Delay</SelectItem>
                    <SelectItem value="specification_issue">Specification Issue</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Exception List */}
          <Card>
            <CardHeader>
              <CardTitle>Active PO Exceptions</CardTitle>
              <CardDescription>Monitor and track resolution progress for all PO exceptions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>No</TableHead>
                    <TableHead>PO Number</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Problem</TableHead>
                    <TableHead>Detected Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Impact</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredExceptions.map((exception, index) => {
                    const ProblemIcon = getProblemTypeIcon(exception.problem.type);
                    
                    return (
                      <TableRow key={exception.id} className={exception.problem.severity === 'critical' ? 'bg-red-50' : ''}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell className="font-mono">{exception.poNumber}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{exception.vendor.name}</div>
                            <div className="text-sm text-muted-foreground">{exception.vendor.contact}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-start gap-2">
                            <ProblemIcon className="h-4 w-4 mt-1 text-red-600" />
                            <div>
                              <div className="font-medium">{getProblemTypeLabel(exception.problem.type)}</div>
                              <div className="text-sm text-muted-foreground">{exception.problem.description}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {new Date(exception.problem.detectedDate).toLocaleDateString('id-ID')}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {exception.problem.detectedBy}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(exception.status.current)}</TableCell>
                        <TableCell>{getSeverityBadge(exception.problem.severity)}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium text-red-600">{formatCurrency(exception.impact.financial)}</div>
                            <div className="text-xs text-muted-foreground">{exception.impact.timeline} days delay</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{exception.status.assignedTo}</div>
                          <div className="text-xs text-muted-foreground">Due: {new Date(exception.status.dueDate).toLocaleDateString('id-ID')}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm" onClick={() => handleViewDetails(exception.id)}>
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleContactVendor(exception.vendor.name)}>
                              <Phone className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Exception Trends by Type</CardTitle>
                <CardDescription>Monthly breakdown of different exception types</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={exceptionTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="quality" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="quantity" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="invoice" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="delivery" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resolution Time Performance</CardTitle>
                <CardDescription>Average resolution time vs targets</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={resolutionTimeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="avgDays" fill="#3B82F6" name="Actual Days" />
                    <Bar dataKey="target" fill="#10B981" name="Target Days" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-600" />
                  AI-Powered Recommendations
                </CardTitle>
                <CardDescription>Intelligent suggestions for exception resolution</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg bg-blue-50">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">PO-09812 - Quality Issue</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Based on historical data, quality issues with this vendor type typically resolve in 5-7 days with replacement.
                  </p>
                  <div className="space-y-2">
                    <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700">
                      <CheckSquare className="h-3 w-3 mr-1" />
                      Request Immediate Replacement
                    </Button>
                    <Button variant="outline" size="sm" className="w-full">
                      <Shield className="h-3 w-3 mr-1" />
                      Schedule Vendor Audit
                    </Button>
                  </div>
                </div>

                <div className="p-4 border rounded-lg bg-orange-50">
                  <div className="flex items-center gap-2 mb-2">
                    <Package className="h-4 w-4 text-orange-600" />
                    <span className="font-medium">PO-09833 - Quantity Short</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Quick resolution possible. Similar cases with this vendor resolved within 2 days.
                  </p>
                  <div className="space-y-2">
                    <Button size="sm" className="w-full bg-orange-600 hover:bg-orange-700">
                      <Phone className="h-3 w-3 mr-1" />
                      Contact Vendor Immediately
                    </Button>
                    <Button variant="outline" size="sm" className="w-full">
                      <DollarSign className="h-3 w-3 mr-1" />
                      Adjust Payment to Actual
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Prevention Insights</CardTitle>
                <CardDescription>Proactive measures to prevent future exceptions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-4 w-4 text-yellow-600" />
                    <span className="font-medium">Vendor Performance Pattern</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    PT Mekar Abadi shows quality issues every 3-4 months. Consider quarterly quality audits.
                  </p>
                </div>

                <div className="p-3 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-green-600" />
                    <span className="font-medium">Process Improvement</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Implement pre-delivery inspections for high-value orders (&gt;100M IDR).
                  </p>
                </div>

                <div className="p-3 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">Contract Enhancement</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Add penalty clauses for quality issues and quantity discrepancies in new contracts.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Exception Report</CardTitle>
                <CardDescription>Comprehensive monthly analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <FileText className="h-12 w-12 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg font-medium">July 2025</div>
                  <div className="text-sm text-muted-foreground">Exception Analysis</div>
                </div>
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download Report
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vendor Performance Summary</CardTitle>
                <CardDescription>Exception rate by vendor</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <Building2 className="h-12 w-12 text-purple-600 mx-auto mb-2" />
                  <div className="text-lg font-medium">25 Vendors</div>
                  <div className="text-sm text-muted-foreground">Performance Analysis</div>
                </div>
                <Button className="w-full">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Audit Trail Export</CardTitle>
                <CardDescription>Complete exception audit log</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <History className="h-12 w-12 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-medium">Full Audit</div>
                  <div className="text-sm text-muted-foreground">All Activities</div>
                </div>
                <Button className="w-full">
                  <Archive className="h-4 w-4 mr-2" />
                  Export Audit Log
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Exception Detail Modal */}
      {showDetailModal && selectedExceptionData && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl max-h-[95vh] overflow-y-auto">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    Exception Details - {selectedExceptionData.poNumber}
                  </CardTitle>
                  <CardDescription>
                    Comprehensive view of exception details and resolution progress
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={() => setShowDetailModal(false)}>
                  <XCircle className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
              {/* Problem Summary */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-medium">Problem Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Problem Type:</span>
                      <span className="font-medium">{getProblemTypeLabel(selectedExceptionData.problem.type)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Severity:</span>
                      {getSeverityBadge(selectedExceptionData.problem.severity)}
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Detected By:</span>
                      <span className="font-medium">{selectedExceptionData.problem.detectedBy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Detected Date:</span>
                      <span className="font-medium">
                        {new Date(selectedExceptionData.problem.detectedDate).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium">Impact Assessment</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Financial Impact:</span>
                      <span className="font-medium text-red-600">{formatCurrency(selectedExceptionData.impact.financial)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Timeline Delay:</span>
                      <span className="font-medium">{selectedExceptionData.impact.timeline} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Customer Impact:</span>
                      <Badge className={selectedExceptionData.impact.customerImpact === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}>
                        {selectedExceptionData.impact.customerImpact}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions Taken */}
              <div className="space-y-4">
                <h3 className="font-medium">Actions Taken</h3>
                <div className="space-y-3">
                  {selectedExceptionData.actions.taken.map((action) => (
                    <div key={action.id} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium">{action.action}</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(action.performedAt).toLocaleString('id-ID')}
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground">{action.notes}</div>
                      <div className="text-xs text-muted-foreground mt-1">By: {action.performedBy}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Actions */}
              <div className="space-y-4">
                <h3 className="font-medium">Recommended Next Actions</h3>
                <div className="space-y-3">
                  {selectedExceptionData.actions.recommended.map((rec) => (
                    <div key={rec.id} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium">{rec.action}</span>
                        <Badge className={rec.priority === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}>
                          {rec.priority} priority
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground mb-2">{rec.description}</div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Duration: {rec.estimatedDuration}</span>
                        <span>Responsible: {rec.responsible}</span>
                      </div>
                      <Button size="sm" className="mt-2" onClick={() => handleTakeAction(selectedExceptionData.id, rec.action)}>
                        <CheckSquare className="h-3 w-3 mr-1" />
                        Execute Action
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}