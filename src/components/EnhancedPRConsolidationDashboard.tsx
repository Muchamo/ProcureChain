import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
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
  Eye,
  Check,
  X,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Calculator,
  Building2,
  Package,
  Calendar,
  DollarSign,
  Users,
  Target,
  Award,
  Shield,
  Info,
  CheckCircle,
  XCircle,
  AlertCircle,
  Zap,
  Star,
  ThumbsUp,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Loader2,
  RefreshCw,
  Download,
  Send,
  Play,
  Pause,
  MoreHorizontal,
  Settings,
  ChevronRight,
  ChevronDown,
  Plus,
  Minus,
  Edit,
  Trash2,
  Save,
  FileText,
  Paperclip,
  Globe,
  Phone,
  Mail,
  MapPin,
  Clock,
  FileBarChart,
  Microscope
} from 'lucide-react';
import { DetailPRConsolidationWidget } from './DetailPRConsolidationWidget';
import { toast } from 'sonner';

// Types for Enhanced PR Consolidation
interface ConsolidationOpportunity {
  id: string;
  itemCode: string;
  itemName: string;
  category: string;
  prNumbers: string[];
  departments: string[];
  totalQuantity: number;
  estimatedSaving: number;
  currentPrice: number;
  negotiatedPrice: number;
  vendor: string;
  priority: 'high' | 'medium' | 'low';
  compatibility: number;
  riskLevel: 'low' | 'medium' | 'high';
  daysToExpiry: number;
  lastUpdated: string;
}

interface SavingsValidation {
  id: string;
  consolidationId: string;
  itemDescription: string;
  plannedSaving: number;
  verifiedSaving: number;
  confirmedSaving: number;
  status: 'pending_verification' | 'verified' | 'confirmed' | 'rejected';
  financeComments: string;
  submittedDate: string;
  verifiedDate?: string;
  confirmedDate?: string;
}

interface ApprovalWorkflow {
  id: string;
  consolidationId: string;
  prNumbers: string[];
  currentStep: number;
  totalSteps: number;
  status: 'pending' | 'in_progress' | 'approved' | 'rejected';
  approvals: {
    level: string;
    approver: string;
    status: 'pending' | 'approved' | 'rejected';
    date?: string;
    comments?: string;
  }[];
}

// Enhanced Props Interface
interface EnhancedPRConsolidationDashboardProps {
  onAutoDetectOpportunities?: () => void;
  onSubmitForApproval?: (consolidationData: any) => void;
  onOpenSavingsTracker?: () => void;
  onGenerateA3Report?: () => void;
  isAutoDetecting?: boolean;
  isSubmittingApproval?: boolean;
  isGeneratingA3Report?: boolean;
  savingsData?: any;
  a3ReportData?: any;
}

