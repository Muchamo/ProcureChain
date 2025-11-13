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
  BarChart3,
  Package,
  Globe,
  MapPin,
  Phone,
  Star,
  ThumbsUp,
  Zap,
  Layers,
  Loader2,
  ExternalLink,
  Upload
} from 'lucide-react';
import { toast } from 'sonner';

// Types for RFX Management
interface RFXItem {
  id: string;
  rfxNumber: string;
  title: string;
  type: 'RFI' | 'RFQ' | 'RFP' | 'Tender';
  category: string;
  status: 'Draft' | 'Published' | 'Active' | 'Closed' | 'Cancelled';
  department: string;
  requestedBy: string;
  createdDate: string;
  publishDate?: string;
  deadline?: string;
  estimatedValue: number;
  invitedVendors: number;
  receivedResponses: number;
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
}

interface VendorResponse {
  id: string;
  rfxId: string;
  vendorName: string;
  submissionDate: string;
  status: 'Submitted' | 'Under Review' | 'Shortlisted' | 'Rejected';
  technicalScore?: number;
  commercialScore?: number;
  totalScore?: number;
  proposedValue: number;
  documents: string[];
}

// Sample RFX data
const sampleRFXData: RFXItem[] = [
  {
    id: 'rfx-001',
    rfxNumber: 'RFX-2025-001',
    title: 'IT Infrastructure Upgrade - Server Hardware',
    type: 'RFQ',
    category: 'IT Equipment',
    status: 'Active',
    department: 'IT',
    requestedBy: 'IT Manager',
    createdDate: '2025-01-20',
    publishDate: '2025-01-22',
    deadline: '2025-02-05',
    estimatedValue: 500000000,
    invitedVendors: 5,
    receivedResponses: 3,
    description: 'Procurement of server hardware for data center expansion',
    priority: 'High'
  },
  {
    id: 'rfx-002',
    rfxNumber: 'RFX-2025-002',
    title: 'Annual Office Supplies Contract',
    type: 'RFP',
    category: 'Office Supplies',
    status: 'Published',
    department: 'Procurement',
    requestedBy: 'Procurement Manager',
    createdDate: '2025-01-18',
    publishDate: '2025-01-20',
    deadline: '2025-02-10',
    estimatedValue: 150000000,
    invitedVendors: 4,
    receivedResponses: 1,
    description: 'Annual contract for office supplies and stationery',
    priority: 'Medium'
  },
  {
    id: 'rfx-003',
    rfxNumber: 'RFX-2025-003',
    title: 'Manufacturing Equipment Information Request',
    type: 'RFI',
    category: 'Manufacturing',
    status: 'Active',
    department: 'Production',
    requestedBy: 'Production Manager',
    createdDate: '2025-01-15',
    publishDate: '2025-01-17',
    deadline: '2025-01-30',
    estimatedValue: 0,
    invitedVendors: 8,
    receivedResponses: 5,
    description: 'Information gathering for potential manufacturing equipment upgrade',
    priority: 'Medium'
  },
  {
    id: 'rfx-004',
    rfxNumber: 'RFX-2025-004',
    title: 'Logistics and Transportation Services',
    type: 'Tender',
    category: 'Services',
    status: 'Draft',
    department: 'Logistics',
    requestedBy: 'Logistics Coordinator',
    createdDate: '2025-01-25',
    estimatedValue: 800000000,
    invitedVendors: 0,
    receivedResponses: 0,
    description: 'Comprehensive logistics and transportation services for nationwide operations',
    priority: 'Critical'
  },
  {
    id: 'rfx-005',
    rfxNumber: 'RFX-2024-089',
    title: 'Security Services Contract',
    type: 'RFP',
    category: 'Security',
    status: 'Closed',
    department: 'Security',
    requestedBy: 'Security Manager',
    createdDate: '2024-12-15',
    publishDate: '2024-12-18',
    deadline: '2025-01-15',
    estimatedValue: 300000000,
    invitedVendors: 6,
    receivedResponses: 6,
    description: '24/7 security services for all company facilities',
    priority: 'High'
  }
];

