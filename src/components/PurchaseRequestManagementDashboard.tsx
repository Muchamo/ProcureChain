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
  MoreHorizontal,
  Trash2,
  Archive,
  RefreshCw,
  DollarSign,
  TrendingUp,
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
  TrendingDown,
  Activity,
  Target,
  Award
} from 'lucide-react';

// Types for Purchase Request Management
interface PurchaseRequestItem {
  id: string;
  description: string;
  specification: string;
  quantity: number;
  unit: string;
  estimatedPrice: number;
  totalEstimate: number;
  category: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
}

interface ApprovalStep {
  id: string;
  stepNumber: number;
  approverName: string;
  approverRole: string;
  approverEmail: string;
  status: 'pending' | 'approved' | 'rejected' | 'skipped';
  approvalDate?: string;
  comments?: string;
  requiredAmount?: number;
  delegatedTo?: string;
  escalationDate?: string;
  avgProcessingTime: number; // in hours
}

interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  minAmount: number;
  maxAmount: number;
  steps: ApprovalStep[];
  isActive: boolean;
  category: string[];
}

interface PurchaseRequest {
  id: string;
  prNumber: string;
  title: string;
  description: string;
  requestedBy: string;
  department: string;
  division: string;
  costCenter: string;
  requestDate: string;
  requiredDate: string;
  status: 'draft' | 'pending_approval' | 'approved' | 'rejected' | 'cancelled' | 'in_sourcing';
  priority: 'low' | 'medium' | 'high' | 'critical';
  totalValue: number;
  currency: string;
  budgetCode: string;
  justification: string;
  items: PurchaseRequestItem[];
  approvalWorkflow: ApprovalStep[];
  attachments: string[];
  createdBy: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  approvedBy?: string;
  approvedDate?: string;
  rejectedBy?: string;
  rejectedDate?: string;
  rejectionReason?: string;
  currentApprovalStep: number;
  workflowTemplateId: string;
}

// Sample Workflow Templates
const workflowTemplates: WorkflowTemplate[] = [
  {
    id: 'wf-standard',
    name: 'Standard Approval Workflow',
    description: 'Standard workflow for purchases up to IDR 500M',
    minAmount: 0,
    maxAmount: 500000000,
    category: ['Office Supplies', 'IT Equipment', 'Services'],
    isActive: true,
    steps: [
      {
        id: 'step-1',
        stepNumber: 1,
        approverName: 'Department Manager',
        approverRole: 'Manager',
        approverEmail: 'dept.manager@company.com',
        status: 'pending',
        requiredAmount: 0,
        avgProcessingTime: 24
      },
      {
        id: 'step-2',
        stepNumber: 2,
        approverName: 'Finance Manager',
        approverRole: 'Finance Manager',
        approverEmail: 'finance.manager@company.com',
        status: 'pending',
        requiredAmount: 100000000,
        avgProcessingTime: 48
      }
    ]
  },
  {
    id: 'wf-capex',
    name: 'CAPEX Approval Workflow',
    description: 'Capital expenditure workflow for high-value purchases',
    minAmount: 500000000,
    maxAmount: 5000000000,
    category: ['Manufacturing Equipment', 'Machinery', 'Infrastructure'],
    isActive: true,
    steps: [
      {
        id: 'step-3',
        stepNumber: 1,
        approverName: 'Department Manager',
        approverRole: 'Manager',
        approverEmail: 'dept.manager@company.com',
        status: 'pending',
        requiredAmount: 0,
        avgProcessingTime: 24
      },
      {
        id: 'step-4',
        stepNumber: 2,
        approverName: 'Finance Manager',
        approverRole: 'Finance Manager',
        approverEmail: 'finance.manager@company.com',
        status: 'pending',
        requiredAmount: 500000000,
        avgProcessingTime: 48
      },
      {
        id: 'step-5',
        stepNumber: 3,
        approverName: 'Operations Director',
        approverRole: 'Director',
        approverEmail: 'ops.director@company.com',
        status: 'pending',
        requiredAmount: 1000000000,
        avgProcessingTime: 72
      },
      {
        id: 'step-6',
        stepNumber: 4,
        approverName: 'CEO',
        approverRole: 'Chief Executive Officer',
        approverEmail: 'ceo@company.com',
        status: 'pending',
        requiredAmount: 2000000000,
        avgProcessingTime: 96
      }
    ]
  }
];

