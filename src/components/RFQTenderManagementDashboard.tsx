import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  Search,
  Filter,
  Eye,
  Edit,
  Plus,
  FileText,
  Download,
  Send,
  Clock,
  Users,
  DollarSign,
  TrendingUp,
  Calendar,
  Building2,
  AlertCircle,
  CheckCircle,
  XCircle,
  Mail,
  MessageSquare,
  Paperclip,
  Target,
  Award,
  Gavel,
  ShoppingCart,
  Truck,
  Factory,
  Monitor,
  Fuel,
  Briefcase,
  Settings,
  Bell,
  BarChart3
} from 'lucide-react';
import { toast } from 'sonner';

// Types for RFQ & Tender Management
interface RFQTender {
  id: string;
  rfqNumber: string;
  title: string;
  description: string;
  category: string;
  method: 'RFQ' | 'RFP' | 'Tender Terbuka' | 'e-Bidding';
  status: 'Draft' | 'Open' | 'Evaluasi' | 'Awarded' | 'Closed' | 'Cancelled';
  estimatedValue: number;
  department: string;
  requestedBy: string;
  createdDate: string;
  publishDate: string;
  deadline: string;
  invitedVendors: string[];
  receivedProposals: number;
  evaluationStatus: 'Belum Dibuka' | 'Sedang Evaluasi' | 'Selesai';
  documents: string[];
  technicalSpecs: string;
  budget: number;
  urgency: 'Low' | 'Medium' | 'High';
}

interface Vendor {
  id: string;
  name: string;
  email: string;
  status: 'Invited' | 'Submitted' | 'Pending' | 'Declined';
  submissionDate?: string;
  proposalValue?: number;
}

interface RFQDetail extends RFQTender {
  vendors: Vendor[];
  chatHistory: Array<{
    id: string;
    sender: string;
    message: string;
    timestamp: string;
    type: 'message' | 'document' | 'clarification';
  }>;
  evaluationCriteria: Array<{
    criteria: string;
    weight: number;
    type: 'technical' | 'commercial';
  }>;
}