// Sample vendor database
const sampleVendors = [
  { id: '1', name: 'PT Tech Solutions Indonesia', category: 'IT Equipment', rating: 4.8 },
  { id: '2', name: 'CV Digital Systems', category: 'IT Equipment', rating: 4.5 },
  { id: '3', name: 'PT Office Plus', category: 'Office Supplies', rating: 4.2 },
  { id: '4', name: 'CV Stationary Pro', category: 'Office Supplies', rating: 4.0 },
  { id: '5', name: 'PT Manufacturing Solutions', category: 'Manufacturing', rating: 4.7 },
  { id: '6', name: 'CV Industrial Equipment', category: 'Manufacturing', rating: 4.3 },
  { id: '7', name: 'PT Logistics Express', category: 'Services', rating: 4.6 },
  { id: '8', name: 'CV Transport Pro', category: 'Services', rating: 4.1 },
  { id: '9', name: 'PT Security Guard', category: 'Security', rating: 4.4 },
  { id: '10', name: 'CV Safety First', category: 'Security', rating: 4.2 }
];

// Sample vendor responses
const sampleVendorResponses: VendorResponse[] = [
  {
    id: 'resp-001',
    rfxId: 'rfx-001',
    vendorName: 'PT Tech Solutions Indonesia',
    submissionDate: '2025-01-28',
    status: 'Submitted',
    technicalScore: 85,
    commercialScore: 78,
    totalScore: 82,
    proposedValue: 480000000,
    documents: ['Technical_Proposal.pdf', 'Commercial_Proposal.pdf', 'Company_Profile.pdf']
  },
  {
    id: 'resp-002',
    rfxId: 'rfx-001',
    vendorName: 'CV Digital Systems',
    submissionDate: '2025-01-29',
    status: 'Under Review',
    proposedValue: 520000000,
    documents: ['Proposal.pdf', 'Price_List.xlsx']
  },
  {
    id: 'resp-003',
    rfxId: 'rfx-002',
    vendorName: 'PT Office Plus',
    submissionDate: '2025-01-25',
    status: 'Shortlisted',
    technicalScore: 90,
    commercialScore: 85,
    totalScore: 88,
    proposedValue: 140000000,
    documents: ['Annual_Contract_Proposal.pdf', 'Product_Catalog.pdf']
  }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function SourcingRFxDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [showNewRFXForm, setShowNewRFXForm] = useState(false);
  const [showRFXDetail, setShowRFXDetail] = useState(false);
  const [selectedRFX, setSelectedRFX] = useState<RFXItem | null>(null);
  const [showVendorSelection, setShowVendorSelection] = useState(false);
  const [isCreatingRFX, setIsCreatingRFX] = useState(false);

  // New RFX form state
  const [newRFX, setNewRFX] = useState({
    title: '',
    type: 'RFQ',
    category: '',
    department: '',
    priority: 'Medium',
    estimatedValue: '',
    deadline: '',
    description: '',
    technicalRequirements: '',
    commercialRequirements: '',
    evaluationCriteria: '',
    selectedVendors: [] as string[],
    attachments: [] as string[]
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
      'Published': { className: 'bg-blue-100 text-blue-800', icon: Send },
      'Active': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
      'Closed': { className: 'bg-purple-100 text-purple-800', icon: Award },
      'Cancelled': { className: 'bg-red-100 text-red-800', icon: XCircle },
      'Submitted': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
      'Under Review': { className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      'Shortlisted': { className: 'bg-blue-100 text-blue-800', icon: Star },
      'Rejected': { className: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const { className, icon: Icon } = config[status as keyof typeof config] || config.Draft;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {status}
      </Badge>
    );
  };

  const getTypeBadge = (type: string) => {
    const config = {
      'RFI': 'bg-blue-100 text-blue-800',
      'RFQ': 'bg-green-100 text-green-800',
      'RFP': 'bg-purple-100 text-purple-800',
      'Tender': 'bg-orange-100 text-orange-800'
    };
    return <Badge className={config[type as keyof typeof config]}>{type}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const config = {
      'Low': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-orange-100 text-orange-800',
      'Critical': 'bg-red-100 text-red-800'
    };
    return <Badge className={config[priority as keyof typeof config]}>{priority}</Badge>;
  };

  const filteredRFXs = sampleRFXData.filter(rfx => {
    const matchesSearch = rfx.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rfx.rfxNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rfx.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'all' || rfx.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || rfx.status === statusFilter;
    const matchesDepartment = departmentFilter === 'all' || rfx.department === departmentFilter;
    
    return matchesSearch && matchesType && matchesStatus && matchesDepartment;
  });

  const handleCreateNewRFX = () => {
    setShowNewRFXForm(true);
  };

  const handleSubmitNewRFX = async () => {
    setIsCreatingRFX(true);
    
    toast.loading('Creating new RFX...', {
      id: 'create-rfx-loading'
    });

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const rfxNumber = `RFX-2025-${String(sampleRFXData.length + 1).padStart(3, '0')}`;
      
      toast.success('✅ RFX created successfully!', {
        id: 'create-rfx-loading',
        duration: 4000,
        description: `${rfxNumber}: ${newRFX.title} has been created and will be published after review.`,
        action: {
          label: 'View RFX',
          onClick: () => setActiveTab('active-rfx')
        }
      });

      // Reset form
      setNewRFX({
        title: '',
        type: 'RFQ',
        category: '',
        department: '',
        priority: 'Medium',
        estimatedValue: '',
        deadline: '',
        description: '',
        technicalRequirements: '',
        commercialRequirements: '',
        evaluationCriteria: '',
        selectedVendors: [],
        attachments: []
      });
      
      setShowNewRFXForm(false);
      
    } catch (error) {
      toast.error('Failed to create RFX. Please try again.', {
        id: 'create-rfx-loading',
        duration: 4000
      });
    } finally {
      setIsCreatingRFX(false);
    }
  };

  const handleViewRFX = (rfx: RFXItem) => {
    setSelectedRFX(rfx);
    setShowRFXDetail(true);
  };

  const handleVendorSelection = (vendorId: string) => {
    setNewRFX(prev => ({
      ...prev,
      selectedVendors: prev.selectedVendors.includes(vendorId)
        ? prev.selectedVendors.filter(id => id !== vendorId)
        : [...prev.selectedVendors, vendorId]
    }));
  };

  // Calculate overview statistics
  const overviewStats = {
    totalRFXs: sampleRFXData.length,
    activeRFXs: sampleRFXData.filter(rfx => rfx.status === 'Active').length,
    pendingResponses: sampleRFXData.reduce((sum, rfx) => sum + (rfx.invitedVendors - rfx.receivedResponses), 0),
    totalValue: sampleRFXData.reduce((sum, rfx) => sum + rfx.estimatedValue, 0),
    avgResponseRate: Math.round(
      (sampleRFXData.reduce((sum, rfx) => sum + rfx.receivedResponses, 0) /
       sampleRFXData.reduce((sum, rfx) => sum + rfx.invitedVendors, 0)) * 100
    )
  };

  // Chart data
  const rfxTypeData = [
    { name: 'RFI', value: sampleRFXData.filter(r => r.type === 'RFI').length, color: '#0088FE' },
    { name: 'RFQ', value: sampleRFXData.filter(r => r.type === 'RFQ').length, color: '#00C49F' },
    { name: 'RFP', value: sampleRFXData.filter(r => r.type === 'RFP').length, color: '#FFBB28' },
    { name: 'Tender', value: sampleRFXData.filter(r => r.type === 'Tender').length, color: '#FF8042' }
  ];

  const statusData = [
    { status: 'Draft', count: sampleRFXData.filter(r => r.status === 'Draft').length },
    { status: 'Published', count: sampleRFXData.filter(r => r.status === 'Published').length },
    { status: 'Active', count: sampleRFXData.filter(r => r.status === 'Active').length },
    { status: 'Closed', count: sampleRFXData.filter(r => r.status === 'Closed').length }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Sourcing & RFx Management</h2>
          <p className="text-muted-foreground">
            Manage procurement sourcing activities, RFI/RFQ/RFP processes, and vendor responses
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={handleCreateNewRFX}>
            <Plus className="h-4 w-4 mr-2" />
            Create New RFx
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="active-rfx">Active RFx</TabsTrigger>
          <TabsTrigger value="responses">Vendor Responses</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Overview Statistics */}
          <div className="grid grid-cols-5 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total RFxs</p>
                    <p className="text-2xl font-medium">{overviewStats.totalRFXs}</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active RFxs</p>
                    <p className="text-2xl font-medium text-green-600">{overviewStats.activeRFXs}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Responses</p>
                    <p className="text-2xl font-medium text-orange-600">{overviewStats.pendingResponses}</p>
                  </div>
                  <Clock className="h-8 w-8 text-orange-600" />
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

          {/* Charts Section */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>RFx Type Distribution</CardTitle>
                <CardDescription>Distribution of RFx types in the system</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={rfxTypeData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {rfxTypeData.map((entry, index) => (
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
                <CardTitle>RFx Status Overview</CardTitle>
                <CardDescription>Current status distribution of all RFx items</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={statusData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="status" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent RFx Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent RFx Activities</CardTitle>
              <CardDescription>Latest updates and activities across all RFx processes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sampleRFXData.slice(0, 3).map((rfx) => (
                  <div key={rfx.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{rfx.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {rfx.rfxNumber} • {rfx.department} • {rfx.receivedResponses}/{rfx.invitedVendors} responses
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Value</div>
                        <div className="font-medium">{formatCurrency(rfx.estimatedValue)}</div>
                      </div>
                      {getStatusBadge(rfx.status)}
                      {getTypeBadge(rfx.type)}
                      <Button variant="outline" size="sm" onClick={() => handleViewRFX(rfx)}>
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active-rfx" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-5 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search RFx..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="RFI">RFI</SelectItem>
                    <SelectItem value="RFQ">RFQ</SelectItem>
                    <SelectItem value="RFP">RFP</SelectItem>
                    <SelectItem value="Tender">Tender</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Published">Published</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Procurement">Procurement</SelectItem>
                    <SelectItem value="Production">Production</SelectItem>
                    <SelectItem value="Logistics">Logistics</SelectItem>
                    <SelectItem value="Security">Security</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* RFx Table */}
          <Card>
            <CardHeader>
              <CardTitle>Active RFx List</CardTitle>
              <CardDescription>Manage all your sourcing activities and track vendor responses</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>RFx Number</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Responses</TableHead>
                    <TableHead>Deadline</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRFXs.map((rfx) => (
                    <TableRow key={rfx.id}>
                      <TableCell className="font-mono font-medium">{rfx.rfxNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{rfx.title}</div>
                          <div className="text-sm text-muted-foreground">{rfx.category}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getTypeBadge(rfx.type)}</TableCell>
                      <TableCell>{getStatusBadge(rfx.status)}</TableCell>
                      <TableCell>{rfx.department}</TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="font-medium">{rfx.receivedResponses}/{rfx.invitedVendors}</div>
                          <Progress 
                            value={(rfx.receivedResponses / rfx.invitedVendors) * 100} 
                            className="w-16 mt-1"
                          />
                        </div>
                      </TableCell>
                      <TableCell>
                        {rfx.deadline ? formatDate(rfx.deadline) : '-'}
                      </TableCell>
                      <TableCell className="font-medium">
                        {rfx.estimatedValue > 0 ? formatCurrency(rfx.estimatedValue) : 'N/A'}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleViewRFX(rfx)}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          {rfx.status === 'Draft' && (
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

        <TabsContent value="responses" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Vendor Responses</CardTitle>
              <CardDescription>Review and evaluate vendor responses to your RFx requests</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>RFx Number</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Submission Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Proposed Value</TableHead>
                    <TableHead>Scores</TableHead>
                    <TableHead>Documents</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleVendorResponses.map((response) => (
                    <TableRow key={response.id}>
                      <TableCell className="font-mono">
                        {sampleRFXData.find(rfx => rfx.id === response.rfxId)?.rfxNumber}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4" />
                          {response.vendorName}
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(response.submissionDate)}</TableCell>
                      <TableCell>{getStatusBadge(response.status)}</TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(response.proposedValue)}
                      </TableCell>
                      <TableCell>
                        {response.totalScore ? (
                          <div className="text-center">
                            <div className="font-medium">{response.totalScore}</div>
                            <div className="text-xs text-muted-foreground">
                              T: {response.technicalScore} | C: {response.commercialScore}
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">Pending</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Paperclip className="h-3 w-3" />
                          <span className="text-sm">{response.documents.length}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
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
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Response Rate Trends</CardTitle>
                <CardDescription>Vendor response rates over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={[
                    { month: 'Jul', rate: 75 },
                    { month: 'Aug', rate: 82 },
                    { month: 'Sep', rate: 68 },
                    { month: 'Oct', rate: 90 },
                    { month: 'Nov', rate: 85 },
                    { month: 'Dec', rate: 78 },
                    { month: 'Jan', rate: 88 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}%`, 'Response Rate']} />
                    <Line type="monotone" dataKey="rate" stroke="#3B82F6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>RFx Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-green-600">12.5</div>
                    <div className="text-sm text-muted-foreground">Avg Days to Response</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-blue-600">85%</div>
                    <div className="text-sm text-muted-foreground">Completion Rate</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-purple-600">4.2</div>
                    <div className="text-sm text-muted-foreground">Avg Vendors per RFx</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-orange-600">23%</div>
                    <div className="text-sm text-muted-foreground">Cost Savings Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* New RFX Form Modal */}
      <Dialog open={showNewRFXForm} onOpenChange={setShowNewRFXForm}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create New RFx
            </DialogTitle>
            <DialogDescription>
              Create a new Request for Information (RFI), Quotation (RFQ), Proposal (RFP), or Tender
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">RFx Title *</label>
                <Input
                  placeholder="Enter RFx title"
                  value={newRFX.title}
                  onChange={(e) => setNewRFX(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">RFx Type *</label>
                <Select value={newRFX.type} onValueChange={(value) => setNewRFX(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="RFI">RFI - Request for Information</SelectItem>
                    <SelectItem value="RFQ">RFQ - Request for Quotation</SelectItem>
                    <SelectItem value="RFP">RFP - Request for Proposal</SelectItem>
                    <SelectItem value="Tender">Tender - Open Bidding</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Description *</label>
              <Textarea
                placeholder="Detailed description of the RFx requirements"
                value={newRFX.description}
                onChange={(e) => setNewRFX(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Category *</label>
                <Select value={newRFX.category} onValueChange={(value) => setNewRFX(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IT Equipment">IT Equipment</SelectItem>
                    <SelectItem value="Office Supplies">Office Supplies</SelectItem>
                    <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="Services">Services</SelectItem>
                    <SelectItem value="Security">Security</SelectItem>
                    <SelectItem value="Logistics">Logistics</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Department *</label>
                <Select value={newRFX.department} onValueChange={(value) => setNewRFX(prev => ({ ...prev, department: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Procurement">Procurement</SelectItem>
                    <SelectItem value="Production">Production</SelectItem>
                    <SelectItem value="Logistics">Logistics</SelectItem>
                    <SelectItem value="Security">Security</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Priority</label>
                <Select value={newRFX.priority} onValueChange={(value) => setNewRFX(prev => ({ ...prev, priority: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Estimated Value (IDR)</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={newRFX.estimatedValue}
                  onChange={(e) => setNewRFX(prev => ({ ...prev, estimatedValue: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Response Deadline *</label>
                <Input
                  type="date"
                  value={newRFX.deadline}
                  onChange={(e) => setNewRFX(prev => ({ ...prev, deadline: e.target.value }))}
                />
              </div>
            </div>

            {/* Technical and Commercial Requirements */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Technical Requirements</label>
                <Textarea
                  placeholder="Specify technical requirements and specifications"
                  value={newRFX.technicalRequirements}
                  onChange={(e) => setNewRFX(prev => ({ ...prev, technicalRequirements: e.target.value }))}
                  rows={4}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Commercial Requirements</label>
                <Textarea
                  placeholder="Specify commercial terms and conditions"
                  value={newRFX.commercialRequirements}
                  onChange={(e) => setNewRFX(prev => ({ ...prev, commercialRequirements: e.target.value }))}
                  rows={4}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Evaluation Criteria</label>
              <Textarea
                placeholder="Define how responses will be evaluated and scored"
                value={newRFX.evaluationCriteria}
                onChange={(e) => setNewRFX(prev => ({ ...prev, evaluationCriteria: e.target.value }))}
                rows={3}
              />
            </div>

            {/* Vendor Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium">Invite Vendors</label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowVendorSelection(true)}
                >
                  <Users className="h-3 w-3 mr-1" />
                  Select Vendors
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">
                {newRFX.selectedVendors.length} vendors selected
              </div>
            </div>

            {/* Document Attachments */}
            <div>
              <label className="text-sm font-medium mb-3 block">Attachments</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">
                  Drag and drop files here or click to browse
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Support for PDF, DOC, XLS files up to 10MB
                </p>
                <Button variant="outline" size="sm" className="mt-2">
                  <Upload className="h-3 w-3 mr-1" />
                  Browse Files
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowNewRFXForm(false)}>
                Cancel
              </Button>
              <Button variant="outline">
                Save as Draft
              </Button>
              <Button 
                onClick={handleSubmitNewRFX}
                disabled={isCreatingRFX || !newRFX.title || !newRFX.category || !newRFX.department || !newRFX.deadline}
              >
                {isCreatingRFX ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Create RFx
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Vendor Selection Modal */}
      <Dialog open={showVendorSelection} onOpenChange={setShowVendorSelection}>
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
                    <div className="text-sm text-muted-foreground flex items-center gap-2">
                      {vendor.category}
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span>{vendor.rating}</span>
                      </div>
                    </div>
                  </div>
                  <Checkbox
                    checked={newRFX.selectedVendors.includes(vendor.id)}
                    onCheckedChange={() => handleVendorSelection(vendor.id)}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowVendorSelection(false)}>
                Cancel
              </Button>
              <Button onClick={() => setShowVendorSelection(false)}>
                Confirm Selection ({newRFX.selectedVendors.length})
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* RFX Detail Modal */}
      <Dialog open={showRFXDetail} onOpenChange={setShowRFXDetail}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {selectedRFX?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedRFX?.rfxNumber} • {selectedRFX?.department} • {selectedRFX?.deadline && formatDate(selectedRFX.deadline)}
            </DialogDescription>
          </DialogHeader>
          
          {selectedRFX && (
            <div className="space-y-6">
              {/* RFX Header Info */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Status & Type</h4>
                  <div className="space-y-2">
                    {getStatusBadge(selectedRFX.status)}
                    {getTypeBadge(selectedRFX.type)}
                    {getPriorityBadge(selectedRFX.priority)}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Value & Responses</h4>
                  <div className="space-y-1">
                    <div className="text-sm">Estimated: {formatCurrency(selectedRFX.estimatedValue)}</div>
                    <div className="text-sm">Responses: {selectedRFX.receivedResponses}/{selectedRFX.invitedVendors}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Timeline</h4>
                  <div className="space-y-1">
                    <div className="text-sm">Created: {formatDate(selectedRFX.createdDate)}</div>
                    {selectedRFX.deadline && (
                      <div className="text-sm">Deadline: {formatDate(selectedRFX.deadline)}</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-sm text-muted-foreground">{selectedRFX.description}</p>
              </div>

              {/* Response Progress */}
              <div>
                <h4 className="font-medium mb-2">Response Progress</h4>
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span>Vendor Responses</span>
                    <span className="font-medium">{selectedRFX.receivedResponses} / {selectedRFX.invitedVendors}</span>
                  </div>
                  <Progress 
                    value={(selectedRFX.receivedResponses / selectedRFX.invitedVendors) * 100} 
                    className="mt-2"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button variant="outline">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Contact Vendors
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Responses
                </Button>
                {selectedRFX.status === 'Active' && (
                  <Button>
                    <Award className="h-4 w-4 mr-2" />
                    Start Evaluation
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}