// Sample Purchase Request Data with Enhanced Workflow
const samplePurchaseRequests: PurchaseRequest[] = [
  // Draft PRs
  {
    id: 'pr-draft-001',
    prNumber: 'PR-2024-D001',
    title: 'Office Equipment & Furniture',
    description: 'Purchase of office equipment and furniture for new department',
    requestedBy: 'John Anderson',
    department: 'Human Resources',
    division: 'HRD',
    costCenter: 'CC-HR-2024',
    requestDate: '2024-02-20',
    requiredDate: '2024-03-15',
    status: 'draft',
    priority: 'medium',
    totalValue: 185000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-HR-2024-001',
    justification: 'New employee onboarding and workspace setup for Q1 2024 expansion',
    currentApprovalStep: 0,
    workflowTemplateId: 'wf-standard',
    items: [
      {
        id: 'item-1',
        description: 'Office Desk - Executive',
        specification: 'L-shaped desk, wood finish, 160x120cm',
        quantity: 5,
        unit: 'units',
        estimatedPrice: 8500000,
        totalEstimate: 42500000,
        category: 'Furniture',
        urgency: 'medium'
      },
      {
        id: 'item-2',
        description: 'Ergonomic Office Chair',
        specification: 'High-back, mesh, adjustable height',
        quantity: 5,
        unit: 'units',
        estimatedPrice: 4200000,
        totalEstimate: 21000000,
        category: 'Furniture',
        urgency: 'medium'
      }
    ],
    approvalWorkflow: [
      {
        id: 'approval-1',
        stepNumber: 1,
        approverName: 'Sarah Martinez',
        approverRole: 'HR Manager',
        approverEmail: 'sarah.martinez@company.com',
        status: 'pending',
        requiredAmount: 0,
        avgProcessingTime: 24
      },
      {
        id: 'approval-2',
        stepNumber: 2,
        approverName: 'Michael Chen',
        approverRole: 'Finance Manager',
        approverEmail: 'michael.chen@company.com',
        status: 'pending',
        requiredAmount: 100000000,
        avgProcessingTime: 48
      }
    ],
    attachments: ['budget_approval_2024.pdf', 'equipment_specifications.xlsx'],
    createdBy: 'John Anderson',
    lastModifiedBy: 'John Anderson',
    lastModifiedDate: '2024-02-20'
  },

  // Pending Approval PRs
  {
    id: 'pr-pending-001',
    prNumber: 'PR-2024-P001',
    title: 'Manufacturing Equipment Upgrade',
    description: 'CNC machine upgrade for production line efficiency',
    requestedBy: 'David Kim',
    department: 'Manufacturing',
    division: 'Operations',
    costCenter: 'CC-MFG-2024',
    requestDate: '2024-02-15',
    requiredDate: '2024-04-01',
    status: 'pending_approval',
    priority: 'high',
    totalValue: 2800000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-MFG-2024-003',
    justification: 'Critical equipment upgrade to improve production efficiency and product quality',
    currentApprovalStep: 3,
    workflowTemplateId: 'wf-capex',
    items: [
      {
        id: 'item-3',
        description: 'CNC Machining Center',
        specification: '5-axis, high precision, 15,000 RPM spindle',
        quantity: 2,
        unit: 'units',
        estimatedPrice: 1200000000,
        totalEstimate: 2400000000,
        category: 'Manufacturing Equipment',
        urgency: 'high'
      }
    ],
    approvalWorkflow: [
      {
        id: 'approval-3',
        stepNumber: 1,
        approverName: 'Lisa Wong',
        approverRole: 'Production Manager',
        approverEmail: 'lisa.wong@company.com',
        status: 'approved',
        approvalDate: '2024-02-16',
        comments: 'Approved - essential for production targets',
        requiredAmount: 0,
        avgProcessingTime: 18
      },
      {
        id: 'approval-4',
        stepNumber: 2,
        approverName: 'Robert Johnson',
        approverRole: 'Finance Manager',
        approverEmail: 'robert.johnson@company.com',
        status: 'approved',
        approvalDate: '2024-02-18',
        comments: 'Budget verified and approved',
        requiredAmount: 500000000,
        avgProcessingTime: 36
      },
      {
        id: 'approval-5',
        stepNumber: 3,
        approverName: 'Jennifer Liu',
        approverRole: 'Operations Director',
        approverEmail: 'jennifer.liu@company.com',
        status: 'pending',
        requiredAmount: 1000000000,
        avgProcessingTime: 72
      },
      {
        id: 'approval-6',
        stepNumber: 4,
        approverName: 'Sarah Johnson',
        approverRole: 'CEO',
        approverEmail: 'sarah.johnson@company.com',
        status: 'pending',
        requiredAmount: 2000000000,
        avgProcessingTime: 96
      }
    ],
    attachments: ['technical_specifications.pdf', 'roi_analysis.xlsx', 'vendor_comparison.pdf'],
    createdBy: 'David Kim',
    lastModifiedBy: 'David Kim',
    lastModifiedDate: '2024-02-15'
  },

  // Approved PRs
  {
    id: 'pr-approved-001',
    prNumber: 'PR-2024-A001',
    title: 'IT Infrastructure Upgrade',
    description: 'Server and network equipment upgrade for better performance',
    requestedBy: 'Carlos Rivera',
    department: 'Information Technology',
    division: 'Operations',
    costCenter: 'CC-IT-2024',
    requestDate: '2024-02-10',
    requiredDate: '2024-03-30',
    status: 'approved',
    priority: 'high',
    totalValue: 1200000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-IT-2024-001',
    justification: 'Critical infrastructure upgrade to support business growth and improve system reliability',
    currentApprovalStep: 4,
    workflowTemplateId: 'wf-capex',
    items: [
      {
        id: 'item-4',
        description: 'Enterprise Server',
        specification: 'Dual Xeon, 128GB RAM, 10TB SSD',
        quantity: 4,
        unit: 'units',
        estimatedPrice: 85000000,
        totalEstimate: 340000000,
        category: 'IT Equipment',
        urgency: 'high'
      }
    ],
    approvalWorkflow: [
      {
        id: 'approval-7',
        stepNumber: 1,
        approverName: 'Jennifer Walsh',
        approverRole: 'IT Manager',
        approverEmail: 'jennifer.walsh@company.com',
        status: 'approved',
        approvalDate: '2024-02-11',
        comments: 'Approved - critical for system reliability',
        requiredAmount: 0,
        avgProcessingTime: 12
      },
      {
        id: 'approval-8',
        stepNumber: 2,
        approverName: 'Michael Chen',
        approverRole: 'Finance Manager',
        approverEmail: 'michael.chen@company.com',
        status: 'approved',
        approvalDate: '2024-02-12',
        comments: 'Budget allocation confirmed',
        requiredAmount: 500000000,
        avgProcessingTime: 24
      },
      {
        id: 'approval-9',
        stepNumber: 3,
        approverName: 'Kevin Wong',
        approverRole: 'Operations Director',
        approverEmail: 'kevin.wong@company.com',
        status: 'approved',
        approvalDate: '2024-02-14',
        comments: 'Strategic alignment confirmed',
        requiredAmount: 1000000000,
        avgProcessingTime: 48
      },
      {
        id: 'approval-10',
        stepNumber: 4,
        approverName: 'Sarah Johnson',
        approverRole: 'CEO',
        approverEmail: 'sarah.johnson@company.com',
        status: 'approved',
        approvalDate: '2024-02-15',
        comments: 'Final approval granted',
        requiredAmount: 2000000000,
        avgProcessingTime: 24
      }
    ],
    attachments: ['technical_requirements.pdf', 'vendor_quotations.xlsx', 'implementation_plan.docx'],
    createdBy: 'Carlos Rivera',
    lastModifiedBy: 'Carlos Rivera',
    lastModifiedDate: '2024-02-10',
    approvedBy: 'Sarah Johnson',
    approvedDate: '2024-02-15'
  }
];

