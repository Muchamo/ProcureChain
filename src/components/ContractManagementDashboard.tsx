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
  Edit,
  Plus,
  FileText,
  Download,
  Send,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  DollarSign,
  Calendar,
  Building2,
  User,
  Award,
  Target,
  Activity,
  BarChart3,
  Settings,
  Bell,
  Shield,
  Scale,
  BookOpen,
  FileCheck,
  Gavel,
  PenTool,
  Clipboard,
  Archive,
  RefreshCw,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Star,
  ThumbsUp,
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  Globe,
  Calendar as CalendarIcon,
  Truck,
  Package,
  CreditCard,
  Banknote,
  Receipt,
  Loader2,
  Save,
  Upload,
  Paperclip,
  Copy,
  Trash2
} from 'lucide-react';
import { toast } from 'sonner';

// Types for Contract Management
interface Contract {
  id: string;
  contractNumber: string;
  title: string;
  vendor: string;
  department: string;
  contractType: 'Service' | 'Supply' | 'Maintenance' | 'Consulting' | 'License';
  status: 'Draft' | 'Under Review' | 'Active' | 'Expired' | 'Terminated' | 'Renewal Pending';
  startDate: string;
  endDate: string;
  value: number;
  currency: string;
  renewalDate?: string;
  autoRenewal: boolean;
  paymentTerms: string;
  slaScore: number;
  complianceScore: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  manager: string;
  documents: string[];
  lastReviewed: string;
  nextReview: string;
}

interface ContractTemplate {
  id: string;
  templateName: string;
  templateType: 'Service Agreement' | 'Supply Contract' | 'NDA' | 'Consulting Agreement' | 'License Agreement' | 'Purchase Order Template';
  category: string;
  description: string;
  version: string;
  createdBy: string;
  createdDate: string;
  lastModified: string;
  isActive: boolean;
  usageCount: number;
  clauses: string[];
  standardTerms: {
    paymentTerms: string;
    deliveryTerms: string;
    warrantyClauses: string;
    liabilityClause: string;
    terminationClause: string;
  };
}

interface SLAMetric {
  id: string;
  contractId: string;
  metricName: string;
  targetValue: number;
  actualValue: number;
  unit: string;
  frequency: 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly';
  status: 'Met' | 'Missed' | 'At Risk';
  lastMeasured: string;
  trend: 'Improving' | 'Stable' | 'Declining';
}

// Sample contract data
const sampleContracts: Contract[] = [
  {
    id: 'contract-001',
    contractNumber: 'CON-2024-001',
    title: 'IT Support Services Contract',
    vendor: 'PT Tech Solutions',
    department: 'IT',
    contractType: 'Service',
    status: 'Active',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    value: 500000000,
    currency: 'IDR',
    renewalDate: '2024-11-01',
    autoRenewal: true,
    paymentTerms: 'Monthly',
    slaScore: 92,
    complianceScore: 88,
    riskLevel: 'Low',
    manager: 'IT Manager',
    documents: ['Contract_Agreement.pdf', 'SLA_Terms.pdf', 'Technical_Specs.pdf'],
    lastReviewed: '2024-06-15',
    nextReview: '2024-12-15'
  },
  {
    id: 'contract-002',
    contractNumber: 'CON-2024-002',
    title: 'Office Cleaning Services',
    vendor: 'CV Clean Master',
    department: 'Facility',
    contractType: 'Service',
    status: 'Active',
    startDate: '2024-03-01',
    endDate: '2025-02-28',
    value: 120000000,
    currency: 'IDR',
    renewalDate: '2025-01-01',
    autoRenewal: false,
    paymentTerms: 'Monthly',
    slaScore: 85,
    complianceScore: 90,
    riskLevel: 'Low',
    manager: 'Facility Manager',
    documents: ['Service_Agreement.pdf', 'Scope_of_Work.pdf'],
    lastReviewed: '2024-09-01',
    nextReview: '2024-12-01'
  },
  {
    id: 'contract-003',
    contractNumber: 'CON-2024-003',
    title: 'Raw Material Supply Agreement',
    vendor: 'PT Steel Indonesia',
    department: 'Production',
    contractType: 'Supply',
    status: 'Renewal Pending',
    startDate: '2023-06-01',
    endDate: '2024-05-31',
    value: 2500000000,
    currency: 'IDR',
    renewalDate: '2024-04-01',
    autoRenewal: false,
    paymentTerms: '45 days',
    slaScore: 78,
    complianceScore: 85,
    riskLevel: 'Medium',
    manager: 'Procurement Manager',
    documents: ['Supply_Agreement.pdf', 'Quality_Standards.pdf', 'Delivery_Terms.pdf'],
    lastReviewed: '2024-03-15',
    nextReview: '2024-06-15'
  },
  {
    id: 'contract-004',
    contractNumber: 'CON-2024-004',
    title: 'Security Services Contract',
    vendor: 'PT Security Pro',
    department: 'Security',
    contractType: 'Service',
    status: 'Under Review',
    startDate: '2024-08-01',
    endDate: '2025-07-31',
    value: 300000000,
    currency: 'IDR',
    autoRenewal: true,
    paymentTerms: 'Monthly',
    slaScore: 0,
    complianceScore: 0,
    riskLevel: 'Medium',
    manager: 'Security Manager',
    documents: ['Draft_Agreement.pdf', 'Security_Requirements.pdf'],
    lastReviewed: '2024-07-15',
    nextReview: '2024-08-15'
  },
  {
    id: 'contract-005',
    contractNumber: 'CON-2023-087',
    title: 'Software License Agreement',
    vendor: 'Microsoft Indonesia',
    department: 'IT',
    contractType: 'License',
    status: 'Expired',
    startDate: '2023-01-01',
    endDate: '2023-12-31',
    value: 450000000,
    currency: 'IDR',
    autoRenewal: false,
    paymentTerms: 'Annual',
    slaScore: 95,
    complianceScore: 92,
    riskLevel: 'Low',
    manager: 'IT Manager',
    documents: ['License_Agreement.pdf', 'Usage_Rights.pdf'],
    lastReviewed: '2023-11-15',
    nextReview: '2024-01-15'
  }
];