// Sample consolidation opportunities data
const sampleConsolidationOpportunities: ConsolidationOpportunity[] = [
  {
    id: 'opp-001',
    itemCode: 'BOLT-A-M12',
    itemName: 'Bolt A M12x50mm',
    category: 'Fasteners',
    prNumbers: ['PR-00231', 'PR-00241', 'PR-00251'],
    departments: ['Production', 'Engineering', 'Maintenance'],
    totalQuantity: 850,
    estimatedSaving: 120000,
    currentPrice: 1250,
    negotiatedPrice: 1100,
    vendor: 'PT Baja Kuat',
    priority: 'high',
    compatibility: 95,
    riskLevel: 'low',
    daysToExpiry: 5,
    lastUpdated: '2025-01-22'
  },
  {
    id: 'opp-002',
    itemCode: 'STEEL-5MM',
    itemName: 'Steel Plate 5mm',
    category: 'Raw Materials',
    prNumbers: ['PR-00305', 'PR-00312', 'PR-00318'],
    departments: ['Production', 'Engineering', 'QC'],
    totalQuantity: 2500,
    estimatedSaving: 850000,
    currentPrice: 125000,
    negotiatedPrice: 115000,
    vendor: 'PT Steel Indonesia',
    priority: 'high',
    compatibility: 88,
    riskLevel: 'low',
    daysToExpiry: 8,
    lastUpdated: '2025-01-20'
  },
  {
    id: 'opp-003',
    itemCode: 'SAFETY-001',
    itemName: 'Safety Equipment Set',
    category: 'Safety Equipment',
    prNumbers: ['PR-00325', 'PR-00332'],
    departments: ['HSE', 'Production'],
    totalQuantity: 150,
    estimatedSaving: 450000,
    currentPrice: 85000,
    negotiatedPrice: 75000,
    vendor: 'PT Safety Pro',
    priority: 'medium',
    compatibility: 92,
    riskLevel: 'low',
    daysToExpiry: 12,
    lastUpdated: '2025-01-18'
  },
  {
    id: 'opp-004',
    itemCode: 'VALVE-25MM',
    itemName: 'Ball Valve 25mm',
    category: 'Plumbing',
    prNumbers: ['PR-00345', 'PR-00352'],
    departments: ['Maintenance', 'Engineering'],
    totalQuantity: 80,
    estimatedSaving: 280000,
    currentPrice: 125000,
    negotiatedPrice: 110000,
    vendor: 'PT Valve Solutions',
    priority: 'medium',
    compatibility: 85,
    riskLevel: 'medium',
    daysToExpiry: 15,
    lastUpdated: '2025-01-15'
  },
  {
    id: 'opp-005',
    itemCode: 'CABLE-10MM',
    itemName: 'Electrical Cable 10mm',
    category: 'Electrical',
    prNumbers: ['PR-00367', 'PR-00372', 'PR-00378'],
    departments: ['Electrical', 'Maintenance', 'Engineering'],
    totalQuantity: 500,
    estimatedSaving: 180000,
    currentPrice: 45000,
    negotiatedPrice: 42000,
    vendor: 'PT Cable Indo',
    priority: 'low',
    compatibility: 90,
    riskLevel: 'low',
    daysToExpiry: 20,
    lastUpdated: '2025-01-12'
  }
];

// Sample savings tracking data
const sampleSavingsValidations: SavingsValidation[] = [
  {
    id: 'sav-001',
    consolidationId: 'CONS-2024-12-001',
    itemDescription: 'Bolt A M12x50mm - Manufacturing & Engineering',
    plannedSaving: 120000,
    verifiedSaving: 115000,
    confirmedSaving: 115000,
    status: 'confirmed',
    financeComments: 'Historical price analysis validated. Bulk discount confirmed with vendor.',
    submittedDate: '2024-12-10',
    verifiedDate: '2024-12-12',
    confirmedDate: '2024-12-15'
  },
  {
    id: 'sav-002',
    consolidationId: 'CONS-2025-01-001',
    itemDescription: 'Steel Plate 5mm - Production Line Upgrade',
    plannedSaving: 850000,
    verifiedSaving: 780000,
    confirmedSaving: 0,
    status: 'verified',
    financeComments: 'Verified saving calculation. Awaiting final delivery confirmation.',
    submittedDate: '2025-01-15',
    verifiedDate: '2025-01-20'
  },
  {
    id: 'sav-003',
    consolidationId: 'CONS-2025-01-002',
    itemDescription: 'Safety Equipment - Multi Department',
    plannedSaving: 450000,
    verifiedSaving: 0,
    confirmedSaving: 0,
    status: 'pending_verification',
    financeComments: 'Pending price verification from Finance team.',
    submittedDate: '2025-01-22'
  }
];