// Analytics Data
const monthlyPRData = [
  { month: 'Jan', submitted: 45, approved: 38, rejected: 4, pending: 3, value: 12500000000 },
  { month: 'Feb', submitted: 52, approved: 44, rejected: 3, pending: 5, value: 15200000000 },
  { month: 'Mar', submitted: 48, approved: 41, rejected: 2, pending: 5, value: 13800000000 },
  { month: 'Apr', submitted: 58, approved: 49, rejected: 5, pending: 4, value: 18900000000 },
  { month: 'May', submitted: 62, approved: 54, rejected: 4, pending: 4, value: 21300000000 },
  { month: 'Jun', submitted: 55, approved: 48, rejected: 3, pending: 4, value: 19700000000 }
];

const departmentPRData = [
  { department: 'Operations', prs: 128, value: 45000000000, avgTime: 4.2 },
  { department: 'IT', prs: 86, value: 32000000000, avgTime: 5.1 },
  { department: 'HR', prs: 64, value: 12000000000, avgTime: 3.8 },
  { department: 'Finance', prs: 45, value: 8500000000, avgTime: 3.2 },
  { department: 'Marketing', prs: 52, value: 15000000000, avgTime: 4.0 },
  { department: 'R&D', prs: 73, value: 28000000000, avgTime: 6.5 }
];