// Sample contract templates
const sampleTemplates: ContractTemplate[] = [
  {
    id: 'template-001',
    templateName: 'Standard Service Agreement',
    templateType: 'Service Agreement',
    category: 'Services',
    description: 'Standard template for service-based contracts with SLA requirements',
    version: '2.1',
    createdBy: 'Legal Team',
    createdDate: '2024-01-15',
    lastModified: '2024-06-20',
    isActive: true,
    usageCount: 15,
    clauses: ['Service Level Agreement', 'Payment Terms', 'Termination Clause', 'Liability Limitations'],
    standardTerms: {
      paymentTerms: 'Net 30 days',
      deliveryTerms: 'As per schedule',
      warrantyClauses: 'Service warranty for defects',
      liabilityClause: 'Limited to contract value',
      terminationClause: '30 days notice required'
    }
  },
  {
    id: 'template-002',
    templateName: 'Supply Agreement Template',
    templateType: 'Supply Contract',
    category: 'Procurement',
    description: 'Template for goods and materials supply agreements',
    version: '1.5',
    createdBy: 'Procurement Team',
    createdDate: '2024-02-01',
    lastModified: '2024-07-10',
    isActive: true,
    usageCount: 8,
    clauses: ['Quality Standards', 'Delivery Terms', 'Payment Schedule', 'Force Majeure'],
    standardTerms: {
      paymentTerms: 'Net 45 days',
      deliveryTerms: 'FOB Destination',
      warrantyClauses: 'Material warranty 12 months',
      liabilityClause: 'Mutual liability limitations',
      terminationClause: '60 days notice for breach'
    }
  },
  {
    id: 'template-003',
    templateName: 'Non-Disclosure Agreement',
    templateType: 'NDA',
    category: 'Legal',
    description: 'Standard NDA template for confidential information protection',
    version: '3.0',
    createdBy: 'Legal Department',
    createdDate: '2024-01-10',
    lastModified: '2024-05-15',
    isActive: true,
    usageCount: 25,
    clauses: ['Confidentiality Obligations', 'Permitted Disclosures', 'Return of Information', 'Duration'],
    standardTerms: {
      paymentTerms: 'N/A',
      deliveryTerms: 'N/A',
      warrantyClauses: 'N/A',
      liabilityClause: 'Breach damages as applicable',
      terminationClause: 'Automatic upon project completion'
    }
  }
];

