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
  Users,
  DollarSign,
  TrendingUp,
  Calendar,
  Building2,
  AlertCircle,
  CheckCircle,
  XCircle,
  Shield,
  Award,
  Target,
  Activity,
  Layers,
  Scale,
  FileCheck,
  BookOpen,
  Settings,
  Bell,
  BarChart3,
  Clipboard,
  UserCheck,
  AlertTriangle,
  CheckSquare,
  Gavel,
  Lock,
  Globe,
  Zap,
  Info,
  Star,
  ThumbsUp,
  TrendingDown,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  Calendar as CalendarIcon,
  Folder,
  Archive,
  Database,
  PieChart as PieChartIcon,
  BarChart2,
  LineChart as LineChartIcon,
  Loader2
} from 'lucide-react';
import { toast } from 'sonner';

// Types for Audit Management
interface AuditProject {
  id: string;
  auditNumber: string;
  projectTitle: string;
  initiativeId: string;
  currentStep: 1 | 2 | 3 | 4 | 5 | 6;
  status: 'Planning' | 'In Progress' | 'Review' | 'Completed' | 'On Hold' | 'Cancelled';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  department: string;
  auditor: string;
  startDate: string;
  targetDate: string;
  completionDate?: string;
  estimatedSavings: number;
  verifiedSavings: number;
  complianceScore: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  stepProgress: {
    step1: { status: 'completed' | 'in_progress' | 'pending'; completedDate?: string; };
    step2: { status: 'completed' | 'in_progress' | 'pending'; completedDate?: string; };
    step3: { status: 'completed' | 'in_progress' | 'pending'; completedDate?: string; };
    step4: { status: 'completed' | 'in_progress' | 'pending'; completedDate?: string; };
    step5: { status: 'completed' | 'in_progress' | 'pending'; completedDate?: string; };
    step6: { status: 'completed' | 'in_progress' | 'pending'; completedDate?: string; };
  };
  findings: string[];
  recommendations: string[];
  documents: string[];
}

interface ComplianceItem {
  id: string;
  requirement: string;
  category: 'Policy' | 'Procedure' | 'Regulation' | 'Standard';
  status: 'Compliant' | 'Non-Compliant' | 'Partially Compliant' | 'Under Review';
  lastAuditDate: string;
  nextReviewDate: string;
  owner: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  remedialActions: string[];
  evidence: string[];
}

interface GovernanceControl {
  id: string;
  controlName: string;
  controlType: 'Preventive' | 'Detective' | 'Corrective';
  framework: 'COSO' | 'ISO' | 'SOX' | 'Internal';
  effectiveness: 'Effective' | 'Partially Effective' | 'Ineffective';
  testingFrequency: 'Monthly' | 'Quarterly' | 'Semi-Annual' | 'Annual';
  lastTested: string;
  nextTest: string;
  owner: string;
  exceptions: number;
  status: 'Active' | 'Inactive' | 'Under Review';
}

interface AuditReport {
  id: string;
  reportNumber: string;
  reportTitle: string;
  reportType: 'Internal' | 'External' | 'Management' | 'Compliance';
  auditPeriod: string;
  issuedDate: string;
  status: 'Draft' | 'Under Review' | 'Final' | 'Distributed';
  auditor: string;
  scope: string;
  findings: number;
  recommendations: number;
  criticalIssues: number;
  overallRating: 'Satisfactory' | 'Needs Improvement' | 'Unsatisfactory';
  executiveSummary: string;
  actionPlan: string;
  followUpDate: string;
}