// Sample RFQ/Tender data with the 3 requested examples
const sampleRFQData: RFQTender[] = [
  {
    id: 'rfq-001',
    rfqNumber: 'RFQ-2024-013',
    title: 'Supply Bahan Bakar Industri',
    description: 'Pengadaan bahan bakar untuk operasional plant dan equipment selama 12 bulan',
    category: 'Fuel & Energy',
    method: 'RFQ',
    status: 'Open',
    estimatedValue: 820000000,
    department: 'Operations',
    requestedBy: 'Plant Manager',
    createdDate: '2024-07-15',
    publishDate: '2024-07-18',
    deadline: '2025-07-28',
    invitedVendors: ['Pertamina', 'Shell Indonesia', 'Total E&P', 'Chevron', 'BP Indonesia'],
    receivedProposals: 3,
    evaluationStatus: 'Belum Dibuka',
    documents: ['TOR_FuelSupply.pdf', 'TechnicalSpecs.pdf', 'ContractDraft.pdf'],
    technicalSpecs: 'RON 92, delivery schedule: weekly, storage tank capacity: 50,000L',
    budget: 850000000,
    urgency: 'High'
  },
  {
    id: 'rfq-002', 
    rfqNumber: 'RFQ-2024-014',
    title: 'Jasa Cleaning Service untuk Plant & Kantor',
    description: 'Layanan pembersihan komprehensif untuk area produksi, kantor, toilet, dan gudang',
    category: 'Services',
    method: 'RFP',
    status: 'Evaluasi',
    estimatedValue: 95000000,
    department: 'Facility Management',
    requestedBy: 'Facility Manager',
    createdDate: '2024-07-10',
    publishDate: '2024-07-12',
    deadline: '2025-07-31',
    invitedVendors: ['ISS Indonesia', 'Integra Cleaning', 'Multi Bintang'],
    receivedProposals: 3,
    evaluationStatus: 'Sedang Evaluasi',
    documents: ['ServiceScope.pdf', 'AreaLayout.pdf', 'QualityStandards.pdf'],
    technicalSpecs: 'Area coverage: 5,000 sqm production, 2,000 sqm office, daily cleaning schedule',
    budget: 100000000,
    urgency: 'Medium'
  },
  {
    id: 'rfq-003',
    rfqNumber: 'RFQ-2024-015', 
    title: 'Pengadaan 20 Unit Laptop Bisnis',
    description: 'Procurement laptop untuk kebutuhan staff kantor dan mobile working',
    category: 'IT Equipment',
    method: 'e-Bidding',
    status: 'Draft',
    estimatedValue: 150000000,
    department: 'IT',
    requestedBy: 'IT Manager',
    createdDate: '2024-07-20',
    publishDate: '2024-07-25',
    deadline: '2025-08-01',
    invitedVendors: ['Datascrip', 'Bhinneka', 'JakartaNotebook', 'Tokopedia B2B'],
    receivedProposals: 0,
    evaluationStatus: 'Belum Dibuka',
    documents: ['TechnicalRequirements.pdf', 'UserSpecifications.pdf'],
    technicalSpecs: 'Intel i7 Gen 12, RAM 16GB DDR4, SSD 512GB, Windows 11 Pro, 3 years warranty',
    budget: 160000000,
    urgency: 'Low'
  },
  {
    id: 'rfq-004',
    rfqNumber: 'RFQ-2024-016',
    title: 'Spare Parts Maintenance Equipment',
    description: 'Pengadaan spare parts untuk maintenance rutin machinery',
    category: 'Spare Parts',
    method: 'RFQ',
    status: 'Open',
    estimatedValue: 45000000,
    department: 'Maintenance',
    requestedBy: 'Maintenance Supervisor',
    createdDate: '2024-07-22',
    publishDate: '2024-07-24',
    deadline: '2025-08-05',
    invitedVendors: ['PT Bearing Indo', 'Sumitomo Indonesia', 'SKF Indonesia'],
    receivedProposals: 1,
    evaluationStatus: 'Belum Dibuka',
    documents: ['PartsList.pdf', 'Specifications.pdf'],
    technicalSpecs: 'Original equipment manufacturer (OEM) parts, 1 year warranty minimum',
    budget: 50000000,
    urgency: 'Medium'
  },
  {
    id: 'rfq-005',
    rfqNumber: 'RFQ-2024-017',
    title: 'Security Services Contract',
    description: 'Layanan keamanan 24/7 untuk plant dan office complex',
    category: 'Security Services',
    method: 'RFP',
    status: 'Awarded',
    estimatedValue: 180000000,
    department: 'Security',
    requestedBy: 'Security Manager',
    createdDate: '2024-06-15',
    publishDate: '2024-06-20',
    deadline: '2024-07-15',
    invitedVendors: ['Securindo', 'Putra Tidar Perkasa', 'Karyagunajaya Garda Bangsa'],
    receivedProposals: 3,
    evaluationStatus: 'Selesai',
    documents: ['SecurityScope.pdf', 'SiteLayout.pdf', 'ContractTerms.pdf'],
    technicalSpecs: '24/7 coverage, 12 security officers, CCTV monitoring, patrol schedule',
    budget: 200000000,
    urgency: 'High'
  }
];

// Sample vendor database
const sampleVendors = [
  { id: '1', name: 'Pertamina', category: 'Fuel & Energy' },
  { id: '2', name: 'Shell Indonesia', category: 'Fuel & Energy' },
  { id: '3', name: 'ISS Indonesia', category: 'Services' },
  { id: '4', name: 'Datascrip', category: 'IT Equipment' },
  { id: '5', name: 'PT Bearing Indo', category: 'Spare Parts' },
  { id: '6', name: 'Bhinneka', category: 'IT Equipment' },
  { id: '7', name: 'Integra Cleaning', category: 'Services' },
  { id: '8', name: 'Securindo', category: 'Security Services' },
  { id: '9', name: 'Total E&P', category: 'Fuel & Energy' },
  { id: '10', name: 'Multi Bintang', category: 'Services' }
];

// Chart data
const statusChartData = [
  { name: 'Open', value: 2, color: '#3B82F6' },
  { name: 'Evaluasi', value: 1, color: '#F59E0B' },
  { name: 'Draft', value: 1, color: '#6B7280' },
  { name: 'Awarded', value: 1, color: '#10B981' }
];