// Sample SLA data
const sampleSLAMetrics: SLAMetric[] = [
  {
    id: 'sla-001',
    contractId: 'contract-001',
    metricName: 'Response Time',
    targetValue: 4,
    actualValue: 3.2,
    unit: 'hours',
    frequency: 'Daily',
    status: 'Met',
    lastMeasured: '2024-07-22',
    trend: 'Improving'
  },
  {
    id: 'sla-002',
    contractId: 'contract-001',
    metricName: 'Resolution Rate',
    targetValue: 95,
    actualValue: 92,
    unit: '%',
    frequency: 'Weekly',
    status: 'At Risk',
    lastMeasured: '2024-07-22',
    trend: 'Stable'
  },
  {
    id: 'sla-003',
    contractId: 'contract-002',
    metricName: 'Cleaning Quality Score',
    targetValue: 90,
    actualValue: 85,
    unit: 'score',
    frequency: 'Monthly',
    status: 'Missed',
    lastMeasured: '2024-07-01',
    trend: 'Declining'
  }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function ContractManagementDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showNewContractForm, setShowNewContractForm] = useState(false);
  const [showNewTemplateForm, setShowNewTemplateForm] = useState(false);
  const [showContractDetail, setShowContractDetail] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [isCreatingContract, setIsCreatingContract] = useState(false);
  const [isCreatingTemplate, setIsCreatingTemplate] = useState(false);

  // New contract form state
  const [newContract, setNewContract] = useState({
    title: '',
    vendor: '',
    department: '',
    contractType: 'Service',
    startDate: '',
    endDate: '',
    value: '',
    currency: 'IDR',
    paymentTerms: '30 days',
    autoRenewal: false,
    description: '',
    specialTerms: '',
    slaRequirements: '',
    selectedTemplate: '',
    manager: '',
    riskLevel: 'Medium'
  });

  // New template form state
  const [newTemplate, setNewTemplate] = useState({
    templateName: '',
    templateType: 'Service Agreement',
    category: '',
    description: '',
    version: '1.0',
    paymentTerms: 'Net 30 days',
    deliveryTerms: '',
    warrantyClauses: '',
    liabilityClause: '',
    terminationClause: '',
    customClauses: [] as string[],
    isActive: true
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
      'Under Review': { className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      'Active': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
      'Expired': { className: 'bg-red-100 text-red-800', icon: XCircle },
      'Terminated': { className: 'bg-red-100 text-red-800', icon: XCircle },
      'Renewal Pending': { className: 'bg-orange-100 text-orange-800', icon: RefreshCw },
      'Met': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
      'Missed': { className: 'bg-red-100 text-red-800', icon: XCircle },
      'At Risk': { className: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle }
    };
    
    const { className, icon: Icon } = config[status as keyof typeof config] || config.Draft;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {status}
      </Badge>
    );
  };

  const getRiskBadge = (risk: string) => {
    const config = {
      'Low': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-red-100 text-red-800'
    };
    return <Badge className={config[risk as keyof typeof config]}>{risk} Risk</Badge>;
  };

  const getTypeBadge = (type: string) => {
    const config = {
      'Service': 'bg-blue-100 text-blue-800',
      'Supply': 'bg-green-100 text-green-800',
      'Maintenance': 'bg-purple-100 text-purple-800',
      'Consulting': 'bg-orange-100 text-orange-800',
      'License': 'bg-indigo-100 text-indigo-800'
    };
    return <Badge className={config[type as keyof typeof config]}>{type}</Badge>;
  };

  const filteredContracts = sampleContracts.filter(contract => {
    const matchesSearch = contract.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.contractNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || contract.status === statusFilter;
    const matchesType = typeFilter === 'all' || contract.contractType === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleCreateNewContract = () => {
    setShowNewContractForm(true);
  };

  const handleCreateNewTemplate = () => {
    setShowNewTemplateForm(true);
  };

  const handleSubmitNewContract = async () => {
    setIsCreatingContract(true);
    
    toast.loading('Creating new contract...', {
      id: 'create-contract-loading'
    });

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const contractNumber = `CON-2025-${String(sampleContracts.length + 1).padStart(3, '0')}`;
      
      toast.success('✅ Contract created successfully!', {
        id: 'create-contract-loading',
        duration: 4000,
        description: `${contractNumber}: ${newContract.title} has been created and is ready for review.`,
        action: {
          label: 'View Contract',
          onClick: () => setActiveTab('contracts')
        }
      });

      // Reset form
      setNewContract({
        title: '',
        vendor: '',
        department: '',
        contractType: 'Service',
        startDate: '',
        endDate: '',
        value: '',
        currency: 'IDR',
        paymentTerms: '30 days',
        autoRenewal: false,
        description: '',
        specialTerms: '',
        slaRequirements: '',
        selectedTemplate: '',
        manager: '',
        riskLevel: 'Medium'
      });
      
      setShowNewContractForm(false);
      
    } catch (error) {
      toast.error('Failed to create contract. Please try again.', {
        id: 'create-contract-loading',
        duration: 4000
      });
    } finally {
      setIsCreatingContract(false);
    }
  };

  const handleSubmitNewTemplate = async () => {
    setIsCreatingTemplate(true);
    
    toast.loading('Creating new template...', {
      id: 'create-template-loading'
    });

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('✅ Template created successfully!', {
        id: 'create-template-loading',
        duration: 4000,
        description: `${newTemplate.templateName} template has been created and is now available for use.`,
        action: {
          label: 'View Templates',
          onClick: () => setActiveTab('templates')
        }
      });

      // Reset form
      setNewTemplate({
        templateName: '',
        templateType: 'Service Agreement',
        category: '',
        description: '',
        version: '1.0',
        paymentTerms: 'Net 30 days',
        deliveryTerms: '',
        warrantyClauses: '',
        liabilityClause: '',
        terminationClause: '',
        customClauses: [],
        isActive: true
      });
      
      setShowNewTemplateForm(false);
      
    } catch (error) {
      toast.error('Failed to create template. Please try again.', {
        id: 'create-template-loading',
        duration: 4000
      });
    } finally {
      setIsCreatingTemplate(false);
    }
  };

  const handleViewContract = (contract: Contract) => {
    setSelectedContract(contract);
    setShowContractDetail(true);
  };

  const handleInputChange = (field: string, value: any) => {
    setNewContract(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTemplateInputChange = (field: string, value: any) => {
    setNewTemplate(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addCustomClause = () => {
    setNewTemplate(prev => ({
      ...prev,
      customClauses: [...prev.customClauses, '']
    }));
  };

  const updateCustomClause = (index: number, value: string) => {
    setNewTemplate(prev => ({
      ...prev,
      customClauses: prev.customClauses.map((clause, i) => i === index ? value : clause)
    }));
  };

  const removeCustomClause = (index: number) => {
    setNewTemplate(prev => ({
      ...prev,
      customClauses: prev.customClauses.filter((_, i) => i !== index)
    }));
  };

  // Calculate overview statistics
  const overviewStats = {
    totalContracts: sampleContracts.length,
    activeContracts: sampleContracts.filter(c => c.status === 'Active').length,
    pendingRenewals: sampleContracts.filter(c => c.status === 'Renewal Pending').length,
    totalValue: sampleContracts.reduce((sum, c) => sum + c.value, 0),
    avgSLAScore: Math.round(sampleContracts.reduce((sum, c) => sum + c.slaScore, 0) / sampleContracts.length),
    avgComplianceScore: Math.round(sampleContracts.reduce((sum, c) => sum + c.complianceScore, 0) / sampleContracts.length)
  };

  // Chart data
  const statusData = [
    { name: 'Active', value: sampleContracts.filter(c => c.status === 'Active').length, color: '#10B981' },
    { name: 'Under Review', value: sampleContracts.filter(c => c.status === 'Under Review').length, color: '#F59E0B' },
    { name: 'Renewal Pending', value: sampleContracts.filter(c => c.status === 'Renewal Pending').length, color: '#EF4444' },
    { name: 'Expired', value: sampleContracts.filter(c => c.status === 'Expired').length, color: '#6B7280' }
  ];

  const slaPerformanceData = [
    { month: 'Jan', sla: 88, compliance: 92 },
    { month: 'Feb', sla: 91, compliance: 89 },
    { month: 'Mar', sla: 85, compliance: 94 },
    { month: 'Apr', sla: 92, compliance: 91 },
    { month: 'May', sla: 89, compliance: 88 },
    { month: 'Jun', sla: 94, compliance: 95 },
    { month: 'Jul', sla: 87, compliance: 90 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Contract Management & SLA</h2>
          <p className="text-muted-foreground">
            Manage contracts, monitor SLAs, and ensure compliance across all agreements
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline" onClick={handleCreateNewTemplate}>
            <Plus className="h-4 w-4 mr-2" />
            New Template
          </Button>
          <Button onClick={handleCreateNewContract}>
            <Plus className="h-4 w-4 mr-2" />
            New Contract
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="contracts">Contracts</TabsTrigger>
          <TabsTrigger value="sla-monitoring">SLA Monitoring</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Overview Statistics */}
          <div className="grid grid-cols-6 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Contracts</p>
                    <p className="text-2xl font-medium">{overviewStats.activeContracts}</p>
                  </div>
                  <FileCheck className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Renewals</p>
                    <p className="text-2xl font-medium text-orange-600">{overviewStats.pendingRenewals}</p>
                  </div>
                  <RefreshCw className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Contract Value</p>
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
                    <p className="text-sm text-muted-foreground">Avg Compliance Score</p>
                    <p className="text-2xl font-medium text-blue-600">{overviewStats.avgComplianceScore}%</p>
                  </div>
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg SLA Score</p>
                    <p className="text-2xl font-medium text-purple-600">{overviewStats.avgSLAScore}%</p>
                  </div>
                  <Target className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Contracts</p>
                    <p className="text-2xl font-medium">{overviewStats.totalContracts}</p>
                  </div>
                  <FileText className="h-8 w-8 text-gray-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Contract Status Distribution</CardTitle>
                <CardDescription>Current status of all contracts</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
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
                <CardTitle>SLA & Compliance Performance</CardTitle>
                <CardDescription>Monthly performance trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={slaPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[75, 100]} />
                    <Tooltip formatter={(value) => [`${value}%`, '']} />
                    <Line type="monotone" dataKey="sla" stroke="#8B5CF6" name="SLA Score" strokeWidth={2} />
                    <Line type="monotone" dataKey="compliance" stroke="#10B981" name="Compliance" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Contract Alerts */}
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Bell className="h-8 w-8 text-orange-600" />
                <div className="flex-1">
                  <h4 className="font-medium text-orange-900">Contract Renewals Required</h4>
                  <p className="text-sm text-orange-700">
                    1 contract requires renewal within 30 days: Raw Material Supply Agreement (CON-2024-003)
                  </p>
                </div>
                <Button variant="outline" size="sm" className="text-orange-700 border-orange-300">
                  <Eye className="h-3 w-3 mr-1" />
                  Review
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search contracts..."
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
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Under Review">Under Review</SelectItem>
                    <SelectItem value="Renewal Pending">Renewal Pending</SelectItem>
                    <SelectItem value="Expired">Expired</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Service">Service</SelectItem>
                    <SelectItem value="Supply">Supply</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                    <SelectItem value="Consulting">Consulting</SelectItem>
                    <SelectItem value="License">License</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Contracts Table */}
          <Card>
            <CardHeader>
              <CardTitle>Contract Management</CardTitle>
              <CardDescription>Comprehensive contract lifecycle management and monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contract Number</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>SLA Score</TableHead>
                    <TableHead>End Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContracts.map((contract) => (
                    <TableRow key={contract.id}>
                      <TableCell className="font-mono">{contract.contractNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{contract.title}</div>
                          <div className="text-sm text-muted-foreground">{contract.department}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4" />
                          {contract.vendor}
                        </div>
                      </TableCell>
                      <TableCell>{getTypeBadge(contract.contractType)}</TableCell>
                      <TableCell>{getStatusBadge(contract.status)}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(contract.value)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={contract.slaScore} className="w-16" />
                          <span className="text-sm">{contract.slaScore}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(contract.endDate)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleViewContract(contract)}>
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

        <TabsContent value="sla-monitoring" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>SLA Performance Monitoring</CardTitle>
              <CardDescription>Track service level agreement metrics and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sampleSLAMetrics.map((metric) => (
                  <Card key={metric.id} className="border-l-4 border-l-blue-500">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{metric.metricName}</h4>
                          <p className="text-sm text-muted-foreground">
                            Contract: {sampleContracts.find(c => c.id === metric.contractId)?.contractNumber}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground">Target vs Actual</div>
                            <div className="font-medium">
                              {metric.targetValue} vs {metric.actualValue} {metric.unit}
                            </div>
                          </div>
                          {getStatusBadge(metric.status)}
                          <div className="flex items-center gap-1">
                            {metric.trend === 'Improving' && <TrendingUp className="h-4 w-4 text-green-600" />}
                            {metric.trend === 'Declining' && <TrendingDown className="h-4 w-4 text-red-600" />}
                            {metric.trend === 'Stable' && <Activity className="h-4 w-4 text-blue-600" />}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3">
                        <Progress 
                          value={(metric.actualValue / metric.targetValue) * 100} 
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

        <TabsContent value="compliance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contract Compliance Tracking</CardTitle>
              <CardDescription>Monitor compliance across all active contracts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sampleContracts.filter(c => c.status === 'Active').map((contract) => (
                  <div key={contract.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{contract.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {contract.contractNumber} • {contract.vendor}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Compliance Score</div>
                        <div className="font-medium">{contract.complianceScore}%</div>
                      </div>
                      <Progress value={contract.complianceScore} className="w-20" />
                      {getRiskBadge(contract.riskLevel)}
                      <Button variant="outline" size="sm">
                        <Shield className="h-3 w-3 mr-1" />
                        Review
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contract Templates</CardTitle>
              <CardDescription>Manage standardized contract templates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                {sampleTemplates.map((template) => (
                  <Card key={template.id} className="border">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium">{template.templateName}</h4>
                        <Badge className={template.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                          {template.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
                      <div className="space-y-2 text-sm">
                        <div>Version: {template.version}</div>
                        <div>Usage Count: {template.usageCount}</div>
                        <div>Last Modified: {formatDate(template.lastModified)}</div>
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Copy className="h-3 w-3 mr-1" />
                          Use Template
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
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
                <CardTitle>Contract Value by Type</CardTitle>
                <CardDescription>Distribution of contract values by type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { type: 'Service', value: 920000000 },
                    { type: 'Supply', value: 2500000000 },
                    { type: 'License', value: 450000000 },
                    { type: 'Maintenance', value: 180000000 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="type" />
                    <YAxis tickFormatter={(value) => formatCurrency(value / 1000000) + 'M'} />
                    <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Value']} />
                    <Bar dataKey="value" fill="#3B82F6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contract Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-green-600">98%</div>
                    <div className="text-sm text-muted-foreground">Contract Renewal Rate</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-blue-600">15</div>
                    <div className="text-sm text-muted-foreground">Avg Contract Duration (months)</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-purple-600">87%</div>
                    <div className="text-sm text-muted-foreground">SLA Compliance Rate</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-medium text-orange-600">5.2</div>
                    <div className="text-sm text-muted-foreground">Avg Days to Execute</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* New Contract Form Modal */}
      <Dialog open={showNewContractForm} onOpenChange={setShowNewContractForm}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create New Contract
            </DialogTitle>
            <DialogDescription>
              Create a comprehensive contract with vendor terms, SLA requirements, and compliance tracking
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Contract Title *</label>
                <Input
                  placeholder="Enter contract title"
                  value={newContract.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Contract Type *</label>
                <Select value={newContract.contractType} onValueChange={(value) => handleInputChange('contractType', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Service">Service Contract</SelectItem>
                    <SelectItem value="Supply">Supply Agreement</SelectItem>
                    <SelectItem value="Maintenance">Maintenance Contract</SelectItem>
                    <SelectItem value="Consulting">Consulting Agreement</SelectItem>
                    <SelectItem value="License">License Agreement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Description</label>
              <Textarea
                placeholder="Detailed description of the contract scope and objectives"
                value={newContract.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Vendor *</label>
                <Select value={newContract.vendor} onValueChange={(value) => handleInputChange('vendor', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PT Tech Solutions">PT Tech Solutions</SelectItem>
                    <SelectItem value="CV Clean Master">CV Clean Master</SelectItem>
                    <SelectItem value="PT Steel Indonesia">PT Steel Indonesia</SelectItem>
                    <SelectItem value="PT Security Pro">PT Security Pro</SelectItem>
                    <SelectItem value="Microsoft Indonesia">Microsoft Indonesia</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Department *</label>
                <Select value={newContract.department} onValueChange={(value) => handleInputChange('department', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Facility">Facility</SelectItem>
                    <SelectItem value="Production">Production</SelectItem>
                    <SelectItem value="Security">Security</SelectItem>
                    <SelectItem value="Procurement">Procurement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Contract Manager *</label>
                <Input
                  placeholder="Contract manager name"
                  value={newContract.manager}
                  onChange={(e) => handleInputChange('manager', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Start Date *</label>
                <Input
                  type="date"
                  value={newContract.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">End Date *</label>
                <Input
                  type="date"
                  value={newContract.endDate}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Contract Value *</label>
                <Input
                  type="number"
                  placeholder="0"
                  value={newContract.value}
                  onChange={(e) => handleInputChange('value', e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Currency</label>
                <Select value={newContract.currency} onValueChange={(value) => handleInputChange('currency', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="IDR">IDR - Indonesian Rupiah</SelectItem>
                    <SelectItem value="USD">USD - US Dollar</SelectItem>
                    <SelectItem value="EUR">EUR - Euro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Payment Terms</label>
                <Select value={newContract.paymentTerms} onValueChange={(value) => handleInputChange('paymentTerms', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15 days">15 days</SelectItem>
                    <SelectItem value="30 days">30 days</SelectItem>
                    <SelectItem value="45 days">45 days</SelectItem>
                    <SelectItem value="60 days">60 days</SelectItem>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                    <SelectItem value="Quarterly">Quarterly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Risk Level</label>
                <Select value={newContract.riskLevel} onValueChange={(value) => handleInputChange('riskLevel', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low Risk</SelectItem>
                    <SelectItem value="Medium">Medium Risk</SelectItem>
                    <SelectItem value="High">High Risk</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2 pt-6">
                <Checkbox
                  checked={newContract.autoRenewal}
                  onCheckedChange={(checked) => handleInputChange('autoRenewal', checked)}
                />
                <label className="text-sm font-medium">Enable Auto-Renewal</label>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">SLA Requirements</label>
              <Textarea
                placeholder="Define service level agreement requirements and performance metrics"
                value={newContract.slaRequirements}
                onChange={(e) => handleInputChange('slaRequirements', e.target.value)}
                rows={3}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Special Terms & Conditions</label>
              <Textarea
                placeholder="Additional terms, conditions, and special clauses"
                value={newContract.specialTerms}
                onChange={(e) => handleInputChange('specialTerms', e.target.value)}
                rows={3}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Use Template (Optional)</label>
              <Select value={newContract.selectedTemplate} onValueChange={(value) => handleInputChange('selectedTemplate', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a template to pre-populate terms" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">No Template</SelectItem>
                  {sampleTemplates.filter(t => t.isActive).map((template) => (
                    <SelectItem key={template.id} value={template.id}>
                      {template.templateName} (v{template.version})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowNewContractForm(false)}>
                Cancel
              </Button>
              <Button variant="outline">
                Save as Draft
              </Button>
              <Button 
                onClick={handleSubmitNewContract}
                disabled={isCreatingContract || !newContract.title || !newContract.vendor || !newContract.department}
              >
                {isCreatingContract ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Contract
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* New Template Form Modal */}
      <Dialog open={showNewTemplateForm} onOpenChange={setShowNewTemplateForm}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Create New Contract Template
            </DialogTitle>
            <DialogDescription>
              Create a standardized contract template for consistent terms and faster contract creation
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Template Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Template Name *</label>
                <Input
                  placeholder="Enter template name"
                  value={newTemplate.templateName}
                  onChange={(e) => handleTemplateInputChange('templateName', e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Template Type *</label>
                <Select value={newTemplate.templateType} onValueChange={(value) => handleTemplateInputChange('templateType', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Service Agreement">Service Agreement</SelectItem>
                    <SelectItem value="Supply Contract">Supply Contract</SelectItem>
                    <SelectItem value="NDA">Non-Disclosure Agreement</SelectItem>
                    <SelectItem value="Consulting Agreement">Consulting Agreement</SelectItem>
                    <SelectItem value="License Agreement">License Agreement</SelectItem>
                    <SelectItem value="Purchase Order Template">Purchase Order Template</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Category *</label>
                <Input
                  placeholder="e.g., Services, Procurement, Legal"
                  value={newTemplate.category}
                  onChange={(e) => handleTemplateInputChange('category', e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Version</label>
                <Input
                  placeholder="1.0"
                  value={newTemplate.version}
                  onChange={(e) => handleTemplateInputChange('version', e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Description *</label>
              <Textarea
                placeholder="Describe the purpose and scope of this template"
                value={newTemplate.description}
                onChange={(e) => handleTemplateInputChange('description', e.target.value)}
                rows={3}
              />
            </div>

            {/* Standard Terms */}
            <div className="space-y-4">
              <h4 className="font-medium">Standard Terms & Conditions</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Payment Terms</label>
                  <Input
                    placeholder="e.g., Net 30 days"
                    value={newTemplate.paymentTerms}
                    onChange={(e) => handleTemplateInputChange('paymentTerms', e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Delivery Terms</label>
                  <Input
                    placeholder="e.g., FOB Destination"
                    value={newTemplate.deliveryTerms}
                    onChange={(e) => handleTemplateInputChange('deliveryTerms', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Warranty Clauses</label>
                <Textarea
                  placeholder="Standard warranty terms and conditions"
                  value={newTemplate.warrantyClauses}
                  onChange={(e) => handleTemplateInputChange('warrantyClauses', e.target.value)}
                  rows={2}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Liability Clause</label>
                <Textarea
                  placeholder="Liability limitations and indemnification terms"
                  value={newTemplate.liabilityClause}
                  onChange={(e) => handleTemplateInputChange('liabilityClause', e.target.value)}
                  rows={2}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Termination Clause</label>
                <Textarea
                  placeholder="Contract termination conditions and procedures"
                  value={newTemplate.terminationClause}
                  onChange={(e) => handleTemplateInputChange('terminationClause', e.target.value)}
                  rows={2}
                />
              </div>
            </div>

            {/* Custom Clauses */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Custom Clauses</h4>
                <Button variant="outline" size="sm" onClick={addCustomClause}>
                  <Plus className="h-3 w-3 mr-1" />
                  Add Clause
                </Button>
              </div>
              
              {newTemplate.customClauses.map((clause, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    placeholder={`Custom clause ${index + 1}`}
                    value={clause}
                    onChange={(e) => updateCustomClause(index, e.target.value)}
                  />
                  <Button variant="outline" size="sm" onClick={() => removeCustomClause(index)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                checked={newTemplate.isActive}
                onCheckedChange={(checked) => handleTemplateInputChange('isActive', checked)}
              />
              <label className="text-sm font-medium">Set as Active Template</label>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowNewTemplateForm(false)}>
                Cancel
              </Button>
              <Button variant="outline">
                Save as Draft
              </Button>
              <Button 
                onClick={handleSubmitNewTemplate}
                disabled={isCreatingTemplate || !newTemplate.templateName || !newTemplate.templateType || !newTemplate.category}
              >
                {isCreatingTemplate ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Template
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Contract Detail Modal */}
      <Dialog open={showContractDetail} onOpenChange={setShowContractDetail}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5" />
              {selectedContract?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedContract?.contractNumber} • {selectedContract?.vendor} • {selectedContract?.department}
            </DialogDescription>
          </DialogHeader>
          
          {selectedContract && (
            <div className="space-y-6">
              {/* Contract Header Info */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Status & Performance</h4>
                  <div className="space-y-2">
                    {getStatusBadge(selectedContract.status)}
                    {getTypeBadge(selectedContract.contractType)}
                    {getRiskBadge(selectedContract.riskLevel)}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Financial Information</h4>
                  <div className="space-y-1">
                    <div className="text-sm">Value: {formatCurrency(selectedContract.value)}</div>
                    <div className="text-sm">Payment: {selectedContract.paymentTerms}</div>
                    <div className="text-sm">Auto-Renewal: {selectedContract.autoRenewal ? 'Yes' : 'No'}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Timeline</h4>
                  <div className="space-y-1">
                    <div className="text-sm">Start: {formatDate(selectedContract.startDate)}</div>
                    <div className="text-sm">End: {formatDate(selectedContract.endDate)}</div>
                    {selectedContract.renewalDate && (
                      <div className="text-sm">Renewal: {formatDate(selectedContract.renewalDate)}</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Performance Scores */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-2">SLA Performance</h4>
                  <div className="flex items-center gap-2">
                    <Progress value={selectedContract.slaScore} className="flex-1" />
                    <span className="text-sm font-medium">{selectedContract.slaScore}%</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Compliance Score</h4>
                  <div className="flex items-center gap-2">
                    <Progress value={selectedContract.complianceScore} className="flex-1" />
                    <span className="text-sm font-medium">{selectedContract.complianceScore}%</span>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div>
                <h4 className="font-medium mb-2">Contract Documents</h4>
                <div className="grid grid-cols-3 gap-2">
                  {selectedContract.documents.map((doc, index) => (
                    <Button key={index} variant="outline" size="sm" className="justify-start">
                      <Paperclip className="h-3 w-3 mr-2" />
                      {doc}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Contract
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Documents
                </Button>
                <Button variant="outline">
                  <Mail className="h-4 w-4 mr-2" />
                  Contact Vendor
                </Button>
                {selectedContract.status === 'Renewal Pending' && (
                  <Button>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Process Renewal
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