// Sample data for audit projects
const sampleAuditProjects: AuditProject[] = [
  {
    id: 'aud-001',
    auditNumber: 'AUD-2025-001',
    projectTitle: 'PR Consolidation Cost Savings Verification',
    initiativeId: 'CONS-2024-12-001',
    currentStep: 4,
    status: 'In Progress',
    priority: 'High',
    department: 'Procurement',
    auditor: 'Internal Audit Team',
    startDate: '2025-01-15',
    targetDate: '2025-02-15',
    estimatedSavings: 120000,
    verifiedSavings: 115000,
    complianceScore: 95,
    riskLevel: 'Low',
    stepProgress: {
      step1: { status: 'completed', completedDate: '2025-01-16' },
      step2: { status: 'completed', completedDate: '2025-01-18' },
      step3: { status: 'completed', completedDate: '2025-01-20' },
      step4: { status: 'in_progress' },
      step5: { status: 'pending' },
      step6: { status: 'pending' }
    },
    findings: [
      'Documentation properly maintained for all consolidation activities',
      'Savings calculation methodology is accurate and verifiable',
      'Vendor selection process followed proper procedures'
    ],
    recommendations: [
      'Implement automated savings tracking system',
      'Establish quarterly review process',
      'Enhance vendor performance monitoring'
    ],
    documents: ['Audit_Plan.pdf', 'Evidence_Log.xlsx', 'Working_Papers.pdf']
  },
  {
    id: 'aud-002',
    auditNumber: 'AUD-2025-002',
    projectTitle: 'Vendor Selection Process Compliance Audit',
    initiativeId: 'VEN-2024-015',
    currentStep: 2,
    status: 'In Progress',
    priority: 'Medium',
    department: 'Procurement',
    auditor: 'Compliance Team',
    startDate: '2025-01-20',
    targetDate: '2025-02-28',
    estimatedSavings: 0,
    verifiedSavings: 0,
    complianceScore: 88,
    riskLevel: 'Medium',
    stepProgress: {
      step1: { status: 'completed', completedDate: '2025-01-21' },
      step2: { status: 'in_progress' },
      step3: { status: 'pending' },
      step4: { status: 'pending' },
      step5: { status: 'pending' },
      step6: { status: 'pending' }
    },
    findings: [
      'Most vendor selections follow established criteria',
      'Some documentation gaps identified in evaluation process',
      'Need for enhanced due diligence procedures'
    ],
    recommendations: [
      'Standardize vendor evaluation documentation',
      'Implement mandatory due diligence checklist',
      'Provide training on vendor selection procedures'
    ],
    documents: ['Vendor_Review.pdf', 'Compliance_Checklist.xlsx']
  },
  {
    id: 'aud-003',
    auditNumber: 'AUD-2024-045',
    projectTitle: 'Cost Reduction Initiative Effectiveness Review',
    initiativeId: 'COST-2024-003',
    currentStep: 6,
    status: 'Completed',
    priority: 'High',
    department: 'Operations',
    auditor: 'External Auditor',
    startDate: '2024-12-01',
    targetDate: '2025-01-10',
    completionDate: '2025-01-08',
    estimatedSavings: 750000,
    verifiedSavings: 680000,
    complianceScore: 92,
    riskLevel: 'Low',
    stepProgress: {
      step1: { status: 'completed', completedDate: '2024-12-02' },
      step2: { status: 'completed', completedDate: '2024-12-05' },
      step3: { status: 'completed', completedDate: '2024-12-10' },
      step4: { status: 'completed', completedDate: '2024-12-15' },
      step5: { status: 'completed', completedDate: '2024-12-20' },
      step6: { status: 'completed', completedDate: '2025-01-08' }
    },
    findings: [
      'Initiative achieved 91% of target savings',
      'Strong process controls and documentation',
      'Effective stakeholder engagement throughout project'
    ],
    recommendations: [
      'Replicate successful methodology in other areas',
      'Develop case study for training purposes',
      'Establish continuous monitoring framework'
    ],
    documents: ['Final_Report.pdf', 'Management_Response.pdf', 'Action_Plan.xlsx']
  },
  {
    id: 'aud-004',
    auditNumber: 'AUD-2025-003',
    projectTitle: 'Procurement Policy Compliance Assessment',
    initiativeId: 'POL-2024-008',
    currentStep: 1,
    status: 'Planning',
    priority: 'Medium',
    department: 'Procurement',
    auditor: 'Risk Management',
    startDate: '2025-01-25',
    targetDate: '2025-03-15',
    estimatedSavings: 0,
    verifiedSavings: 0,
    complianceScore: 0,
    riskLevel: 'Medium',
    stepProgress: {
      step1: { status: 'in_progress' },
      step2: { status: 'pending' },
      step3: { status: 'pending' },
      step4: { status: 'pending' },
      step5: { status: 'pending' },
      step6: { status: 'pending' }
    },
    findings: [],
    recommendations: [],
    documents: ['Audit_Charter.pdf', 'Risk_Assessment.xlsx']
  },
  {
    id: 'aud-005',
    auditNumber: 'AUD-2025-004',
    projectTitle: 'Digital Transformation Cost Benefits Audit',
    initiativeId: 'DIG-2024-001',
    currentStep: 3,
    status: 'Review',
    priority: 'Critical',
    department: 'IT',
    auditor: 'IT Audit Specialist',
    startDate: '2025-01-10',
    targetDate: '2025-02-20',
    estimatedSavings: 2500000,
    verifiedSavings: 1800000,
    complianceScore: 78,
    riskLevel: 'High',
    stepProgress: {
      step1: { status: 'completed', completedDate: '2025-01-12' },
      step2: { status: 'completed', completedDate: '2025-01-16' },
      step3: { status: 'completed', completedDate: '2025-01-24' },
      step4: { status: 'pending' },
      step5: { status: 'pending' },
      step6: { status: 'pending' }
    },
    findings: [
      'Significant cost savings achieved but below target',
      'Implementation delays impacted full realization',
      'Change management processes need improvement'
    ],
    recommendations: [
      'Enhance project management capabilities',
      'Implement better change management framework',
      'Establish realistic timeline expectations'
    ],
    documents: ['IT_Audit_Report.pdf', 'ROI_Analysis.xlsx', 'Recommendations.pdf']
  }
];