const categoryChartData = [
  { category: 'Fuel & Energy', count: 1, value: 820000000 },
  { category: 'Services', count: 2, value: 275000000 },
  { category: 'IT Equipment', count: 1, value: 150000000 },
  { category: 'Spare Parts', count: 1, value: 45000000 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function RFQTenderManagementDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showRFQDetail, setShowRFQDetail] = useState(false);
  const [selectedRFQ, setSelectedRFQ] = useState<RFQTender | null>(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showVendorModal, setShowVendorModal] = useState(false);

  // New RFQ form state
  const [newRFQ, setNewRFQ] = useState({
    title: '',
    description: '',
    category: '',
    method: 'RFQ',
    department: '',
    budget: '',
    deadline: '',
    technicalSpecs: '',
    selectedVendors: [] as string[]
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getStatusBadge = (status: string) => {
    const config = {
      'Draft': { className: 'bg-gray-100 text-gray-800', icon: Edit },
      'Open': { className: 'bg-blue-100 text-blue-800', icon: Eye },
      'Evaluasi': { className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      'Awarded': { className: 'bg-green-100 text-green-800', icon: Award },
      'Closed': { className: 'bg-gray-100 text-gray-800', icon: XCircle },
      'Cancelled': { className: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const { className, icon: Icon } = config[status as keyof typeof config] || config.Draft;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {status}
      </Badge>
    );
  };

  const getUrgencyBadge = (urgency: string) => {
    const config = {
      'Low': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800', 
      'High': 'bg-red-100 text-red-800'
    };
    return <Badge className={config[urgency as keyof typeof config]}>{urgency}</Badge>;
  };

  const getMethodBadge = (method: string) => {
    const config = {
      'RFQ': 'bg-blue-100 text-blue-800',
      'RFP': 'bg-purple-100 text-purple-800',
      'Tender Terbuka': 'bg-green-100 text-green-800',
      'e-Bidding': 'bg-orange-100 text-orange-800'
    };
    return <Badge className={config[method as keyof typeof config]}>{method}</Badge>;
  };

  const filteredRFQs = sampleRFQData.filter(rfq => {
    const matchesSearch = rfq.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rfq.rfqNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rfq.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = departmentFilter === 'all' || rfq.department === departmentFilter;
    const matchesStatus = statusFilter === 'all' || rfq.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || rfq.category === categoryFilter;
    
    return matchesSearch && matchesDepartment && matchesStatus && matchesCategory;
  });

  const handleViewRFQ = (rfq: RFQTender) => {
    setSelectedRFQ(rfq);
    setShowRFQDetail(true);
  };

  const handleCreateRFQ = () => {
    setShowCreateForm(true);
  };

  const handleSubmitRFQ = () => {
    // Simulate RFQ creation
    toast.success('RFQ created successfully!', {
      description: `${newRFQ.title} has been created and will be published after review.`
    });
    setShowCreateForm(false);
    setNewRFQ({
      title: '',
      description: '',
      category: '',
      method: 'RFQ',
      department: '',
      budget: '',
      deadline: '',
      technicalSpecs: '',
      selectedVendors: []
    });
  };

  const handleVendorSelection = (vendorId: string) => {
    setNewRFQ(prev => ({
      ...prev,
      selectedVendors: prev.selectedVendors.includes(vendorId)
        ? prev.selectedVendors.filter(id => id !== vendorId)
        : [...prev.selectedVendors, vendorId]
    }));
  };

  // Calculate overview statistics
  const overviewStats = {
    totalRFQs: sampleRFQData.length,
    activeRFQs: sampleRFQData.filter(rfq => rfq.status === 'Open').length,
    draftRFQs: sampleRFQData.filter(rfq => rfq.status === 'Draft').length,
    inEvaluation: sampleRFQData.filter(rfq => rfq.status === 'Evaluasi').length,
    totalValue: sampleRFQData.reduce((sum, rfq) => sum + rfq.estimatedValue, 0),
    avgResponseRate: 75, // Calculated from proposals received
    nearestDeadline: sampleRFQData.find(rfq => rfq.status === 'Open')?.deadline || 'N/A'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">RFQ & Tender Management</h2>
          <p className="text-muted-foreground">
            Manage RFQ creation, vendor responses, and tender evaluation processes
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Reports
          </Button>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          <Button onClick={handleCreateRFQ}>
            <Plus className="h-4 w-4 mr-2" />
            Create New RFQ
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="active-rfq">Active RFQ/Tender</TabsTrigger>
          <TabsTrigger value="evaluation">Evaluation</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Overview Statistics */}
          <div className="grid grid-cols-6 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total RFQs</p>
                    <p className="text-2xl font-medium">{overviewStats.totalRFQs}</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active RFQs</p>
                    <p className="text-2xl font-medium text-blue-600">{overviewStats.activeRFQs}</p>
                  </div>
                  <Eye className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">In Evaluation</p>
                    <p className="text-2xl font-medium text-yellow-600">{overviewStats.inEvaluation}</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Drafts</p>
                    <p className="text-2xl font-medium text-gray-600">{overviewStats.draftRFQs}</p>
                  </div>
                  <Edit className="h-8 w-8 text-gray-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Value</p>
                    <p className="text-lg font-medium text-green-600">
                      {formatCurrency(overviewStats.totalValue)}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Response Rate</p>
                    <p className="text-2xl font-medium text-purple-600">{overviewStats.avgResponseRate}%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Deadlines Alert */}
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <AlertCircle className="h-8 w-8 text-orange-600" />
                <div className="flex-1">
                  <h4 className="font-medium text-orange-900">Upcoming Deadlines</h4>
                  <p className="text-sm text-orange-700">
                    RFQ-2024-013 (Supply Bahan Bakar) deadline: 28 Jul 2025 - 3 vendor responses received
                  </p>
                </div>
                <Button variant="outline" size="sm" className="text-orange-700 border-orange-300">
                  <Bell className="h-3 w-3 mr-1" />
                  Set Reminder
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Charts Section */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>RFQ Status Distribution</CardTitle>
                <CardDescription>Overview of current RFQ statuses</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusChartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Category Value Distribution</CardTitle>
                <CardDescription>RFQ value by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={categoryChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                    <YAxis tickFormatter={(value) => formatCurrency(value / 1000000) + 'M'} />
                    <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Value']} />
                    <Bar dataKey="value" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="active-rfq" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-5 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search RFQ, title, description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Facility Management">Facility Management</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                    <SelectItem value="Security">Security</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="Evaluasi">Evaluasi</SelectItem>
                    <SelectItem value="Awarded">Awarded</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Fuel & Energy">Fuel & Energy</SelectItem>
                    <SelectItem value="Services">Services</SelectItem>
                    <SelectItem value="IT Equipment">IT Equipment</SelectItem>
                    <SelectItem value="Spare Parts">Spare Parts</SelectItem>
                    <SelectItem value="Security Services">Security Services</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* RFQ/Tender Active List Table */}
          <Card>
            <CardHeader>
              <CardTitle>Active RFQ/Tender List</CardTitle>
              <CardDescription>
                Comprehensive list of all RFQs and tenders with current status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>RFQ No</TableHead>
                    <TableHead>Deskripsi</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Deadline</TableHead>
                    <TableHead>Vendor Diundang</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Estimasi Nilai</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRFQs.map((rfq) => (
                    <TableRow key={rfq.id}>
                      <TableCell className="font-mono font-medium">{rfq.rfqNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{rfq.title}</div>
                          <div className="text-sm text-muted-foreground">{rfq.category}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getMethodBadge(rfq.method)}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{formatDate(rfq.deadline)}</div>
                          <div className="text-sm text-muted-foreground">
                            {getUrgencyBadge(rfq.urgency)}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{rfq.invitedVendors.length} Vendor</div>
                          <div className="text-sm text-muted-foreground">
                            {rfq.receivedProposals} responses
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(rfq.status)}</TableCell>
                      <TableCell className="font-medium text-green-600">
                        {formatCurrency(rfq.estimatedValue)}
                      </TableCell>
                      <TableCell>{rfq.department}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewRFQ(rfq)}
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                          {rfq.status === 'Draft' && (
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="evaluation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>RFQ Evaluation Status</CardTitle>
              <CardDescription>Track evaluation progress for all active RFQs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredRFQs.filter(rfq => rfq.status === 'Evaluasi' || rfq.receivedProposals > 0).map((rfq) => (
                  <Card key={rfq.id} className="border-l-4 border-l-blue-500">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{rfq.title}</h4>
                          <p className="text-sm text-muted-foreground">{rfq.rfqNumber} • {rfq.department}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground">Proposals Received</div>
                            <div className="font-medium">{rfq.receivedProposals} / {rfq.invitedVendors.length}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground">Evaluation Status</div>
                            <Badge className={
                              rfq.evaluationStatus === 'Selesai' ? 'bg-green-100 text-green-800' :
                              rfq.evaluationStatus === 'Sedang Evaluasi' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }>
                              {rfq.evaluationStatus}
                            </Badge>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => handleViewRFQ(rfq)}>
                            <Eye className="h-3 w-3 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </div>
                      <div className="mt-3">
                        <Progress 
                          value={(rfq.receivedProposals / rfq.invitedVendors.length) * 100} 
                          className="h-2"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>RFQ Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators for RFQ management</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-green-600">75%</div>
                    <div className="text-sm text-muted-foreground">Avg Response Rate</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-blue-600">5.2</div>
                    <div className="text-sm text-muted-foreground">Days Avg Response Time</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-purple-600">92%</div>
                    <div className="text-sm text-muted-foreground">Completion Rate</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-orange-600">2.8</div>
                    <div className="text-sm text-muted-foreground">Avg Vendors per RFQ</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly RFQ Trend</CardTitle>
                <CardDescription>RFQ creation and completion trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={[
                    { month: 'Jan', created: 8, completed: 6 },
                    { month: 'Feb', created: 12, completed: 10 },
                    { month: 'Mar', created: 15, completed: 14 },
                    { month: 'Apr', created: 10, completed: 12 },
                    { month: 'May', created: 18, completed: 15 },
                    { month: 'Jun', created: 14, completed: 16 },
                    { month: 'Jul', created: 5, completed: 8 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="created" stroke="#3B82F6" name="Created" />
                    <Line type="monotone" dataKey="completed" stroke="#10B981" name="Completed" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* RFQ Detail Modal */}
      <Dialog open={showRFQDetail} onOpenChange={setShowRFQDetail}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {selectedRFQ?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedRFQ?.rfqNumber} • {selectedRFQ?.department} • {selectedRFQ && formatDate(selectedRFQ.deadline)}
            </DialogDescription>
          </DialogHeader>
          
          {selectedRFQ && (
            <div className="space-y-6">
              {/* RFQ Header Info */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Status & Method</h4>
                  <div className="space-y-2">
                    {getStatusBadge(selectedRFQ.status)}
                    {getMethodBadge(selectedRFQ.method)}
                    {getUrgencyBadge(selectedRFQ.urgency)}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Financial Information</h4>
                  <div className="space-y-1">
                    <div className="text-sm">Budget: {formatCurrency(selectedRFQ.budget)}</div>
                    <div className="text-sm">Estimated: {formatCurrency(selectedRFQ.estimatedValue)}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Timeline</h4>
                  <div className="space-y-1">
                    <div className="text-sm">Published: {formatDate(selectedRFQ.publishDate)}</div>
                    <div className="text-sm">Deadline: {formatDate(selectedRFQ.deadline)}</div>
                  </div>
                </div>
              </div>

              {/* Description & Technical Specs */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{selectedRFQ.description}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Technical Specifications</h4>
                  <p className="text-sm text-muted-foreground">{selectedRFQ.technicalSpecs}</p>
                </div>
              </div>

              {/* Documents */}
              <div>
                <h4 className="font-medium mb-2">Documents</h4>
                <div className="grid grid-cols-3 gap-2">
                  {selectedRFQ.documents.map((doc, index) => (
                    <Button key={index} variant="outline" size="sm" className="justify-start">
                      <Paperclip className="h-3 w-3 mr-2" />
                      {doc}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Invited Vendors */}
              <div>
                <h4 className="font-medium mb-2">Invited Vendors ({selectedRFQ.invitedVendors.length})</h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedRFQ.invitedVendors.map((vendor, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded">
                      <span className="text-sm">{vendor}</span>
                      <Badge className="bg-green-100 text-green-800">Invited</Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Proposals Status */}
              <div>
                <h4 className="font-medium mb-2">Proposal Status</h4>
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span>Proposals Received</span>
                    <span className="font-medium">{selectedRFQ.receivedProposals} / {selectedRFQ.invitedVendors.length}</span>
                  </div>
                  <Progress 
                    value={(selectedRFQ.receivedProposals / selectedRFQ.invitedVendors.length) * 100} 
                    className="mt-2"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button variant="outline">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message to Vendors
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Documents
                </Button>
                {selectedRFQ.status === 'Open' && (
                  <Button>
                    <Gavel className="h-4 w-4 mr-2" />
                    Start Evaluation
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create New RFQ Modal */}
      <Dialog open={showCreateForm} onOpenChange={setShowCreateForm}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create New RFQ/Tender
            </DialogTitle>
            <DialogDescription>
              Create a new Request for Quotation or tender with comprehensive specifications
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">RFQ Title *</label>
                <Input
                  placeholder="Enter RFQ title"
                  value={newRFQ.title}
                  onChange={(e) => setNewRFQ(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Method *</label>
                <Select value={newRFQ.method} onValueChange={(value) => setNewRFQ(prev => ({ ...prev, method: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="RFQ">RFQ - Request for Quotation</SelectItem>
                    <SelectItem value="RFP">RFP - Request for Proposal</SelectItem>
                    <SelectItem value="Tender Terbuka">Tender Terbuka</SelectItem>
                    <SelectItem value="e-Bidding">e-Bidding</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Description *</label>
              <Textarea
                placeholder="Detailed description of the RFQ requirements"
                value={newRFQ.description}
                onChange={(e) => setNewRFQ(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Category *</label>
                <Select value={newRFQ.category} onValueChange={(value) => setNewRFQ(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Fuel & Energy">Fuel & Energy</SelectItem>
                    <SelectItem value="Services">Services</SelectItem>
                    <SelectItem value="IT Equipment">IT Equipment</SelectItem>
                    <SelectItem value="Spare Parts">Spare Parts</SelectItem>
                    <SelectItem value="Security Services">Security Services</SelectItem>
                    <SelectItem value="Office Supplies">Office Supplies</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Department *</label>
                <Select value={newRFQ.department} onValueChange={(value) => setNewRFQ(prev => ({ ...prev, department: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Operations">Operations</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Facility Management">Facility Management</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                    <SelectItem value="Security">Security</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Budget Estimation (IDR) *</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={newRFQ.budget}
                  onChange={(e) => setNewRFQ(prev => ({ ...prev, budget: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Submission Deadline *</label>
                <Input
                  type="date"
                  value={newRFQ.deadline}
                  onChange={(e) => setNewRFQ(prev => ({ ...prev, deadline: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Technical Specifications</label>
              <Textarea
                placeholder="Detailed technical requirements and specifications"
                value={newRFQ.technicalSpecs}
                onChange={(e) => setNewRFQ(prev => ({ ...prev, technicalSpecs: e.target.value }))}
                rows={4}
              />
            </div>

            {/* Vendor Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium">Invite Vendors</label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowVendorModal(true)}
                >
                  <Users className="h-3 w-3 mr-1" />
                  Select Vendors
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">
                {newRFQ.selectedVendors.length} vendors selected
              </div>
            </div>

            {/* Document Checklist */}
            <div>
              <label className="text-sm font-medium mb-3 block">Required Documents</label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="tor" />
                  <label htmlFor="tor" className="text-sm">Terms of Reference (ToR)</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="specs" />
                  <label htmlFor="specs" className="text-sm">Technical Specifications</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="contract" />
                  <label htmlFor="contract" className="text-sm">Draft Contract</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="drawings" />
                  <label htmlFor="drawings" className="text-sm">Technical Drawings/Images</label>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
              <Button variant="outline">
                Save as Draft
              </Button>
              <Button onClick={handleSubmitRFQ}>
                Create & Publish RFQ
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Vendor Selection Modal */}
      <Dialog open={showVendorModal} onOpenChange={setShowVendorModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Select Vendors to Invite</DialogTitle>
            <DialogDescription>
              Choose vendors from your approved vendor database
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <Input placeholder="Search vendors..." />
            <div className="max-h-60 overflow-y-auto space-y-2">
              {sampleVendors.map((vendor) => (
                <div key={vendor.id} className="flex items-center justify-between p-3 border rounded">
                  <div>
                    <div className="font-medium">{vendor.name}</div>
                    <div className="text-sm text-muted-foreground">{vendor.category}</div>
                  </div>
                  <Checkbox
                    checked={newRFQ.selectedVendors.includes(vendor.id)}
                    onCheckedChange={() => handleVendorSelection(vendor.id)}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowVendorModal(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowVendorModal(false)}>
                Confirm Selection ({newRFQ.selectedVendors.length})
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}