const approvalTimeData = [
  { step: 'Manager', avgTime: 2.1, target: 2.0 },
  { step: 'Finance', avgTime: 3.8, target: 3.0 },
  { step: 'Director', avgTime: 4.2, target: 4.0 },
  { step: 'CEO', avgTime: 2.8, target: 3.0 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

interface PurchaseRequestManagementDashboardProps {
  onCreatePR?: () => void;
}

export function PurchaseRequestManagementDashboard({ onCreatePR }: PurchaseRequestManagementDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPR, setSelectedPR] = useState<string>('');
  const [showKPIDetails, setShowKPIDetails] = useState<string>('');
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

  const getStatusBadge = (status: string) => {
    const config = {
      draft: { label: 'Draft', className: 'bg-gray-100 text-gray-800', icon: FileText },
      pending_approval: { label: 'Pending Approval', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      approved: { label: 'Approved', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800', icon: XCircle },
      cancelled: { label: 'Cancelled', className: 'bg-gray-100 text-gray-800', icon: XCircle },
      in_sourcing: { label: 'In Sourcing', className: 'bg-blue-100 text-blue-800', icon: Search }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.draft;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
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

  // Calculate KPI data
  const draftPRs = samplePurchaseRequests.filter(pr => pr.status === 'draft');
  const pendingPRs = samplePurchaseRequests.filter(pr => pr.status === 'pending_approval');
  const approvedPRs = samplePurchaseRequests.filter(pr => pr.status === 'approved');
  const totalValue = samplePurchaseRequests.reduce((sum, pr) => sum + pr.totalValue, 0);

  const getPRsByStatus = (status: string) => {
    switch (status) {
      case 'draft':
        return draftPRs;
      case 'pending':
        return pendingPRs;
      case 'approved':
        return approvedPRs;
      case 'total_value':
        return samplePurchaseRequests;
      default:
        return [];
    }
  };

  const renderKPIDetailsModal = () => {
    if (!showKPIDetails) return null;

    const prs = getPRsByStatus(showKPIDetails);
    const titles = {
      draft: 'Draft Purchase Requests',
      pending: 'Pending Approval Purchase Requests',
      approved: 'Approved Purchase Requests',
      total_value: 'All Purchase Requests - Total Value'
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-7xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{titles[showKPIDetails as keyof typeof titles]}</CardTitle>
                <CardDescription>
                  {prs.length} purchase request{prs.length !== 1 ? 's' : ''} found
                  {showKPIDetails === 'total_value' && ` • Total Value: ${formatCurrency(totalValue)}`}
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
                  <TableHead>PR Details</TableHead>
                  <TableHead>Requestor</TableHead>
                  <TableHead>Items Summary</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Timeline</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prs.map((pr) => (
                  <TableRow key={pr.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{pr.title}</div>
                        <div className="text-sm text-muted-foreground">{pr.prNumber}</div>
                        <div className="text-xs text-muted-foreground">{pr.description}</div>
                        <div className="flex items-center gap-2 mt-1">
                          {getPriorityBadge(pr.priority)}
                          <Badge variant="outline" className="text-xs">{pr.division}</Badge>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{pr.requestedBy}</div>
                        <div className="text-sm text-muted-foreground">{pr.department}</div>
                        <div className="text-xs text-muted-foreground">{pr.costCenter}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{pr.items.length} items</div>
                        <div className="text-sm text-muted-foreground">
                          {pr.items.slice(0, 2).map(item => item.description).join(', ')}
                          {pr.items.length > 2 && '...'}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Categories: {[...new Set(pr.items.map(item => item.category))].join(', ')}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{formatCurrency(pr.totalValue)}</div>
                      <div className="text-xs text-muted-foreground">{pr.budgetCode}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>Requested: {new Date(pr.requestDate).toLocaleDateString('id-ID')}</div>
                        <div className="text-muted-foreground">
                          Required: {new Date(pr.requiredDate).toLocaleDateString('id-ID')}
                        </div>
                        {pr.approvedDate && (
                          <div className="text-green-600">
                            Approved: {new Date(pr.approvedDate).toLocaleDateString('id-ID')}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-2">
                        {getStatusBadge(pr.status)}
                        {pr.status === 'pending_approval' && (
                          <div className="text-xs text-muted-foreground">
                            Step {pr.currentApprovalStep} of {pr.approvalWorkflow.length}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm" onClick={() => setSelectedPR(pr.id)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-3 w-3" />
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
          <h2 className="text-xl font-medium">Purchase Request Management</h2>
          <p className="text-muted-foreground">Create and manage formal purchase requests with structured approval workflow</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Reports
          </Button>
          <Button onClick={onCreatePR}>
            <Plus className="h-4 w-4 mr-2" />
            Create PR
          </Button>
        </div>
      </div>

      {/* KPI Cards - Clickable */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('draft')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-8 w-8 text-gray-600" />
              <div>
                <div className="text-2xl font-medium">{draftPRs.length}</div>
                <div className="text-sm text-muted-foreground">Draft</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('pending')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div>
                <div className="text-2xl font-medium">{pendingPRs.length}</div>
                <div className="text-sm text-muted-foreground">Pending Approval</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('approved')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{approvedPRs.length}</div>
                <div className="text-sm text-muted-foreground">Approved</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('total_value')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{formatCurrency(totalValue).replace('Rp', '').trim().slice(0, -3)}M</div>
                <div className="text-sm text-muted-foreground">Total Value</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="active-prs">Active PRs</TabsTrigger>
          <TabsTrigger value="approval-workflow">Approval Workflow</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* PR Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Purchase Request Summary</CardTitle>
              <CardDescription>Overview of all purchase requests by status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PR Number</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Requestor</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {samplePurchaseRequests.slice(0, 6).map((pr) => (
                    <TableRow key={pr.id}>
                      <TableCell className="font-mono">{pr.prNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{pr.title}</div>
                          <div className="text-xs text-muted-foreground">{pr.items.length} items</div>
                        </div>
                      </TableCell>
                      <TableCell>{pr.requestedBy}</TableCell>
                      <TableCell>{pr.department}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(pr.totalValue)}</TableCell>
                      <TableCell>{getPriorityBadge(pr.priority)}</TableCell>
                      <TableCell>{getStatusBadge(pr.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm" onClick={() => setSelectedPR(pr.id)}>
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

        <TabsContent value="active-prs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Purchase Requests</CardTitle>
              <CardDescription>All purchase requests currently in the system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Search and Filters */}
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search PRs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>

                {/* PRs Table */}
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>PR Details</TableHead>
                      <TableHead>Requestor</TableHead>
                      <TableHead>Items & Value</TableHead>
                      <TableHead>Timeline</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {samplePurchaseRequests.map((pr) => (
                      <TableRow key={pr.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{pr.title}</div>
                            <div className="text-sm text-muted-foreground">{pr.prNumber}</div>
                            <div className="flex items-center gap-1 mt-1">
                              {getPriorityBadge(pr.priority)}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{pr.requestedBy}</div>
                            <div className="text-sm text-muted-foreground">{pr.department}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{formatCurrency(pr.totalValue)}</div>
                            <div className="text-sm text-muted-foreground">{pr.items.length} items</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>Created: {new Date(pr.requestDate).toLocaleDateString('id-ID')}</div>
                            <div className="text-muted-foreground">
                              Required: {new Date(pr.requiredDate).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {pr.status === 'pending_approval' && (
                            <div className="space-y-1">
                              <Progress value={(pr.approvalWorkflow.filter(s => s.status === 'approved').length / pr.approvalWorkflow.length) * 100} className="h-2" />
                              <div className="text-xs text-muted-foreground">
                                {pr.approvalWorkflow.filter(s => s.status === 'approved').length} / {pr.approvalWorkflow.length} approved
                              </div>
                            </div>
                          )}
                        </TableCell>
                        <TableCell>{getStatusBadge(pr.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm" onClick={() => setSelectedPR(pr.id)}>
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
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
        </TabsContent>

        <TabsContent value="approval-workflow" className="space-y-6">
          {/* Workflow Templates */}
          <Card>
            <CardHeader>
              <CardTitle>Approval Workflow Templates</CardTitle>
              <CardDescription>Configure and manage approval workflows for different types of purchases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {workflowTemplates.map((template) => (
                  <Card key={template.id} className="border-2">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{template.name}</CardTitle>
                          <CardDescription>{template.description}</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={template.isActive ? "default" : "secondary"}>
                            {template.isActive ? "Active" : "Inactive"}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Amount Range:</span>
                          <div className="font-medium">
                            {formatCurrency(template.minAmount)} - {formatCurrency(template.maxAmount)}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Categories:</span>
                          <div className="font-medium">{template.category.join(', ')}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Steps:</span>
                          <div className="font-medium">{template.steps.length} approval levels</div>
                        </div>
                      </div>
                      
                      {/* Workflow Steps */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm">Approval Steps:</h4>
                        <div className="space-y-2">
                          {template.steps.map((step, index) => (
                            <div key={step.id} className="flex items-center gap-4 p-3 border rounded-lg">
                              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-medium">
                                {step.stepNumber}
                              </div>
                              <div className="flex-1">
                                <div className="font-medium">{step.approverRole}</div>
                                <div className="text-sm text-muted-foreground">{step.approverName}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-medium">
                                  {step.requiredAmount > 0 ? `≥ ${formatCurrency(step.requiredAmount)}` : 'All amounts'}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Avg: {step.avgProcessingTime}h
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Workflows */}
          <Card>
            <CardHeader>
              <CardTitle>Active Approval Workflows</CardTitle>
              <CardDescription>Purchase requests currently in approval process</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>PR Details</TableHead>
                    <TableHead>Current Step</TableHead>
                    <TableHead>Pending With</TableHead>
                    <TableHead>Days Pending</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {samplePurchaseRequests.filter(pr => pr.status === 'pending_approval').map((pr) => {
                    const currentStep = pr.approvalWorkflow.find(step => step.status === 'pending');
                    const daysPending = currentStep ? 
                      Math.floor((new Date().getTime() - new Date(pr.requestDate).getTime()) / (1000 * 3600 * 24)) : 0;
                    
                    return (
                      <TableRow key={pr.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{pr.title}</div>
                            <div className="text-sm text-muted-foreground">{pr.prNumber}</div>
                            <div className="text-xs text-green-600">{formatCurrency(pr.totalValue)}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">Step {pr.currentApprovalStep}/{pr.approvalWorkflow.length}</div>
                          <div className="text-sm text-muted-foreground">
                            {currentStep?.approverRole}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{currentStep?.approverName}</div>
                            <div className="text-sm text-muted-foreground">{currentStep?.approverEmail}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className={`font-medium ${daysPending > 3 ? 'text-red-600' : daysPending > 2 ? 'text-orange-600' : 'text-green-600'}`}>
                            {daysPending} days
                          </div>
                          {daysPending > 3 && (
                            <Badge variant="destructive" className="text-xs">Overdue</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <Progress value={(pr.approvalWorkflow.filter(s => s.status === 'approved').length / pr.approvalWorkflow.length) * 100} className="h-2 w-20" />
                            <div className="text-xs text-muted-foreground">
                              {pr.approvalWorkflow.filter(s => s.status === 'approved').length}/{pr.approvalWorkflow.length} completed
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm">
                              <Send className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Eye className="h-3 w-3" />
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
          {/* Analytics Overview */}
          <div className="grid grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-medium">298</div>
                    <div className="text-sm text-muted-foreground">Total PRs (6 months)</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-medium">87%</div>
                    <div className="text-sm text-muted-foreground">Approval Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-8 w-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-medium">4.3</div>
                    <div className="text-sm text-muted-foreground">Avg Approval Time (days)</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-medium">₹101B</div>
                    <div className="text-sm text-muted-foreground">Total Value (6 months)</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly PR Trends</CardTitle>
                <CardDescription>Purchase request submissions and approvals over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={monthlyPRData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="submitted" stackId="1" stroke="#8884d8" fill="#8884d8" />
                    <Area type="monotone" dataKey="approved" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
                    <Area type="monotone" dataKey="rejected" stackId="1" stroke="#ffc658" fill="#ffc658" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly PR Value</CardTitle>
                <CardDescription>Total value of purchase requests by month</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyPRData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: number) => formatCurrency(value)} />
                    <Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
                <CardDescription>PR volume and value by department</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={departmentPRData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="department" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="prs" fill="#8884d8" name="PR Count" />
                    <Bar yAxisId="right" dataKey="value" fill="#82ca9d" name="Value (IDR)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Approval Time Performance</CardTitle>
                <CardDescription>Average approval time by step vs target</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={approvalTimeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="step" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="avgTime" fill="#8884d8" name="Actual Time (days)" />
                    <Bar dataKey="target" fill="#82ca9d" name="Target Time (days)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Performance Metrics Table */}
          <Card>
            <CardHeader>
              <CardTitle>Department Performance Details</CardTitle>
              <CardDescription>Detailed performance metrics by department</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead>Total PRs</TableHead>
                    <TableHead>Total Value</TableHead>
                    <TableHead>Avg Processing Time</TableHead>
                    <TableHead>Approval Rate</TableHead>
                    <TableHead>Performance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {departmentPRData.map((dept) => {
                    const approvalRate = Math.round(85 + Math.random() * 10); // Mock approval rate
                    const performance = dept.avgTime <= 4 ? 'excellent' : dept.avgTime <= 5 ? 'good' : 'needs_improvement';
                    
                    return (
                      <TableRow key={dept.department}>
                        <TableCell className="font-medium">{dept.department}</TableCell>
                        <TableCell>{dept.prs}</TableCell>
                        <TableCell>{formatCurrency(dept.value)}</TableCell>
                        <TableCell>{dept.avgTime} days</TableCell>
                        <TableCell>{approvalRate}%</TableCell>
                        <TableCell>
                          <Badge 
                            className={
                              performance === 'excellent' ? 'bg-green-100 text-green-800' :
                              performance === 'good' ? 'bg-blue-100 text-blue-800' :
                              'bg-orange-100 text-orange-800'
                            }
                          >
                            {performance === 'excellent' ? 'Excellent' :
                             performance === 'good' ? 'Good' : 'Needs Improvement'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {renderKPIDetailsModal()}
    </div>
  );
}