// Sample compliance data
const complianceData: ComplianceItem[] = [
  {
    id: 'comp-001',
    requirement: 'Procurement Policy Adherence',
    category: 'Policy',
    status: 'Compliant',
    lastAuditDate: '2025-01-15',
    nextReviewDate: '2025-04-15',
    owner: 'Procurement Manager',
    riskLevel: 'Low',
    remedialActions: [],
    evidence: ['Policy_Compliance_Report.pdf', 'Training_Records.xlsx']
  },
  {
    id: 'comp-002',
    requirement: 'Vendor Due Diligence Requirements',
    category: 'Procedure',
    status: 'Partially Compliant',
    lastAuditDate: '2025-01-20',
    nextReviewDate: '2025-03-20',
    owner: 'Vendor Management',
    riskLevel: 'Medium',
    remedialActions: [
      'Update due diligence checklist',
      'Provide additional training to staff',
      'Implement quarterly compliance review'
    ],
    evidence: ['Due_Diligence_Review.pdf', 'Gap_Analysis.xlsx']
  },
  {
    id: 'comp-003',
    requirement: 'Financial Controls and Segregation of Duties',
    category: 'Regulation',
    status: 'Compliant',
    lastAuditDate: '2024-12-30',
    nextReviewDate: '2025-06-30',
    owner: 'Finance Controller',
    riskLevel: 'Low',
    remedialActions: [],
    evidence: ['SOX_Compliance_Report.pdf', 'Control_Testing.xlsx']
  },
  {
    id: 'comp-004',
    requirement: 'Data Privacy and Security Standards',
    category: 'Standard',
    status: 'Under Review',
    lastAuditDate: '2025-01-10',
    nextReviewDate: '2025-04-10',
    owner: 'IT Security Manager',
    riskLevel: 'High',
    remedialActions: [
      'Complete GDPR compliance assessment',
      'Update data handling procedures',
      'Conduct security awareness training'
    ],
    evidence: ['Security_Assessment.pdf', 'Privacy_Impact_Analysis.pdf']
  },
  {
    id: 'comp-005',
    requirement: 'Cost Reduction Documentation Standards',
    category: 'Procedure',
    status: 'Non-Compliant',
    lastAuditDate: '2025-01-18',
    nextReviewDate: '2025-02-18',
    owner: 'Process Improvement',
    riskLevel: 'High',
    remedialActions: [
      'Develop standardized documentation templates',
      'Implement document control system',
      'Establish review and approval workflow'
    ],
    evidence: ['Documentation_Review.pdf', 'Non_Compliance_Report.pdf']
  }
];

// Sample governance controls
const governanceControls: GovernanceControl[] = [
  {
    id: 'gov-001',
    controlName: 'Purchase Order Approval Limits',
    controlType: 'Preventive',
    framework: 'Internal',
    effectiveness: 'Effective',
    testingFrequency: 'Quarterly',
    lastTested: '2025-01-15',
    nextTest: '2025-04-15',
    owner: 'Procurement Manager',
    exceptions: 0,
    status: 'Active'
  },
  {
    id: 'gov-002',
    controlName: 'Vendor Master Data Integrity Check',
    controlType: 'Detective',
    framework: 'COSO',
    effectiveness: 'Effective',
    testingFrequency: 'Monthly',
    lastTested: '2025-01-20',
    nextTest: '2025-02-20',
    owner: 'Data Management',
    exceptions: 2,
    status: 'Active'
  },
  {
    id: 'gov-003',
    controlName: 'Cost Savings Verification Process',
    controlType: 'Detective',
    framework: 'Internal',
    effectiveness: 'Partially Effective',
    testingFrequency: 'Quarterly',
    lastTested: '2024-12-30',
    nextTest: '2025-03-30',
    owner: 'Internal Audit',
    exceptions: 3,
    status: 'Under Review'
  },
  {
    id: 'gov-004',
    controlName: 'Budget Variance Investigation',
    controlType: 'Corrective',
    framework: 'Internal',
    effectiveness: 'Effective',
    testingFrequency: 'Monthly',
    lastTested: '2025-01-22',
    nextTest: '2025-02-22',
    owner: 'Budget Controller',
    exceptions: 1,
    status: 'Active'
  },
  {
    id: 'gov-005',
    controlName: 'Procurement Ethics and Conflict of Interest',
    controlType: 'Preventive',
    framework: 'SOX',
    effectiveness: 'Effective',
    testingFrequency: 'Annual',
    lastTested: '2024-12-01',
    nextTest: '2025-12-01',
    owner: 'Ethics Officer',
    exceptions: 0,
    status: 'Active'
  }
];

