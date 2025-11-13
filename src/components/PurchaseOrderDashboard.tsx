import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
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
  CheckCircle,
  XCircle,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Package,
  Truck,
  Building2,
  Calendar,
  User,
  BarChart3,
  Settings
} from 'lucide-react';

// Types for Purchase Order Management
interface PurchaseOrder {
  id: string;
  poNumber: string;
  title: string;
  vendor: string;
  department: string;
  requestedBy: string;
  totalAmount: number;
  status: 'Draft' | 'Pending Approval' | 'Approved' | 'Sent to Vendor' | 'Acknowledged' | 'In Transit' | 'Delivered' | 'Completed' | 'Cancelled';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  createdDate: string;
  approvalDate?: string;
  expectedDelivery?: string;
  actualDelivery?: string;
  progress: number;
  items: number;
  category: string;
}

// Sample Purchase Order data
const samplePOData: PurchaseOrder[] = [
  {
    id: 'po-001',
    poNumber: 'PO-2025-001',
    title: 'Office Furniture Procurement',
    vendor: 'PT Furniture Plus',
    department: 'Administration',
    requestedBy: 'Admin Manager',
    totalAmount: 75000000,
    status: 'Approved',
    priority: 'Medium',
    createdDate: '2025-01-20',
    approvalDate: '2025-01-22',
    expectedDelivery: '2025-02-05',
    progress: 65,
    items: 15,
    category: 'Office Equipment'
  },
  {
    id: 'po-002',
    poNumber: 'PO-2025-002',
    title: 'IT Equipment - Laptops',
    vendor: 'PT Tech Solutions',
    department: 'IT',
    requestedBy: 'IT Manager',
    totalAmount: 150000000,
    status: 'In Transit',
    priority: 'High',
    createdDate: '2025-01-18',
    approvalDate: '2025-01-19',
    expectedDelivery: '2025-01-30',
    progress: 80,
    items: 20,
    category: 'IT Equipment'
  },
  {
    id: 'po-003',
    poNumber: 'PO-2025-003',
    title: 'Raw Materials - Steel Plates',
    vendor: 'PT Steel Indonesia',
    department: 'Production',
    requestedBy: 'Production Manager',
    totalAmount: 500000000,
    status: 'Sent to Vendor',
    priority: 'Critical',
    createdDate: '2025-01-25',
    approvalDate: '2025-01-26',
    expectedDelivery: '2025-02-10',
    progress: 40,
    items: 5,
    category: 'Raw Materials'
  },
  {
    id: 'po-004',
    poNumber: 'PO-2025-004',
    title: 'Maintenance Spare Parts',
    vendor: 'CV Spare Parts Pro',
    department: 'Maintenance',
    requestedBy: 'Maintenance Supervisor',
    totalAmount: 25000000,
    status: 'Pending Approval',
    priority: 'Medium',
    createdDate: '2025-01-28',
    progress: 20,
    items: 8,
    category: 'Spare Parts'
  },
  {
    id: 'po-005',
    poNumber: 'PO-2025-005',
    title: 'Cleaning Services Contract',
    vendor: 'PT Clean Master',
    department: 'Facility',
    requestedBy: 'Facility Manager',
    totalAmount: 120000000,
    status: 'Draft',
    priority: 'Low',
    createdDate: '2025-01-29',
    progress: 10,
    items: 1,
    category: 'Services'
  }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

interface PurchaseOrderDashboardProps {
  onCreatePO?: () => void;
}

export function PurchaseOrderDashboard({ onCreatePO }: PurchaseOrderDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');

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
      'Pending Approval': { className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      'Approved': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
      'Sent to Vendor': { className: 'bg-blue-100 text-blue-800', icon: Send },
      'Acknowledged': { className: 'bg-purple-100 text-purple-800', icon: CheckCircle },
      'In Transit': { className: 'bg-orange-100 text-orange-800', icon: Truck },
      'Delivered': { className: 'bg-green-100 text-green-800', icon: Package },
      'Completed': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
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

  const getPriorityBadge = (priority: string) => {
    const config = {
      'Low': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-orange-100 text-orange-800',
      'Critical': 'bg-red-100 text-red-800'
    };
    return <Badge className={config[priority as keyof typeof config]}>{priority}</Badge>;
  };

  const filteredPOs = samplePOData.filter(po => {
    const matchesSearch = po.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         po.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         po.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || po.status === statusFilter;
    const matchesDepartment = departmentFilter === 'all' || po.department === departmentFilter;
    
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  // Calculate overview statistics
  const overviewStats = {
    totalPOs: samplePOData.length,
    pendingApproval: samplePOData.filter(po => po.status === 'Pending Approval').length,
    inTransit: samplePOData.filter(po => po.status === 'In Transit').length,
    completed: samplePOData.filter(po => po.status === 'Completed').length,
    totalValue: samplePOData.reduce((sum, po) => sum + po.totalAmount, 0),
    avgDeliveryTime: 12.5 // days
  };

  // Chart data
  const statusChartData = [
    { name: 'Draft', value: samplePOData.filter(po => po.status === 'Draft').length, color: '#6B7280' },
    { name: 'Pending', value: samplePOData.filter(po => po.status === 'Pending Approval').length, color: '#F59E0B' },
    { name: 'Approved', value: samplePOData.filter(po => po.status === 'Approved').length, color: '#10B981' },
    { name: 'In Transit', value: samplePOData.filter(po => po.status === 'In Transit').length, color: '#3B82F6' },
    { name: 'Completed', value: samplePOData.filter(po => po.status === 'Completed').length, color: '#8B5CF6' }
  ];

  const monthlyValueData = [
    { month: 'Jul', value: 450000000 },
    { month: 'Aug', value: 520000000 },
    { month: 'Sep', value: 380000000 },
    { month: 'Oct', value: 680000000 },
    { month: 'Nov', value: 590000000 },
    { month: 'Dec', value: 720000000 },
    { month: 'Jan', value: 870000000 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Purchase Order Management</h2>
          <p className="text-muted-foreground">
            Create, track, and manage purchase orders with comprehensive vendor integration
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
          <Button onClick={onCreatePO}>
            <Plus className="h-4 w-4 mr-2" />
            New PO
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="all-orders">All Purchase Orders</TabsTrigger>
          <TabsTrigger value="tracking">Order Tracking</TabsTrigger>
          <TabsTrigger value="vendors">Vendor Management</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Overview Statistics */}
          <div className="grid grid-cols-6 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total POs</p>
                    <p className="text-2xl font-medium">{overviewStats.totalPOs}</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Approval</p>
                    <p className="text-2xl font-medium text-yellow-600">{overviewStats.pendingApproval}</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">In Transit</p>
                    <p className="text-2xl font-medium text-blue-600">{overviewStats.inTransit}</p>
                  </div>
                  <Truck className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Completed</p>
                    <p className="text-2xl font-medium text-green-600">{overviewStats.completed}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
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
                    <p className="text-sm text-muted-foreground">Avg Delivery</p>
                    <p className="text-2xl font-medium text-purple-600">{overviewStats.avgDeliveryTime}</p>
                    <p className="text-xs text-muted-foreground">days</p>
                  </div>
                  <Calendar className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>PO Status Distribution</CardTitle>
                <CardDescription>Current status of all purchase orders</CardDescription>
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
                <CardTitle>Monthly PO Value Trend</CardTitle>
                <CardDescription>Purchase order values over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyValueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => formatCurrency(value / 1000000) + 'M'} />
                    <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Value']} />
                    <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent PO Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent PO Activities</CardTitle>
              <CardDescription>Latest updates and activities on purchase orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {samplePOData.slice(0, 3).map((po) => (
                  <div key={po.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{po.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {po.poNumber} • {po.vendor} • {po.items} items
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Progress</div>
                        <Progress value={po.progress} className="w-20" />
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Value</div>
                        <div className="font-medium">{formatCurrency(po.totalAmount)}</div>
                      </div>
                      {getStatusBadge(po.status)}
                      <Button variant="outline" size="sm">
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

        <TabsContent value="all-orders" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search POs..."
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
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Pending Approval">Pending Approval</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                    <SelectItem value="In Transit">In Transit</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="Administration">Administration</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Production">Production</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                    <SelectItem value="Facility">Facility</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Purchase Orders Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Purchase Orders</CardTitle>
              <CardDescription>Complete list of purchase orders with current status and details</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PO Number</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Expected Delivery</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPOs.map((po) => (
                    <TableRow key={po.id}>
                      <TableCell className="font-mono font-medium">{po.poNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{po.title}</div>
                          <div className="text-sm text-muted-foreground">{po.items} items</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4" />
                          {po.vendor}
                        </div>
                      </TableCell>
                      <TableCell>{po.department}</TableCell>
                      <TableCell>{getStatusBadge(po.status)}</TableCell>
                      <TableCell>{getPriorityBadge(po.priority)}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(po.totalAmount)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={po.progress} className="w-16" />
                          <span className="text-sm">{po.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {po.expectedDelivery ? formatDate(po.expectedDelivery) : 'TBD'}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          {po.status === 'Draft' && (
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

        <TabsContent value="tracking" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Tracking</CardTitle>
              <CardDescription>Track delivery status and progress of your purchase orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {samplePOData.filter(po => po.status !== 'Draft' && po.status !== 'Cancelled').map((po) => (
                  <div key={po.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-medium">{po.title}</h4>
                        <p className="text-sm text-muted-foreground">{po.poNumber} • {po.vendor}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(po.status)}
                        {getPriorityBadge(po.priority)}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Order Progress</span>
                        <span>{po.progress}%</span>
                      </div>
                      <Progress value={po.progress} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Created: {formatDate(po.createdDate)}</span>
                        {po.expectedDelivery && (
                          <span>Expected: {formatDate(po.expectedDelivery)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vendors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Vendor Management</CardTitle>
              <CardDescription>Manage vendor relationships and performance for purchase orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <Building2 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg mb-2">Vendor management integration coming soon</p>
                <p>This section will show vendor performance metrics and management tools</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>PO Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators for purchase orders</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-green-600">92%</div>
                    <div className="text-sm text-muted-foreground">On-Time Delivery</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-blue-600">8.5</div>
                    <div className="text-sm text-muted-foreground">Avg Processing Days</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-purple-600">15%</div>
                    <div className="text-sm text-muted-foreground">Cost Savings</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-orange-600">98%</div>
                    <div className="text-sm text-muted-foreground">Vendor Compliance</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Category Distribution</CardTitle>
                <CardDescription>Purchase orders by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={[
                    { category: 'IT Equipment', count: 8, value: 450000000 },
                    { category: 'Office Equipment', count: 6, value: 180000000 },
                    { category: 'Raw Materials', count: 4, value: 800000000 },
                    { category: 'Services', count: 5, value: 250000000 },
                    { category: 'Spare Parts', count: 3, value: 95000000 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}