// Sample approval workflows
const sampleApprovalWorkflows: ApprovalWorkflow[] = [
  {
    id: 'appr-001',
    consolidationId: 'CONS-2025-01-003',
    prNumbers: ['PR-00231', 'PR-00241', 'PR-00251'],
    currentStep: 2,
    totalSteps: 3,
    status: 'in_progress',
    approvals: [
      {
        level: 'Procurement Manager',
        approver: 'Sarah Johnson',
        status: 'approved',
        date: '2025-01-23',
        comments: 'Good consolidation opportunity with solid savings'
      },
      {
        level: 'Budget Holder',
        approver: 'Michael Chen',
        status: 'approved',
        date: '2025-01-24',
        comments: 'Budget allocation confirmed for consolidated purchase'
      },
      {
        level: 'Finance Controller',
        approver: 'Jennifer Walsh',
        status: 'pending'
      }
    ]
  },
  {
    id: 'appr-002',
    consolidationId: 'CONS-2025-01-004',
    prNumbers: ['PR-00305', 'PR-00312', 'PR-00318'],
    currentStep: 1,
    totalSteps: 3,
    status: 'pending',
    approvals: [
      {
        level: 'Procurement Manager',
        approver: 'Sarah Johnson',
        status: 'pending'
      },
      {
        level: 'Budget Holder',
        approver: 'David Wilson',
        status: 'pending'
      },
      {
        level: 'Finance Controller',
        approver: 'Jennifer Walsh',
        status: 'pending'
      }
    ]
  }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function EnhancedPRConsolidationDashboard({
  onAutoDetectOpportunities,
  onSubmitForApproval,
  onOpenSavingsTracker,
  onGenerateA3Report,
  isAutoDetecting = false,
  isSubmittingApproval = false,
  isGeneratingA3Report = false,
  savingsData,
  a3ReportData
}: EnhancedPRConsolidationDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedOpportunities, setSelectedOpportunities] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showOpportunityDetails, setShowOpportunityDetails] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState<ConsolidationOpportunity | null>(null);
  const [showDetailPRConsolidation, setShowDetailPRConsolidation] = useState(false);

  // Listen for custom events to switch tabs
  useEffect(() => {
    const handleSwitchToSavingsTracker = () => {
      setActiveTab('savings-tracker');
    };

    const handleSwitchToAnalytics = () => {
      setActiveTab('audit-trail');
    };

    window.addEventListener('switchToSavingsTracker', handleSwitchToSavingsTracker);
    window.addEventListener('switchToAnalytics', handleSwitchToAnalytics);

    return () => {
      window.removeEventListener('switchToSavingsTracker', handleSwitchToSavingsTracker);
      window.removeEventListener('switchToAnalytics', handleSwitchToAnalytics);
    };
  }, []);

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

  const getPriorityBadge = (priority: string) => {
    const config = {
      high: { label: 'High', className: 'bg-red-100 text-red-800' },
      medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-800' },
      low: { label: 'Low', className: 'bg-green-100 text-green-800' }
    };
    
    const { label, className } = config[priority as keyof typeof config] || config.medium;
    return <Badge className={className}>{label}</Badge>;
  };

  const getRiskBadge = (risk: string) => {
    const config = {
      low: { label: 'Low Risk', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      medium: { label: 'Medium Risk', className: 'bg-yellow-100 text-yellow-800', icon: AlertCircle },
      high: { label: 'High Risk', className: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const { label, className, icon: Icon } = config[risk as keyof typeof config] || config.medium;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    const config = {
      pending_verification: { label: 'Pending Verification', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      verified: { label: 'Verified', className: 'bg-blue-100 text-blue-800', icon: CheckCircle },
      confirmed: { label: 'Confirmed', className: 'bg-green-100 text-green-800', icon: Award },
      rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800', icon: XCircle },
      pending: { label: 'Pending', className: 'bg-gray-100 text-gray-800', icon: Clock },
      in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-800', icon: Activity },
      approved: { label: 'Approved', className: 'bg-green-100 text-green-800', icon: CheckCircle }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.pending;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getUrgencyIndicator = (daysToExpiry: number) => {
    if (daysToExpiry <= 3) {
      return <Badge className="bg-red-100 text-red-800">⚠️ {daysToExpiry} days left</Badge>;
    } else if (daysToExpiry <= 7) {
      return <Badge className="bg-yellow-100 text-yellow-800">⏰ {daysToExpiry} days left</Badge>;
    } else {
      return <Badge className="bg-green-100 text-green-800">✅ {daysToExpiry} days left</Badge>;
    }
  };

  const filteredOpportunities = sampleConsolidationOpportunities.filter(opp => {
    const matchesSearch = opp.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opp.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opp.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || opp.category === categoryFilter;
    const matchesPriority = priorityFilter === 'all' || opp.priority === priorityFilter;
    
    return matchesSearch && matchesCategory && matchesPriority;
  });

  const handleSelectOpportunity = (oppId: string) => {
    setSelectedOpportunities(prev => 
      prev.includes(oppId) 
        ? prev.filter(id => id !== oppId)
        : [...prev, oppId]
    );
  };

  const handleSelectAll = () => {
    if (selectedOpportunities.length === filteredOpportunities.length) {
      setSelectedOpportunities([]);
    } else {
      setSelectedOpportunities(filteredOpportunities.map(opp => opp.id));
    }
  };

  const handleViewOpportunity = (opportunity: ConsolidationOpportunity) => {
    setSelectedOpportunity(opportunity);
    setShowOpportunityDetails(true);
  };

  const handleConsolidateToForPO = () => {
    if (selectedOpportunities.length === 0) {
      toast.error('Please select at least one consolidation opportunity');
      return;
    }

    const selectedData = {
      selectedPRs: selectedOpportunities,
      totalSaving: selectedOpportunities.reduce((sum, oppId) => {
        const opp = sampleConsolidationOpportunities.find(o => o.id === oppId);
        return sum + (opp?.estimatedSaving || 0);
      }, 0)
    };

    if (onSubmitForApproval) {
      onSubmitForApproval(selectedData);
    }
  };

  const handleOpenDetailPRConsolidation = () => {
    setShowDetailPRConsolidation(true);
  };

  const handleCloseDetailPRConsolidation = () => {
    setShowDetailPRConsolidation(false);
  };

  const handleDetailPRConsolidationSelect = (selectedPRs: any[], scenario: any) => {
    toast.success('Consolidation scenario selected from detailed analysis', {
      duration: 3000,
      description: `${selectedPRs.length} PRs with ${formatCurrency(scenario.estimatedSavings)} estimated savings`
    });
    
    // You can update the main state here if needed
    setShowDetailPRConsolidation(false);
  };

  // Calculate overview metrics
  const overviewMetrics = {
    totalOpportunities: sampleConsolidationOpportunities.length,
    totalPotentialSavings: sampleConsolidationOpportunities.reduce((sum, opp) => sum + opp.estimatedSaving, 0),
    highPriorityCount: sampleConsolidationOpportunities.filter(opp => opp.priority === 'high').length,
    urgentCount: sampleConsolidationOpportunities.filter(opp => opp.daysToExpiry <= 7).length,
    averageCompatibility: Math.round(
      sampleConsolidationOpportunities.reduce((sum, opp) => sum + opp.compatibility, 0) / 
      sampleConsolidationOpportunities.length
    )
  };

  const savingsOverviewMetrics = savingsData ? {
    totalConfirmedSavings: savingsData.summary?.totalConfirmedSavings || 0,
    totalPendingVerification: savingsData.summary?.totalPendingVerification || 0,
    averageSavingsRate: savingsData.summary?.averageSavingsRate || 0,
    consolidationsYTD: savingsData.summary?.consolidationsYTD || 0,
    targetAchievement: savingsData.summary?.targetAchievement || 0
  } : {
    totalConfirmedSavings: 42000000,
    totalPendingVerification: 45000000,
    averageSavingsRate: 15.8,
    consolidationsYTD: 18,
    targetAchievement: 78
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Enhanced PR Consolidation & Real Savings</h2>
          <p className="text-muted-foreground">
            Advanced PR consolidation with real-time savings validation, multi-level approval workflow, and comprehensive A3 reporting
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleOpenDetailPRConsolidation}>
            <Microscope className="h-4 w-4 mr-2" />
            Detail PR Analysis
          </Button>
          <Button 
            variant="outline" 
            onClick={onAutoDetectOpportunities}
            disabled={isAutoDetecting}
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
          <Button 
            onClick={handleConsolidateToForPO}
            disabled={selectedOpportunities.length === 0 || isSubmittingApproval}
          >
            {isSubmittingApproval ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Submit for Approval
              </>
            )}
          </Button>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{overviewMetrics.totalOpportunities}</div>
                <div className="text-sm text-muted-foreground">Total Opportunities</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-lg font-medium text-green-600">
                  {formatCurrency(overviewMetrics.totalPotentialSavings).replace('Rp', '').trim().slice(0, -3)}M
                </div>
                <div className="text-sm text-muted-foreground">Potential Savings</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-8 w-8 text-red-600" />
              <div>
                <div className="text-2xl font-medium text-red-600">{overviewMetrics.highPriorityCount}</div>
                <div className="text-sm text-muted-foreground">High Priority</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium text-orange-600">{overviewMetrics.urgentCount}</div>
                <div className="text-sm text-muted-foreground">Urgent (&lt;7 days)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Award className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium text-purple-600">{overviewMetrics.averageCompatibility}%</div>
                <div className="text-sm text-muted-foreground">Avg Compatibility</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Consolidation Opportunities</TabsTrigger>
          <TabsTrigger value="savings-tracker">Savings Tracker & Validation</TabsTrigger>
          <TabsTrigger value="approval-workflow">Multi-Level Approval Workflow</TabsTrigger>
          <TabsTrigger value="audit-trail">Audit Trail & Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search opportunities..."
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
                    <SelectItem value="Fasteners">Fasteners</SelectItem>
                    <SelectItem value="Raw Materials">Raw Materials</SelectItem>
                    <SelectItem value="Safety Equipment">Safety Equipment</SelectItem>
                    <SelectItem value="Plumbing">Plumbing</SelectItem>
                    <SelectItem value="Electrical">Electrical</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="low">Low Priority</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" onClick={handleSelectAll}>
                  {selectedOpportunities.length === filteredOpportunities.length ? 'Deselect All' : 'Select All'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Consolidation Opportunities Table */}
          <Card>
            <CardHeader>
              <CardTitle>Consolidation Opportunities</CardTitle>
              <CardDescription>
                Available PR consolidation opportunities with estimated savings and compatibility scoring
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">Select</TableHead>
                    <TableHead>Item Details</TableHead>
                    <TableHead>PRs & Departments</TableHead>
                    <TableHead>Financial Impact</TableHead>
                    <TableHead>Compatibility</TableHead>
                    <TableHead>Priority & Urgency</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOpportunities.map((opportunity) => (
                    <TableRow key={opportunity.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedOpportunities.includes(opportunity.id)}
                          onCheckedChange={() => handleSelectOpportunity(opportunity.id)}
                        />
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{opportunity.itemName}</div>
                          <div className="text-sm text-muted-foreground">{opportunity.itemCode}</div>
                          <div className="text-sm text-muted-foreground">{opportunity.category}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="flex flex-wrap gap-1 mb-1">
                            {opportunity.prNumbers.map(pr => (
                              <Badge key={pr} variant="outline" className="text-xs">{pr}</Badge>
                            ))}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {opportunity.departments.join(', ')}
                          </div>
                          <div className="text-sm">Qty: {opportunity.totalQuantity.toLocaleString()}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-green-600">
                            {formatCurrency(opportunity.estimatedSaving)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {formatCurrency(opportunity.currentPrice)} → {formatCurrency(opportunity.negotiatedPrice)}
                          </div>
                          <div className="text-xs text-green-600">
                            {(((opportunity.currentPrice - opportunity.negotiatedPrice) / opportunity.currentPrice) * 100).toFixed(1)}% savings
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Progress value={opportunity.compatibility} className="w-16" />
                            <span className="text-sm">{opportunity.compatibility}%</span>
                          </div>
                          {getRiskBadge(opportunity.riskLevel)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {getPriorityBadge(opportunity.priority)}
                          {getUrgencyIndicator(opportunity.daysToExpiry)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleViewOpportunity(opportunity)}>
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

        <TabsContent value="savings-tracker" className="space-y-6">
          {/* Savings Overview Cards */}
          <div className="grid grid-cols-5 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-lg font-medium text-green-600">
                      {formatCurrency(savingsOverviewMetrics.totalConfirmedSavings).replace('Rp', '').trim().slice(0, -3)}M
                    </div>
                    <div className="text-sm text-muted-foreground">Confirmed Savings</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-8 w-8 text-yellow-600" />
                  <div>
                    <div className="text-lg font-medium text-yellow-600">
                      {formatCurrency(savingsOverviewMetrics.totalPendingVerification).replace('Rp', '').trim().slice(0, -3)}M
                    </div>
                    <div className="text-sm text-muted-foreground">Pending Verification</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-medium text-blue-600">{savingsOverviewMetrics.averageSavingsRate}%</div>
                    <div className="text-sm text-muted-foreground">Avg Savings Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Package className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-medium text-purple-600">{savingsOverviewMetrics.consolidationsYTD}</div>
                    <div className="text-sm text-muted-foreground">Consolidations YTD</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Target className="h-8 w-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-medium text-orange-600">{savingsOverviewMetrics.targetAchievement}%</div>
                    <div className="text-sm text-muted-foreground">Target Achievement</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Savings Validation Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Savings Tracker & Finance Validation</CardTitle>
                  <CardDescription>
                    Real-time tracking of consolidation savings with Finance validation workflow
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={onOpenSavingsTracker}>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Open Savings Tracker
                  </Button>
                  <Button variant="outline" onClick={onGenerateA3Report} disabled={isGeneratingA3Report}>
                    {isGeneratingA3Report ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <FileBarChart className="h-4 w-4 mr-2" />
                        Generate A3 Report
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Consolidation Details</TableHead>
                    <TableHead>Planned vs Verified Savings</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Finance Comments</TableHead>
                    <TableHead>Timeline</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(savingsData?.recentSavings || sampleSavingsValidations).map((validation) => (
                    <TableRow key={validation.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{validation.itemDescription}</div>
                          <div className="text-sm text-muted-foreground">{validation.consolidationId}</div>
                          {validation.prNumbers && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {validation.prNumbers.map((pr: string) => (
                                <Badge key={pr} variant="outline" className="text-xs">{pr}</Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">Planned:</span>
                            <span className="font-medium">{formatCurrency(validation.plannedSaving)}</span>
                          </div>
                          {validation.verifiedSaving > 0 && (
                            <div className="flex items-center gap-2">
                              <span className="text-sm">Verified:</span>
                              <span className="font-medium text-blue-600">{formatCurrency(validation.verifiedSaving)}</span>
                            </div>
                          )}
                          {validation.confirmedSaving > 0 && (
                            <div className="flex items-center gap-2">
                              <span className="text-sm">Confirmed:</span>
                              <span className="font-medium text-green-600">{formatCurrency(validation.confirmedSaving)}</span>
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(validation.status)}</TableCell>
                      <TableCell>
                        <div className="text-sm max-w-xs">
                          {validation.financeComments}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm space-y-1">
                          <div>Submitted: {formatDate(validation.submittedDate)}</div>
                          {validation.verifiedDate && (
                            <div>Verified: {formatDate(validation.verifiedDate)}</div>
                          )}
                          {validation.confirmedDate && (
                            <div>Confirmed: {formatDate(validation.confirmedDate)}</div>
                          )}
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

        <TabsContent value="approval-workflow" className="space-y-6">
          {/* Current Workflows */}
          <Card>
            <CardHeader>
              <CardTitle>Multi-Level Approval Workflows</CardTitle>
              <CardDescription>
                Track consolidation approvals across Procurement Manager, Budget Holder, and Finance Controller
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sampleApprovalWorkflows.map((workflow) => (
                  <Card key={workflow.id} className="border">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="font-medium">{workflow.consolidationId}</div>
                          <div className="text-sm text-muted-foreground">
                            PRs: {workflow.prNumbers.join(', ')}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusBadge(workflow.status)}
                          <div className="text-sm text-muted-foreground">
                            Step {workflow.currentStep} of {workflow.totalSteps}
                          </div>
                        </div>
                      </div>

                      {/* Progress Steps */}
                      <div className="space-y-3">
                        {workflow.approvals.map((approval, index) => (
                          <div key={index} className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              {approval.status === 'approved' && (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              )}
                              {approval.status === 'rejected' && (
                                <XCircle className="h-5 w-5 text-red-600" />
                              )}
                              {approval.status === 'pending' && (
                                <Clock className="h-5 w-5 text-yellow-600" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <div>
                                  <div className="font-medium">{approval.level}</div>
                                  <div className="text-sm text-muted-foreground">{approval.approver}</div>
                                </div>
                                <div className="text-right">
                                  {getStatusBadge(approval.status)}
                                  {approval.date && (
                                    <div className="text-xs text-muted-foreground mt-1">
                                      {formatDate(approval.date)}
                                    </div>
                                  )}
                                </div>
                              </div>
                              {approval.comments && (
                                <div className="text-sm text-muted-foreground mt-1 bg-gray-50 p-2 rounded">
                                  {approval.comments}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Approval Progress</span>
                          <span>{Math.round((workflow.currentStep / workflow.totalSteps) * 100)}%</span>
                        </div>
                        <Progress value={(workflow.currentStep / workflow.totalSteps) * 100} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Approval History Summary */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Approval Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-xl font-medium text-green-600">15</div>
                    <div className="text-sm text-muted-foreground">Approved</div>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <div className="text-xl font-medium text-yellow-600">3</div>
                    <div className="text-sm text-muted-foreground">Pending</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-xl font-medium text-blue-600">2.5</div>
                    <div className="text-sm text-muted-foreground">Avg Days</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-xl font-medium text-purple-600">94%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Approval Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={150}>
                  <LineChart data={[
                    { month: 'Oct', approved: 8, rejected: 1 },
                    { month: 'Nov', approved: 12, rejected: 0 },
                    { month: 'Dec', approved: 15, rejected: 2 },
                    { month: 'Jan', approved: 18, rejected: 1 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="approved" stroke="#10B981" strokeWidth={2} />
                    <Line type="monotone" dataKey="rejected" stroke="#EF4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="audit-trail" className="space-y-6">
          {/* Audit Overview */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Activity className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-medium">247</div>
                    <div className="text-sm text-muted-foreground">Total Activities</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-medium">100%</div>
                    <div className="text-sm text-muted-foreground">Compliance Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-medium">18</div>
                    <div className="text-sm text-muted-foreground">A3 Reports</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Award className="h-8 w-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-medium">4.8</div>
                    <div className="text-sm text-muted-foreground">Quality Score</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Activity Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>Comprehensive Audit Trail</CardTitle>
              <CardDescription>
                Complete activity tracking with compliance reporting and audit management
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <div className="font-medium">Consolidation CONS-2025-01-001 completed</div>
                      <div className="text-sm text-muted-foreground">Steel Plate 5mm consolidation with IDR 780K verified savings</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">Jennifer Walsh</div>
                    <div className="text-xs text-muted-foreground">2025-01-24, 14:30</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Send className="h-5 w-5 text-blue-600" />
                    <div>
                      <div className="font-medium">Approval submitted for multi-level review</div>
                      <div className="text-sm text-muted-foreground">Bolt A M12x50mm consolidation (PR-00231, PR-00241, PR-00251)</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">Sarah Johnson</div>
                    <div className="text-xs text-muted-foreground">2025-01-24, 11:15</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-yellow-600" />
                    <div>
                      <div className="font-medium">Auto-detection identified 8 new opportunities</div>
                      <div className="text-sm text-muted-foreground">Total potential savings: IDR 2.45M across 5 categories</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">System</div>
                    <div className="text-xs text-muted-foreground">2025-01-24, 09:00</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-purple-600" />
                    <div>
                      <div className="font-medium">A3 Report generated for Q1 2025 cost reduction</div>
                      <div className="text-sm text-muted-foreground">Comprehensive PDCA analysis with 81.7% target achievement</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm">Carlos Rivera</div>
                    <div className="text-xs text-muted-foreground">2025-01-23, 16:45</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* A3 Report Integration */}
          {a3ReportData && (
            <Card className="border-purple-200 bg-purple-50">
              <CardHeader>
                <CardTitle className="text-purple-800 flex items-center gap-2">
                  <FileBarChart className="h-5 w-5" />
                  Current A3 Report: {a3ReportData.title}
                </CardTitle>
                <CardDescription>
                  {a3ReportData.reportId} • Created by {a3ReportData.createdBy} • {formatDate(a3ReportData.createdDate)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-white rounded">
                    <div className="text-lg font-medium text-purple-600">
                      {formatCurrency(a3ReportData.results.actualSavings)}
                    </div>
                    <div className="text-sm text-muted-foreground">Actual Savings</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded">
                    <div className="text-lg font-medium text-purple-600">
                      {formatCurrency(a3ReportData.results.targetSavings)}
                    </div>
                    <div className="text-sm text-muted-foreground">Target Savings</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded">
                    <div className="text-lg font-medium text-purple-600">{a3ReportData.results.achievementRate}%</div>
                    <div className="text-sm text-muted-foreground">Achievement Rate</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded">
                    <Button variant="outline" size="sm">
                      <Download className="h-3 w-3 mr-1" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Detail PR Consolidation Widget */}
      {showDetailPRConsolidation && (
        <DetailPRConsolidationWidget
          onClose={handleCloseDetailPRConsolidation}
          onConsolidateSelected={handleDetailPRConsolidationSelect}
        />
      )}

      {/* Opportunity Details Modal */}
      <Dialog open={showOpportunityDetails} onOpenChange={setShowOpportunityDetails}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Consolidation Opportunity Details
            </DialogTitle>
            <DialogDescription>
              {selectedOpportunity?.itemName} • {selectedOpportunity?.itemCode}
            </DialogDescription>
          </DialogHeader>
          
          {selectedOpportunity && (
            <div className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Item Information</h4>
                  <div className="space-y-1 text-sm">
                    <div><strong>Item Code:</strong> {selectedOpportunity.itemCode}</div>
                    <div><strong>Item Name:</strong> {selectedOpportunity.itemName}</div>
                    <div><strong>Category:</strong> {selectedOpportunity.category}</div>
                    <div><strong>Total Quantity:</strong> {selectedOpportunity.totalQuantity.toLocaleString()}</div>
                    <div><strong>Vendor:</strong> {selectedOpportunity.vendor}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Financial Impact</h4>
                  <div className="space-y-1 text-sm">
                    <div><strong>Current Price:</strong> {formatCurrency(selectedOpportunity.currentPrice)}</div>
                    <div><strong>Negotiated Price:</strong> {formatCurrency(selectedOpportunity.negotiatedPrice)}</div>
                    <div><strong>Unit Savings:</strong> {formatCurrency(selectedOpportunity.currentPrice - selectedOpportunity.negotiatedPrice)}</div>
                    <div><strong>Total Savings:</strong> <span className="text-green-600 font-medium">{formatCurrency(selectedOpportunity.estimatedSaving)}</span></div>
                    <div><strong>Savings %:</strong> <span className="text-green-600 font-medium">{(((selectedOpportunity.currentPrice - selectedOpportunity.negotiatedPrice) / selectedOpportunity.currentPrice) * 100).toFixed(1)}%</span></div>
                  </div>
                </div>
              </div>

              {/* PRs and Departments */}
              <div>
                <h4 className="font-medium mb-2">Purchase Requests</h4>
                <div className="space-y-2">
                  {selectedOpportunity.prNumbers.map((pr, index) => (
                    <div key={pr} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{pr}</Badge>
                        <span className="text-sm">{selectedOpportunity.departments[index]}</span>
                      </div>
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Assessment */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded">
                  <div className="text-lg font-medium text-blue-600">{selectedOpportunity.compatibility}%</div>
                  <div className="text-sm text-muted-foreground">Compatibility</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded">
                  <div className="text-lg font-medium">{getRiskBadge(selectedOpportunity.riskLevel)}</div>
                  <div className="text-sm text-muted-foreground">Risk Level</div>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded">
                  <div className="text-lg font-medium text-orange-600">{selectedOpportunity.daysToExpiry}</div>
                  <div className="text-sm text-muted-foreground">Days to Expiry</div>
                </div>
              </div>

              {/* Priority and Status */}
              <div className="flex items-center gap-4">
                {getPriorityBadge(selectedOpportunity.priority)}
                {getUrgencyIndicator(selectedOpportunity.daysToExpiry)}
                <div className="text-sm text-muted-foreground">
                  Last updated: {formatDate(selectedOpportunity.lastUpdated)}
                </div>
              </div>
            </div>
          )}
          
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowOpportunityDetails(false)}>
              Close
            </Button>
            {selectedOpportunity && (
              <Button onClick={() => {
                handleSelectOpportunity(selectedOpportunity.id);
                setShowOpportunityDetails(false);
              }}>
                {selectedOpportunities.includes(selectedOpportunity.id) ? 'Remove from' : 'Add to'} Selection
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}