// Sample audit reports
const auditReports: AuditReport[] = [
  {
    id: 'rep-001',
    reportNumber: 'AR-2025-001',
    reportTitle: 'Procurement Cost Reduction Initiatives Audit',
    reportType: 'Internal',
    auditPeriod: 'Q4 2024',
    issuedDate: '2025-01-15',
    status: 'Final',
    auditor: 'Internal Audit Department',
    scope: 'Review of cost reduction initiatives implemented in Q4 2024',
    findings: 12,
    recommendations: 8,
    criticalIssues: 1,
    overallRating: 'Satisfactory',
    executiveSummary: 'Overall, the procurement cost reduction initiatives have been effectively implemented with strong controls and documentation. The organization achieved 85% of targeted savings with robust governance processes.',
    actionPlan: 'Management has agreed to implement all recommendations by Q2 2025',
    followUpDate: '2025-04-15'
  },
  {
    id: 'rep-002',
    reportNumber: 'AR-2025-002',
    reportTitle: 'Vendor Management Compliance Review',
    reportType: 'Compliance',
    auditPeriod: 'FY 2024',
    issuedDate: '2025-01-20',
    status: 'Under Review',
    auditor: 'Compliance Team',
    scope: 'Assessment of vendor onboarding and management processes',
    findings: 8,
    recommendations: 5,
    criticalIssues: 2,
    overallRating: 'Needs Improvement',
    executiveSummary: 'Vendor management processes require enhancement, particularly in due diligence procedures and ongoing monitoring.',
    actionPlan: 'Action plan under development with target completion Q3 2025',
    followUpDate: '2025-07-20'
  },
  {
    id: 'rep-003',
    reportNumber: 'AR-2024-045',
    reportTitle: 'Financial Controls Assessment',
    reportType: 'Management',
    auditPeriod: 'FY 2024',
    issuedDate: '2024-12-30',
    status: 'Final',
    auditor: 'External Auditor - PwC',
    scope: 'Evaluation of financial controls related to procurement processes',
    findings: 6,
    recommendations: 4,
    criticalIssues: 0,
    overallRating: 'Satisfactory',
    executiveSummary: 'Financial controls are operating effectively with minor improvements needed in documentation and testing procedures.',
    actionPlan: 'All recommendations implemented as of January 2025',
    followUpDate: '2025-03-30'
  },
  {
    id: 'rep-004',
    reportNumber: 'AR-2025-003',
    reportTitle: 'IT Systems and Data Integrity Audit',
    reportType: 'Internal',
    auditPeriod: 'Q1 2025',
    issuedDate: '2025-01-25',
    status: 'Draft',
    auditor: 'IT Audit Specialist',
    scope: 'Review of procurement systems and data integrity controls',
    findings: 15,
    recommendations: 10,
    criticalIssues: 3,
    overallRating: 'Needs Improvement',
    executiveSummary: 'Significant improvements needed in system access controls and data validation processes.',
    actionPlan: 'Draft action plan under management review',
    followUpDate: '2025-05-25'
  }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function CostReductionAuditDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showNewAuditForm, setShowNewAuditForm] = useState(false);
  const [showAuditDetail, setShowAuditDetail] = useState(false);
  const [selectedAudit, setSelectedAudit] = useState<AuditProject | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [isCreatingAudit, setIsCreatingAudit] = useState(false);

  // New audit form state
  const [newAudit, setNewAudit] = useState({
    projectTitle: '',
    initiativeId: '',
    department: '',
    auditor: '',
    priority: 'Medium',
    targetDate: '',
    estimatedSavings: '',
    scope: '',
    objectives: '',
    riskFactors: ''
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
      'Planning': { className: 'bg-blue-100 text-blue-800', icon: Calendar },
      'In Progress': { className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      'Review': { className: 'bg-purple-100 text-purple-800', icon: Eye },
      'Completed': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
      'On Hold': { className: 'bg-orange-100 text-orange-800', icon: AlertCircle },
      'Cancelled': { className: 'bg-red-100 text-red-800', icon: XCircle },
      'Compliant': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
      'Non-Compliant': { className: 'bg-red-100 text-red-800', icon: XCircle },
      'Partially Compliant': { className: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle },
      'Under Review': { className: 'bg-blue-100 text-blue-800', icon: Clock },
      'Effective': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
      'Partially Effective': { className: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle },
      'Ineffective': { className: 'bg-red-100 text-red-800', icon: XCircle },
      'Active': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
      'Inactive': { className: 'bg-gray-100 text-gray-800', icon: XCircle },
      'Draft': { className: 'bg-gray-100 text-gray-800', icon: Edit },
      'Final': { className: 'bg-green-100 text-green-800', icon: CheckCircle },
      'Distributed': { className: 'bg-blue-100 text-blue-800', icon: Send },
      'Satisfactory': { className: 'bg-green-100 text-green-800', icon: ThumbsUp },
      'Needs Improvement': { className: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle },
      'Unsatisfactory': { className: 'bg-red-100 text-red-800', icon: TrendingDown }
    };
    
    const { className, icon: Icon } = config[status as keyof typeof config] || { className: 'bg-gray-100 text-gray-800', icon: Info };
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

  const getRiskBadge = (risk: string) => {
    const config = {
      'Low': 'bg-green-100 text-green-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-red-100 text-red-800'
    };
    return <Badge className={config[risk as keyof typeof config]}>{risk} Risk</Badge>;
  };

  const getStepStatus = (step: { status: string; completedDate?: string }) => {
    switch (step.status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'in_progress':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      default:
        return <div className="h-4 w-4 rounded-full bg-gray-300" />;
    }
  };

  const handleCreateNewAudit = () => {
    setShowNewAuditForm(true);
  };

  const handleSubmitNewAudit = async () => {
    setIsCreatingAudit(true);
    
    toast.loading('Creating new audit project...', {
      id: 'create-audit-loading'
    });

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const auditNumber = `AUD-2025-${String(sampleAuditProjects.length + 1).padStart(3, '0')}`;
      
      toast.success('✅ Audit project created successfully!', {
        id: 'create-audit-loading',
        duration: 4000,
        description: `${auditNumber}: ${newAudit.projectTitle} has been created and assigned to ${newAudit.auditor}`,
        action: {
          label: 'View Audit',
          onClick: () => setActiveTab('framework')
        }
      });

      // Reset form
      setNewAudit({
        projectTitle: '',
        initiativeId: '',
        department: '',
        auditor: '',
        priority: 'Medium',
        targetDate: '',
        estimatedSavings: '',
        scope: '',
        objectives: '',
        riskFactors: ''
      });
      
      setShowNewAuditForm(false);
      
    } catch (error) {
      toast.error('Failed to create audit project. Please try again.', {
        id: 'create-audit-loading',
        duration: 4000
      });
    } finally {
      setIsCreatingAudit(false);
    }
  };

  const handleViewAudit = (audit: AuditProject) => {
    setSelectedAudit(audit);
    setShowAuditDetail(true);
  };

  const filteredAudits = sampleAuditProjects.filter(audit => {
    const matchesSearch = audit.projectTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         audit.auditNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         audit.auditor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || audit.status === statusFilter;
    const matchesDepartment = departmentFilter === 'all' || audit.department === departmentFilter;
    
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  // Calculate overview statistics
  const overviewStats = {
    totalAudits: sampleAuditProjects.length,
    inProgress: sampleAuditProjects.filter(a => a.status === 'In Progress').length,
    completed: sampleAuditProjects.filter(a => a.status === 'Completed').length,
    complianceRate: Math.round(complianceData.filter(c => c.status === 'Compliant').length / complianceData.length * 100),
    totalVerifiedSavings: sampleAuditProjects.reduce((sum, a) => sum + a.verifiedSavings, 0),
    avgComplianceScore: Math.round(sampleAuditProjects.reduce((sum, a) => sum + a.complianceScore, 0) / sampleAuditProjects.length)
  };

  // Chart data
  const auditStatusData = [
    { name: 'Planning', value: sampleAuditProjects.filter(a => a.status === 'Planning').length, color: '#3B82F6' },
    { name: 'In Progress', value: sampleAuditProjects.filter(a => a.status === 'In Progress').length, color: '#F59E0B' },
    { name: 'Review', value: sampleAuditProjects.filter(a => a.status === 'Review').length, color: '#8B5CF6' },
    { name: 'Completed', value: sampleAuditProjects.filter(a => a.status === 'Completed').length, color: '#10B981' }
  ];

  const complianceRateData = [
    { month: 'Jul', rate: 85 },
    { month: 'Aug', rate: 88 },
    { month: 'Sep', rate: 82 },
    { month: 'Oct', rate: 90 },
    { month: 'Nov', rate: 87 },
    { month: 'Dec', rate: 92 },
    { month: 'Jan', rate: 89 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Cost Reduction Audit & Compliance</h2>
          <p className="text-muted-foreground">
            Comprehensive 6-step audit framework with compliance tracking and governance controls
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Audit Report
          </Button>
          <Button onClick={handleCreateNewAudit}>
            <Plus className="h-4 w-4 mr-2" />
            New Audit
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="framework">6-Step Framework</TabsTrigger>
          <TabsTrigger value="compliance">Compliance Tracking</TabsTrigger>
          <TabsTrigger value="governance">Governance</TabsTrigger>
          <TabsTrigger value="reports">Audit Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Overview Statistics */}
          <div className="grid grid-cols-6 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Ideas Under Audit</p>
                    <p className="text-2xl font-medium">{overviewStats.totalAudits}</p>
                  </div>
                  <FileCheck className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Audit in Progress</p>
                    <p className="text-2xl font-medium text-yellow-600">{overviewStats.inProgress}</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Compliance Rate</p>
                    <p className="text-2xl font-medium text-green-600">{overviewStats.complianceRate}%</p>
                  </div>
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Verified Savings</p>
                    <p className="text-lg font-medium text-green-600">
                      {formatCurrency(overviewStats.totalVerifiedSavings)}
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
                    <p className="text-sm text-muted-foreground">Completed Audits</p>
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
                    <p className="text-sm text-muted-foreground">Avg Compliance Score</p>
                    <p className="text-2xl font-medium text-blue-600">{overviewStats.avgComplianceScore}%</p>
                  </div>
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Audit Status Distribution</CardTitle>
                <CardDescription>Current status of all audit projects</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={auditStatusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {auditStatusData.map((entry, index) => (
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
                <CardTitle>Compliance Rate Trend</CardTitle>
                <CardDescription>Monthly compliance rate progression</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={complianceRateData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip formatter={(value) => [`${value}%`, 'Compliance Rate']} />
                    <Line type="monotone" dataKey="rate" stroke="#10B981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Audit Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Audit Activities</CardTitle>
              <CardDescription>Latest updates and progress on ongoing audits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sampleAuditProjects.slice(0, 3).map((audit) => (
                  <div key={audit.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{audit.projectTitle}</h4>
                      <p className="text-sm text-muted-foreground">
                        {audit.auditNumber} • {audit.department} • Step {audit.currentStep}/6
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Progress</div>
                        <Progress value={(audit.currentStep / 6) * 100} className="w-20" />
                      </div>
                      {getStatusBadge(audit.status)}
                      <Button variant="outline" size="sm" onClick={() => handleViewAudit(audit)}>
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

        <TabsContent value="framework" className="space-y-6">
          {/* 6-Step Framework Content */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="h-5 w-5" />
                6-Step Audit Framework
              </CardTitle>
              <CardDescription>
                Comprehensive audit methodology ensuring thorough evaluation and verification
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                {/* Left Column - Framework Steps */}
                <div className="space-y-4">
                  <h4 className="font-medium">Audit Process Steps</h4>
                  <div className="space-y-3">
                    {[
                      { step: 1, title: 'Inisiasi Ide Cost Reduction', description: 'Initial idea validation and documentation review' },
                      { step: 2, title: 'Verifikasi Ide', description: 'Detailed verification of cost reduction methodology' },
                      { step: 3, title: 'Approval Ide oleh Supervisor', description: 'Supervisory review and approval process' },
                      { step: 4, title: 'Pelaksanaan Ide', description: 'Implementation monitoring and progress tracking' },
                      { step: 5, title: 'Verifikasi Hasil', description: 'Results verification and savings calculation' },
                      { step: 6, title: 'Approval dan Standarisasi Hasil', description: 'Final approval and standardization' }
                    ].map((item) => (
                      <div key={item.step} className="flex items-start gap-3 p-3 border rounded-lg">
                        <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                          {item.step}
                        </div>
                        <div>
                          <h5 className="font-medium">{item.title}</h5>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column - Current Projects */}
                <div className="space-y-4">
                  <h4 className="font-medium">Projects in Framework</h4>
                  <div className="space-y-3">
                    {filteredAudits.map((audit) => (
                      <div key={audit.id} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium">{audit.projectTitle}</h5>
                          {getPriorityBadge(audit.priority)}
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{audit.auditNumber}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">Step {audit.currentStep}/6:</span>
                            <div className="flex gap-1">
                              {Array.from({ length: 6 }, (_, i) => {
                                const stepNum = i + 1;
                                const stepKey = `step${stepNum}` as keyof typeof audit.stepProgress;
                                return getStepStatus(audit.stepProgress[stepKey]);
                              })}
                            </div>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => handleViewAudit(audit)}>
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search audits..."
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
                    <SelectItem value="Planning">Planning</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Review">Review</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="Procurement">Procurement</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Audit Projects Table */}
          <Card>
            <CardHeader>
              <CardTitle>Audit Projects Tracking</CardTitle>
              <CardDescription>Detailed view of all audit projects and their current status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Audit Number</TableHead>
                    <TableHead>Project Title</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Current Step</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Target Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAudits.map((audit) => (
                    <TableRow key={audit.id}>
                      <TableCell className="font-mono">{audit.auditNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{audit.projectTitle}</div>
                          <div className="text-sm text-muted-foreground">{audit.auditor}</div>
                        </div>
                      </TableCell>
                      <TableCell>{audit.department}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">Step {audit.currentStep}/6</span>
                          {getPriorityBadge(audit.priority)}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(audit.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={(audit.currentStep / 6) * 100} className="w-16" />
                          <span className="text-sm">{Math.round((audit.currentStep / 6) * 100)}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(audit.targetDate)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleViewAudit(audit)}>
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

        <TabsContent value="compliance" className="space-y-6">
          {/* Compliance Overview */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Requirements</p>
                    <p className="text-2xl font-medium">{complianceData.length}</p>
                  </div>
                  <Clipboard className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Compliant</p>
                    <p className="text-2xl font-medium text-green-600">
                      {complianceData.filter(c => c.status === 'Compliant').length}
                    </p>
                  </div>
                  <CheckSquare className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Non-Compliant</p>
                    <p className="text-2xl font-medium text-red-600">
                      {complianceData.filter(c => c.status === 'Non-Compliant').length}
                    </p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Under Review</p>
                    <p className="text-2xl font-medium text-yellow-600">
                      {complianceData.filter(c => c.status === 'Under Review').length}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Compliance Tracking Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Compliance Requirements Tracking
              </CardTitle>
              <CardDescription>
                Monitor compliance status across all procurement requirements and regulations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Requirement</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Last Audit</TableHead>
                    <TableHead>Next Review</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {complianceData.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.requirement}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{item.category}</Badge>
                      </TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                      <TableCell>{getRiskBadge(item.riskLevel)}</TableCell>
                      <TableCell>{item.owner}</TableCell>
                      <TableCell>{formatDate(item.lastAuditDate)}</TableCell>
                      <TableCell>{formatDate(item.nextReviewDate)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <FileText className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Remedial Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Active Remedial Actions</CardTitle>
              <CardDescription>Current actions being taken to address compliance gaps</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceData
                  .filter(item => item.remedialActions.length > 0)
                  .map((item) => (
                  <div key={item.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{item.requirement}</h4>
                      <div className="flex gap-2">
                        {getStatusBadge(item.status)}
                        {getRiskBadge(item.riskLevel)}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h5 className="text-sm font-medium">Remedial Actions:</h5>
                      <ul className="list-disc list-inside space-y-1">
                        {item.remedialActions.map((action, index) => (
                          <li key={index} className="text-sm text-muted-foreground">{action}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-3 text-sm text-muted-foreground">
                      Owner: {item.owner} • Due: {formatDate(item.nextReviewDate)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="governance" className="space-y-6">
          {/* Governance Overview */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Controls</p>
                    <p className="text-2xl font-medium">{governanceControls.length}</p>
                  </div>
                  <Gavel className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Effective Controls</p>
                    <p className="text-2xl font-medium text-green-600">
                      {governanceControls.filter(c => c.effectiveness === 'Effective').length}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Exceptions</p>
                    <p className="text-2xl font-medium text-orange-600">
                      {governanceControls.reduce((sum, c) => sum + c.exceptions, 0)}
                    </p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Under Review</p>
                    <p className="text-2xl font-medium text-yellow-600">
                      {governanceControls.filter(c => c.status === 'Under Review').length}
                    </p>
                  </div>
                  <Eye className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Governance Controls Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Governance Controls Framework
              </CardTitle>
              <CardDescription>
                Monitor and manage internal controls for procurement processes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Control Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Framework</TableHead>
                    <TableHead>Effectiveness</TableHead>
                    <TableHead>Testing Frequency</TableHead>
                    <TableHead>Last Tested</TableHead>
                    <TableHead>Exceptions</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {governanceControls.map((control) => (
                    <TableRow key={control.id}>
                      <TableCell className="font-medium">{control.controlName}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{control.controlType}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{control.framework}</Badge>
                      </TableCell>
                      <TableCell>{getStatusBadge(control.effectiveness)}</TableCell>
                      <TableCell>{control.testingFrequency}</TableCell>
                      <TableCell>{formatDate(control.lastTested)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {control.exceptions > 0 && (
                            <AlertTriangle className="h-4 w-4 text-orange-600" />
                          )}
                          <span>{control.exceptions}</span>
                        </div>
                      </TableCell>
                      <TableCell>{control.owner}</TableCell>
                      <TableCell>{getStatusBadge(control.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Control Testing Schedule */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Control Tests</CardTitle>
              <CardDescription>Scheduled control testing activities for the next 3 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {governanceControls
                  .filter(control => new Date(control.nextTest) <= new Date(Date.now() + 90 * 24 * 60 * 60 * 1000))
                  .sort((a, b) => new Date(a.nextTest).getTime() - new Date(b.nextTest).getTime())
                  .map((control) => (
                  <div key={control.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{control.controlName}</h4>
                      <p className="text-sm text-muted-foreground">
                        {control.controlType} • {control.framework} • {control.owner}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Next Test</div>
                        <div className="font-medium">{formatDate(control.nextTest)}</div>
                      </div>
                      {getStatusBadge(control.effectiveness)}
                      <Button variant="outline" size="sm">
                        <Calendar className="h-3 w-3 mr-1" />
                        Schedule
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          {/* Report Overview */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Reports</p>
                    <p className="text-2xl font-medium">{auditReports.length}</p>
                  </div>
                  <FileText className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Final Reports</p>
                    <p className="text-2xl font-medium text-green-600">
                      {auditReports.filter(r => r.status === 'Final').length}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Findings</p>
                    <p className="text-2xl font-medium text-orange-600">
                      {auditReports.reduce((sum, r) => sum + r.findings, 0)}
                    </p>
                  </div>
                  <Search className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Critical Issues</p>
                    <p className="text-2xl font-medium text-red-600">
                      {auditReports.reduce((sum, r) => sum + r.criticalIssues, 0)}
                    </p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Audit Reports Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Audit Reports Repository
              </CardTitle>
              <CardDescription>
                Comprehensive audit reports with findings, recommendations, and follow-up actions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Number</TableHead>
                    <TableHead>Report Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Findings</TableHead>
                    <TableHead>Overall Rating</TableHead>
                    <TableHead>Issued Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-mono">{report.reportNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{report.reportTitle}</div>
                          <div className="text-sm text-muted-foreground">{report.auditor}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{report.reportType}</Badge>
                      </TableCell>
                      <TableCell>{getStatusBadge(report.status)}</TableCell>
                      <TableCell>
                        <div className="text-center">
                          <div className="font-medium">{report.findings}</div>
                          <div className="text-xs text-muted-foreground">
                            {report.criticalIssues} critical
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(report.overallRating)}</TableCell>
                      <TableCell>{formatDate(report.issuedDate)}</TableCell>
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

          {/* Report Details */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Report Summary</CardTitle>
                <CardDescription>Key highlights from the latest audit report</CardDescription>
              </CardHeader>
              <CardContent>
                {auditReports[0] && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium">{auditReports[0].reportTitle}</h4>
                      <p className="text-sm text-muted-foreground">{auditReports[0].reportNumber} • {auditReports[0].auditPeriod}</p>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium mb-2">Executive Summary</h5>
                      <p className="text-sm text-muted-foreground">{auditReports[0].executiveSummary}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center p-2 border rounded">
                        <div className="font-medium">{auditReports[0].findings}</div>
                        <div className="text-xs text-muted-foreground">Findings</div>
                      </div>
                      <div className="text-center p-2 border rounded">
                        <div className="font-medium">{auditReports[0].recommendations}</div>
                        <div className="text-xs text-muted-foreground">Recommendations</div>
                      </div>
                      <div className="text-center p-2 border rounded">
                        <div className="font-medium">{auditReports[0].criticalIssues}</div>
                        <div className="text-xs text-muted-foreground">Critical Issues</div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Action Plan Status</CardTitle>
                <CardDescription>Follow-up actions and implementation progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {auditReports.filter(r => r.status === 'Final').map((report) => (
                    <div key={report.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium">{report.reportNumber}</h5>
                        {getStatusBadge(report.overallRating)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{report.actionPlan}</p>
                      <div className="text-xs text-muted-foreground">
                        Follow-up due: {formatDate(report.followUpDate)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* New Audit Form Modal */}
      <Dialog open={showNewAuditForm} onOpenChange={setShowNewAuditForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create New Audit Project
            </DialogTitle>
            <DialogDescription>
              Initialize a new cost reduction audit with comprehensive 6-step framework
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Project Title *</label>
                <Input
                  placeholder="Enter audit project title"
                  value={newAudit.projectTitle}
                  onChange={(e) => setNewAudit(prev => ({ ...prev, projectTitle: e.target.value }))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Initiative ID</label>
                <Input
                  placeholder="Related initiative ID (optional)"
                  value={newAudit.initiativeId}
                  onChange={(e) => setNewAudit(prev => ({ ...prev, initiativeId: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Department *</label>
                <Select value={newAudit.department} onValueChange={(value) => setNewAudit(prev => ({ ...prev, department: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Procurement">Procurement</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Auditor *</label>
                <Select value={newAudit.auditor} onValueChange={(value) => setNewAudit(prev => ({ ...prev, auditor: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Assign auditor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Internal Audit Team">Internal Audit Team</SelectItem>
                    <SelectItem value="Compliance Team">Compliance Team</SelectItem>
                    <SelectItem value="External Auditor">External Auditor</SelectItem>
                    <SelectItem value="Risk Management">Risk Management</SelectItem>
                    <SelectItem value="IT Audit Specialist">IT Audit Specialist</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Priority</label>
                <Select value={newAudit.priority} onValueChange={(value) => setNewAudit(prev => ({ ...prev, priority: value }))}>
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
              <div>
                <label className="text-sm font-medium mb-2 block">Target Completion Date *</label>
                <Input
                  type="date"
                  value={newAudit.targetDate}
                  onChange={(e) => setNewAudit(prev => ({ ...prev, targetDate: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Estimated Savings (IDR)</label>
              <Input
                type="number"
                placeholder="0"
                value={newAudit.estimatedSavings}
                onChange={(e) => setNewAudit(prev => ({ ...prev, estimatedSavings: e.target.value }))}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Audit Scope</label>
              <Textarea
                placeholder="Define the scope and boundaries of this audit..."
                value={newAudit.scope}
                onChange={(e) => setNewAudit(prev => ({ ...prev, scope: e.target.value }))}
                rows={3}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Audit Objectives</label>
              <Textarea
                placeholder="Specify the key objectives and expected outcomes..."
                value={newAudit.objectives}
                onChange={(e) => setNewAudit(prev => ({ ...prev, objectives: e.target.value }))}
                rows={3}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Risk Factors</label>
              <Textarea
                placeholder="Identify potential risks and considerations..."
                value={newAudit.riskFactors}
                onChange={(e) => setNewAudit(prev => ({ ...prev, riskFactors: e.target.value }))}
                rows={2}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowNewAuditForm(false)}>
                Cancel
              </Button>
              <Button variant="outline">
                Save as Draft
              </Button>
              <Button 
                onClick={handleSubmitNewAudit}
                disabled={isCreatingAudit || !newAudit.projectTitle || !newAudit.department || !newAudit.auditor || !newAudit.targetDate}
              >
                {isCreatingAudit ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Audit Project
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Audit Detail Modal */}
      <Dialog open={showAuditDetail} onOpenChange={setShowAuditDetail}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5" />
              {selectedAudit?.projectTitle}
            </DialogTitle>
            <DialogDescription>
              {selectedAudit?.auditNumber} • {selectedAudit?.department} • {selectedAudit?.auditor}
            </DialogDescription>
          </DialogHeader>
          
          {selectedAudit && (
            <div className="space-y-6">
              {/* Audit Header Info */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <h4 className="font-medium mb-2">Status & Progress</h4>
                  <div className="space-y-2">
                    {getStatusBadge(selectedAudit.status)}
                    {getPriorityBadge(selectedAudit.priority)}
                    <div className="text-sm">Step {selectedAudit.currentStep}/6</div>
                    <Progress value={(selectedAudit.currentStep / 6) * 100} className="w-full" />
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Financial Information</h4>
                  <div className="space-y-1">
                    <div className="text-sm">Estimated: {formatCurrency(selectedAudit.estimatedSavings)}</div>
                    <div className="text-sm">Verified: {formatCurrency(selectedAudit.verifiedSavings)}</div>
                    <div className="text-sm">Compliance: {selectedAudit.complianceScore}%</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Timeline</h4>
                  <div className="space-y-1">
                    <div className="text-sm">Started: {formatDate(selectedAudit.startDate)}</div>
                    <div className="text-sm">Target: {formatDate(selectedAudit.targetDate)}</div>
                    {selectedAudit.completionDate && (
                      <div className="text-sm">Completed: {formatDate(selectedAudit.completionDate)}</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Step Progress */}
              <div>
                <h4 className="font-medium mb-3">6-Step Framework Progress</h4>
                <div className="grid grid-cols-6 gap-3">
                  {[
                    'Inisiasi Ide',
                    'Verifikasi Ide', 
                    'Approval Supervisor',
                    'Pelaksanaan Ide',
                    'Verifikasi Hasil',
                    'Approval & Standarisasi'
                  ].map((title, index) => {
                    const stepNum = index + 1;
                    const stepKey = `step${stepNum}` as keyof typeof selectedAudit.stepProgress;
                    const step = selectedAudit.stepProgress[stepKey];
                    
                    return (
                      <div key={stepNum} className="text-center p-3 border rounded-lg">
                        <div className="flex justify-center mb-2">
                          {getStepStatus(step)}
                        </div>
                        <div className="text-xs font-medium">Step {stepNum}</div>
                        <div className="text-xs text-muted-foreground">{title}</div>
                        {step.completedDate && (
                          <div className="text-xs text-green-600 mt-1">
                            {formatDate(step.completedDate)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Findings & Recommendations */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Key Findings</h4>
                  <ul className="space-y-2">
                    {selectedAudit.findings.map((finding, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        {finding}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Recommendations</h4>
                  <ul className="space-y-2">
                    {selectedAudit.recommendations.map((recommendation, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                        <Target className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        {recommendation}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Documents */}
              <div>
                <h4 className="font-medium mb-2">Supporting Documents</h4>
                <div className="grid grid-cols-3 gap-2">
                  {selectedAudit.documents.map((doc, index) => (
                    <Button key={index} variant="outline" size="sm" className="justify-start">
                      <FileText className="h-3 w-3 mr-2" />
                      {doc}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Audit
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
                <Button variant="outline">
                  <Send className="h-4 w-4 mr-2" />
                  Send Update
                </Button>
                {selectedAudit.status !== 'Completed' && (
                  <Button>
                    <Activity className="h-4 w-4 mr-2" />
                    Progress to Next Step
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