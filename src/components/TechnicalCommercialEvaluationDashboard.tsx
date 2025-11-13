import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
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
import { Checkbox } from './ui/checkbox';
import { Switch } from './ui/switch';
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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  PieChart,
  Pie,
  Cell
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
  Award, 
  Target, 
  Download, 
  Upload, 
  Save, 
  Send, 
  Copy, 
  Star, 
  Flag, 
  Settings,
  MoreHorizontal,
  Trash2,
  Archive,
  RefreshCw,
  Calculator,
  Zap,
  Building2,
  DollarSign,
  Percent,
  TrendingUp,
  TrendingDown,
  Calendar,
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Database,
  Paperclip,
  MessageSquare,
  ClipboardList,
  CheckSquare,
  PlayCircle,
  Pause,
  StopCircle,
  RotateCcw,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  FileCheck,
  PenTool,
  Stamp,
  Scale,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Activity,
  Layers,
  Package,
  Truck,
  Shield,
  Briefcase,
  HardHat,
  Cog,
  Wrench,
  Factory,
  Cpu,
  Battery,
  Gauge,
  Info,
  X
} from 'lucide-react';

// Types for Technical & Commercial Evaluation
interface EvaluationCriteria {
  id: string;
  category: 'technical' | 'commercial';
  name: string;
  description: string;
  weight: number;
  maxScore: number;
  subCriteria?: SubCriteria[];
  isMandatory: boolean;
}

interface SubCriteria {
  id: string;
  name: string;
  description: string;
  weight: number;
  maxScore: number;
}

interface Vendor {
  id: string;
  name: string;
  companyType: string;
  registrationNumber: string;
  address: string;
  contactPerson: string;
  email: string;
  phone: string;
  website: string;
  establishedYear: number;
  employeeCount: string;
  certifications: string[];
  experience: string;
  previousProjects: string[];
  documents: VendorDocument[];
  status: 'invited' | 'submitted' | 'under_evaluation' | 'evaluated' | 'qualified' | 'disqualified';
  submissionDate?: string;
  evaluationDate?: string;
}

interface VendorDocument {
  id: string;
  name: string;
  type: 'technical_proposal' | 'commercial_proposal' | 'company_profile' | 'certification' | 'reference' | 'financial';
  uploadDate: string;
  size: string;
  status: 'pending' | 'reviewed' | 'approved' | 'rejected';
}

interface VendorScore {
  vendorId: string;
  criteriaId: string;
  score: number;
  comment: string;
  evaluatedBy: string;
  evaluationDate: string;
  subScores?: { [subCriteriaId: string]: number };
}

interface Evaluation {
  id: string;
  title: string;
  description: string;
  category: 'goods' | 'services' | 'works';
  type: 'machines' | 'materials' | 'equipment' | 'software' | 'construction' | 'consulting';
  rfxId: string;
  status: 'draft' | 'in_progress' | 'completed' | 'approved' | 'cancelled';
  createdDate: string;
  startDate?: string;
  targetCompletionDate: string;
  actualCompletionDate?: string;
  evaluationTeam: string[];
  vendors: Vendor[];
  criteria: EvaluationCriteria[];
  scores: VendorScore[];
  minPassingScore: number;
  technicalWeight: number;
  commercialWeight: number;
  evaluatedBy: string;
  approvedBy?: string;
  approvalDate?: string;
  budget: number;
  currency: string;
  notes: string;
}

// Sample detailed evaluation data for CNC Machine Procurement
const cncMachineEvaluation: Evaluation = {
  id: 'eval-cnc-001',
  title: 'CNC Machining Center Procurement',
  description: 'Procurement of 2 units CNC Machining Centers for manufacturing facility expansion',
  category: 'goods',
  type: 'machines',
  rfxId: 'RFQ-2024-001',
  status: 'completed',
  createdDate: '2024-01-15',
  startDate: '2024-02-01',
  targetCompletionDate: '2024-02-20',
  actualCompletionDate: '2024-02-18',
  evaluationTeam: ['Sarah Johnson', 'Michael Chen', 'David Kim'],
  minPassingScore: 75,
  technicalWeight: 65,
  commercialWeight: 35,
  evaluatedBy: 'Technical Evaluation Committee',
  approvedBy: 'Sarah Johnson',
  approvalDate: '2024-02-20',
  budget: 5000000000,
  currency: 'IDR',
  notes: 'High precision CNC machines required for automotive parts manufacturing',
  
  criteria: [
    {
      id: 'tech-1',
      category: 'technical',
      name: 'Technical Specifications',
      description: 'Machine technical specifications and performance capabilities',
      weight: 35,
      maxScore: 100,
      isMandatory: true,
      subCriteria: [
        { id: 'tech-1-1', name: 'Spindle Speed & Power', description: 'Spindle RPM and power specifications', weight: 30, maxScore: 100 },
        { id: 'tech-1-2', name: 'Accuracy & Precision', description: 'Positioning accuracy and repeatability', weight: 40, maxScore: 100 },
        { id: 'tech-1-3', name: 'Working Envelope', description: 'Machine working dimensions and capacity', weight: 30, maxScore: 100 }
      ]
    },
    {
      id: 'tech-2',
      category: 'technical',
      name: 'Quality & Reliability',
      description: 'Build quality, reliability, and durability assessment',
      weight: 30,
      maxScore: 100,
      isMandatory: true,
      subCriteria: [
        { id: 'tech-2-1', name: 'Build Quality', description: 'Construction materials and manufacturing quality', weight: 50, maxScore: 100 },
        { id: 'tech-2-2', name: 'Reliability Track Record', description: 'Historical performance and uptime data', weight: 50, maxScore: 100 }
      ]
    },
    {
      id: 'comm-1',
      category: 'commercial',
      name: 'Pricing',
      description: 'Total cost of ownership including purchase, installation, and operation',
      weight: 50,
      maxScore: 100,
      isMandatory: true,
      subCriteria: [
        { id: 'comm-1-1', name: 'Purchase Price', description: 'Initial equipment purchase cost', weight: 60, maxScore: 100 },
        { id: 'comm-1-2', name: 'Operating Costs', description: 'Ongoing operational and maintenance costs', weight: 40, maxScore: 100 }
      ]
    },
    {
      id: 'comm-2',
      category: 'commercial',
      name: 'Support & Service',
      description: 'After-sales support, warranty, and service quality',
      weight: 50,
      maxScore: 100,
      isMandatory: true,
      subCriteria: [
        { id: 'comm-2-1', name: 'Warranty Terms', description: 'Warranty period and coverage', weight: 40, maxScore: 100 },
        { id: 'comm-2-2', name: 'Service Network', description: 'Service availability and response time', weight: 35, maxScore: 100 },
        { id: 'comm-2-3', name: 'Training Support', description: 'Operator training and documentation', weight: 25, maxScore: 100 }
      ]
    }
  ],
  
  vendors: [
    {
      id: 'vendor-cnc-1',
      name: 'PT Precision Machinery Solutions',
      companyType: 'PT',
      registrationNumber: 'REG-PMS-2024-001',
      address: 'Jl. Industri Utama No. 150, Jakarta',
      contactPerson: 'Hiroshi Tanaka',
      email: 'hiroshi.tanaka@precision-machinery.co.id',
      phone: '+62 21 5551234',
      website: 'www.precision-machinery.co.id',
      establishedYear: 2010,
      employeeCount: '200-500',
      certifications: ['ISO 9001:2015', 'CE Marking', 'JIS Certification'],
      experience: '15+ years in CNC machine manufacturing',
      previousProjects: ['Toyota Motor Indonesia', 'Astra Otoparts', 'United Tractors'],
      status: 'evaluated',
      submissionDate: '2024-02-03',
      evaluationDate: '2024-02-15',
      documents: [
        { id: 'doc-1', name: 'Technical Proposal', type: 'technical_proposal', uploadDate: '2024-02-03', size: '15.2 MB', status: 'approved' },
        { id: 'doc-2', name: 'Commercial Proposal', type: 'commercial_proposal', uploadDate: '2024-02-03', size: '8.5 MB', status: 'approved' }
      ]
    },
    {
      id: 'vendor-cnc-2',
      name: 'CV Advanced Manufacturing Tech',
      companyType: 'CV',
      registrationNumber: 'REG-AMT-2024-002',
      address: 'Jl. Teknologi No. 88, Bandung',
      contactPerson: 'Hans Mueller',
      email: 'hans.mueller@amt-solutions.co.id',
      phone: '+62 22 7776543',
      website: 'www.amt-solutions.co.id',
      establishedYear: 2015,
      employeeCount: '50-100',
      certifications: ['ISO 9001:2015', 'CE Marking'],
      experience: '10+ years in precision machining solutions',
      previousProjects: ['PT Steel Indonesia', 'Krakatau Steel', 'Bakrie Metal'],
      status: 'evaluated',
      submissionDate: '2024-02-04',
      evaluationDate: '2024-02-16',
      documents: [
        { id: 'doc-3', name: 'Technical Proposal', type: 'technical_proposal', uploadDate: '2024-02-04', size: '12.8 MB', status: 'approved' },
        { id: 'doc-4', name: 'Commercial Proposal', type: 'commercial_proposal', uploadDate: '2024-02-04', size: '6.2 MB', status: 'approved' }
      ]
    },
    {
      id: 'vendor-cnc-3',
      name: 'PT Industrial Equipment Supplier',
      companyType: 'PT',
      registrationNumber: 'REG-IES-2024-003',
      address: 'Jl. Manufaktur No. 200, Surabaya',
      contactPerson: 'Robert Chen',
      email: 'robert.chen@industrial-equipment.co.id',
      phone: '+62 31 8889999',
      website: 'www.industrial-equipment.co.id',
      establishedYear: 2008,
      employeeCount: '100-200',
      certifications: ['ISO 9001:2015', 'SNI Certification'],
      experience: '16+ years in industrial equipment supply',
      previousProjects: ['Pertamina', 'PLN', 'Pupuk Indonesia'],
      status: 'evaluated',
      submissionDate: '2024-02-05',
      evaluationDate: '2024-02-17',
      documents: [
        { id: 'doc-5', name: 'Technical Proposal', type: 'technical_proposal', uploadDate: '2024-02-05', size: '18.1 MB', status: 'approved' },
        { id: 'doc-6', name: 'Commercial Proposal', type: 'commercial_proposal', uploadDate: '2024-02-05', size: '9.7 MB', status: 'approved' }
      ]
    }
  ],
  
  scores: [
    // Vendor 1 scores
    { vendorId: 'vendor-cnc-1', criteriaId: 'tech-1', score: 92, comment: 'Excellent technical specifications, meets all requirements', evaluatedBy: 'Sarah Johnson', evaluationDate: '2024-02-15', subScores: { 'tech-1-1': 95, 'tech-1-2': 90, 'tech-1-3': 91 } },
    { vendorId: 'vendor-cnc-1', criteriaId: 'tech-2', score: 88, comment: 'High build quality, good reliability track record', evaluatedBy: 'Michael Chen', evaluationDate: '2024-02-15', subScores: { 'tech-2-1': 90, 'tech-2-2': 86 } },
    { vendorId: 'vendor-cnc-1', criteriaId: 'comm-1', score: 78, comment: 'Competitive pricing but high operating costs', evaluatedBy: 'David Kim', evaluationDate: '2024-02-15', subScores: { 'comm-1-1': 85, 'comm-1-2': 68 } },
    { vendorId: 'vendor-cnc-1', criteriaId: 'comm-2', score: 85, comment: 'Excellent warranty and service support', evaluatedBy: 'David Kim', evaluationDate: '2024-02-15', subScores: { 'comm-2-1': 88, 'comm-2-2': 85, 'comm-2-3': 82 } },
    
    // Vendor 2 scores
    { vendorId: 'vendor-cnc-2', criteriaId: 'tech-1', score: 85, comment: 'Good technical specs, minor gaps in precision', evaluatedBy: 'Sarah Johnson', evaluationDate: '2024-02-16', subScores: { 'tech-1-1': 88, 'tech-1-2': 80, 'tech-1-3': 87 } },
    { vendorId: 'vendor-cnc-2', criteriaId: 'tech-2', score: 82, comment: 'Adequate build quality, limited reliability data', evaluatedBy: 'Michael Chen', evaluationDate: '2024-02-16', subScores: { 'tech-2-1': 85, 'tech-2-2': 78 } },
    { vendorId: 'vendor-cnc-2', criteriaId: 'comm-1', score: 90, comment: 'Very competitive pricing and low operating costs', evaluatedBy: 'David Kim', evaluationDate: '2024-02-16', subScores: { 'comm-1-1': 92, 'comm-1-2': 87 } },
    { vendorId: 'vendor-cnc-2', criteriaId: 'comm-2', score: 75, comment: 'Limited service network, standard warranty', evaluatedBy: 'David Kim', evaluationDate: '2024-02-16', subScores: { 'comm-2-1': 75, 'comm-2-2': 72, 'comm-2-3': 78 } },
    
    // Vendor 3 scores
    { vendorId: 'vendor-cnc-3', criteriaId: 'tech-1', score: 80, comment: 'Meets basic requirements, some limitations', evaluatedBy: 'Sarah Johnson', evaluationDate: '2024-02-17', subScores: { 'tech-1-1': 82, 'tech-1-2': 75, 'tech-1-3': 83 } },
    { vendorId: 'vendor-cnc-3', criteriaId: 'tech-2', score: 78, comment: 'Standard build quality, average reliability', evaluatedBy: 'Michael Chen', evaluationDate: '2024-02-17', subScores: { 'tech-2-1': 80, 'tech-2-2': 76 } },
    { vendorId: 'vendor-cnc-3', criteriaId: 'comm-1', score: 85, comment: 'Good pricing, reasonable operating costs', evaluatedBy: 'David Kim', evaluationDate: '2024-02-17', subScores: { 'comm-1-1': 88, 'comm-1-2': 80 } },
    { vendorId: 'vendor-cnc-3', criteriaId: 'comm-2', score: 80, comment: 'Decent support, local service advantage', evaluatedBy: 'David Kim', evaluationDate: '2024-02-17', subScores: { 'comm-2-1': 78, 'comm-2-2': 82, 'comm-2-3': 80 } }
  ]
};

export function TechnicalCommercialEvaluationDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedEvaluation, setSelectedEvaluation] = useState<string>('');
  const [showEvaluationForm, setShowEvaluationForm] = useState(false);
  const [showScoring, setShowScoring] = useState(false);
  const [currentVendor, setCurrentVendor] = useState<string>('');
  const [currentCriteria, setCurrentCriteria] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [evaluationStep, setEvaluationStep] = useState(1);
  
  // KPI Detail Modals
  const [showKPIDetails, setShowKPIDetails] = useState<string>('');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');

  // Form states
  const [newEvaluationData, setNewEvaluationData] = useState({
    title: '',
    description: '',
    category: '',
    type: '',
    budget: '',
    technicalWeight: 60,
    commercialWeight: 40,
    minPassingScore: 70,
    targetDate: ''
  });

  const [scoringData, setScoringData] = useState({
    score: '',
    comment: '',
    subScores: {} as { [key: string]: number }
  });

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
      in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-800', icon: PlayCircle },
      completed: { label: 'Completed', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      approved: { label: 'Approved', className: 'bg-emerald-100 text-emerald-800', icon: Award },
      cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-800', icon: XCircle },
      invited: { label: 'Invited', className: 'bg-purple-100 text-purple-800', icon: Mail },
      submitted: { label: 'Submitted', className: 'bg-blue-100 text-blue-800', icon: CheckSquare },
      under_evaluation: { label: 'Under Evaluation', className: 'bg-orange-100 text-orange-800', icon: ClipboardList },
      evaluated: { label: 'Evaluated', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      qualified: { label: 'Qualified', className: 'bg-emerald-100 text-emerald-800', icon: Award },
      disqualified: { label: 'Disqualified', className: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.draft;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const startEvaluation = (evaluationId: string) => {
    setSelectedEvaluation(evaluationId);
    setActiveTab('scoring');
  };

  const viewComparison = (evaluationId: string) => {
    setSelectedEvaluation(evaluationId);
    setActiveTab('comparison');
  };

  const openKPIDetails = (type: string) => {
    setShowKPIDetails(type);
  };

  const selectTemplate = (templateId: string) => {
    setSelectedTemplate(templateId);
  };

  // Calculate vendor total scores
  const calculateVendorTotalScore = (vendorId: string, evaluation: Evaluation): number => {
    const vendorScores = evaluation.scores.filter(s => s.vendorId === vendorId);
    let totalTechnicalScore = 0;
    let totalCommercialScore = 0;
    
    vendorScores.forEach(score => {
      const criteria = evaluation.criteria.find(c => c.id === score.criteriaId);
      if (criteria) {
        const weightedScore = (score.score * criteria.weight) / 100;
        if (criteria.category === 'technical') {
          totalTechnicalScore += weightedScore;
        } else {
          totalCommercialScore += weightedScore;
        }
      }
    });
    
    const finalScore = (totalTechnicalScore * evaluation.technicalWeight / 100) + 
                     (totalCommercialScore * evaluation.commercialWeight / 100);
    return Math.round(finalScore);
  };

  // Prepare radar chart data for vendor comparison
  const getRadarData = (evaluation: Evaluation) => {
    return evaluation.criteria.map(criteria => {
      const data: any = { criteria: criteria.name };
      evaluation.vendors.forEach(vendor => {
        const score = evaluation.scores.find(s => s.vendorId === vendor.id && s.criteriaId === criteria.id);
        data[vendor.name] = score ? score.score : 0;
      });
      return data;
    });
  };

  // Calculate KPI data
  const totalEvaluations = 8; // Mock data
  const activeEvaluations = 3; // Mock data
  const completedEvaluations = 5; // Mock data
  const pendingApprovals = 1; // Mock data

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Technical & Commercial Evaluation</h2>
          <p className="text-muted-foreground">Comprehensive vendor evaluation with weighted scoring methodology</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Results
          </Button>
          <Button onClick={() => setShowEvaluationForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Evaluation
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('total')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{totalEvaluations}</div>
                <div className="text-sm text-muted-foreground">Total Evaluations</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('in_progress')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <PlayCircle className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">{activeEvaluations}</div>
                <div className="text-sm text-muted-foreground">In Progress</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('completed')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{completedEvaluations}</div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('pending_approval')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Award className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium">{pendingApprovals}</div>
                <div className="text-sm text-muted-foreground">Pending Approval</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="evaluations">Active Evaluations</TabsTrigger>
          <TabsTrigger value="scoring">Scoring Matrix</TabsTrigger>
          <TabsTrigger value="comparison">Vendor Comparison</TabsTrigger>
          <TabsTrigger value="results">Results & Reports</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Target className="h-8 w-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-medium">87%</div>
                    <div className="text-sm text-muted-foreground">Avg Score</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-8 w-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-medium">24</div>
                    <div className="text-sm text-muted-foreground">Vendors Evaluated</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Clock className="h-8 w-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-medium">5.2</div>
                    <div className="text-sm text-muted-foreground">Avg Days</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Award className="h-8 w-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-medium">92%</div>
                    <div className="text-sm text-muted-foreground">Qualification Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Evaluations */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Evaluations</CardTitle>
              <CardDescription>Latest evaluation activities and their status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Evaluation</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Vendors</TableHead>
                    <TableHead>Budget</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <div>
                        <div className="font-medium">CNC Machining Center Procurement</div>
                        <div className="text-sm text-muted-foreground">RFQ-2024-001</div>
                        <div className="text-xs text-muted-foreground">Evaluator: Technical Committee</div>
                      </div>
                    </TableCell>
                    <TableCell>Manufacturing Equipment</TableCell>
                    <TableCell>3 vendors</TableCell>
                    <TableCell className="font-medium">{formatCurrency(5000000000)}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={100} className="h-2 w-20" />
                        <span className="text-xs text-muted-foreground">100% complete</span>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge('completed')}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm" onClick={() => setActiveTab('scoring')}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => setActiveTab('comparison')}>
                          <BarChart3 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                  
                  <TableRow>
                    <TableCell>
                      <div>
                        <div className="font-medium">Steel Material Supplier Qualification</div>
                        <div className="text-sm text-muted-foreground">RFQ-2024-008</div>
                        <div className="text-xs text-muted-foreground">Evaluator: Materials Team</div>
                      </div>
                    </TableCell>
                    <TableCell>Raw Materials</TableCell>
                    <TableCell>4 vendors</TableCell>
                    <TableCell className="font-medium">{formatCurrency(2500000000)}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={75} className="h-2 w-20" />
                        <span className="text-xs text-muted-foreground">75% complete</span>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge('in_progress')}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm">
                          <PlayCircle className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                  
                  <TableRow>
                    <TableCell>
                      <div>
                        <div className="font-medium">IT Services Provider Evaluation</div>
                        <div className="text-sm text-muted-foreground">RFQ-2024-012</div>
                        <div className="text-xs text-muted-foreground">Evaluator: IT Committee</div>
                      </div>
                    </TableCell>
                    <TableCell>Services</TableCell>
                    <TableCell>5 vendors</TableCell>
                    <TableCell className="font-medium">{formatCurrency(1200000000)}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={40} className="h-2 w-20" />
                        <span className="text-xs text-muted-foreground">40% complete</span>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge('in_progress')}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm">
                          <PlayCircle className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell>
                      <div>
                        <div className="font-medium">Construction Equipment Rental</div>
                        <div className="text-sm text-muted-foreground">RFQ-2024-015</div>
                        <div className="text-xs text-muted-foreground">Evaluator: Construction Team</div>
                      </div>
                    </TableCell>
                    <TableCell>Equipment Rental</TableCell>
                    <TableCell>3 vendors</TableCell>
                    <TableCell className="font-medium">{formatCurrency(800000000)}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={15} className="h-2 w-20" />
                        <span className="text-xs text-muted-foreground">15% complete</span>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge('draft')}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm">
                          <PlayCircle className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Evaluation Templates Quick Access */}
          <Card>
            <CardHeader>
              <CardTitle>Evaluation Templates</CardTitle>
              <CardDescription>Pre-configured evaluation templates for different procurement categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => selectTemplate('machinery')}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Cog className="h-5 w-5 text-blue-600" />
                      Machinery & Equipment
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground mb-3">Technical specifications, quality, performance</p>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>8 criteria</span>
                      <span>65% technical weight</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => selectTemplate('materials')}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Package className="h-5 w-5 text-green-600" />
                      Raw Materials
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground mb-3">Quality, supply capacity, certification</p>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>6 criteria</span>
                      <span>50% technical weight</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => selectTemplate('services')}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-purple-600" />
                      Services
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground mb-3">Expertise, methodology, track record</p>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>7 criteria</span>
                      <span>60% technical weight</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Active Evaluations Tab */}
        <TabsContent value="evaluations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>All Evaluations</CardTitle>
              <CardDescription>Manage all vendor evaluations and assessments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search evaluations..."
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

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Evaluation Details</TableHead>
                      <TableHead>Vendors & Budget</TableHead>
                      <TableHead>Evaluation Team</TableHead>
                      <TableHead>Timeline & Progress</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>
                        <div>
                          <div className="font-medium">CNC Machining Center Procurement</div>
                          <div className="text-sm text-muted-foreground">RFQ-2024-001</div>
                          <div className="text-xs text-blue-600">Manufacturing Equipment</div>
                          <div className="text-xs text-muted-foreground">Created: 15 Jan 2024</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">3 Vendors</div>
                          <div className="text-sm text-green-600">{formatCurrency(5000000000)}</div>
                          <div className="text-xs text-muted-foreground">Tech: 65% | Comm: 35%</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">Technical Committee</div>
                          <div className="text-muted-foreground">Sarah Johnson (Lead)</div>
                          <div className="text-muted-foreground">Michael Chen</div>
                          <div className="text-muted-foreground">David Kim</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <div className="text-sm">
                            <div>Target: 20 Feb 2024</div>
                            <div className="text-green-600">Completed: 18 Feb 2024</div>
                          </div>
                          <div className="space-y-1">
                            <Progress value={100} className="h-2 w-20" />
                            <span className="text-xs text-muted-foreground">100% complete</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge('approved')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm" onClick={() => setActiveTab('scoring')}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => setActiveTab('comparison')}>
                            <BarChart3 className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell>
                        <div>
                          <div className="font-medium">Steel Material Supplier Qualification</div>
                          <div className="text-sm text-muted-foreground">RFQ-2024-008</div>
                          <div className="text-xs text-blue-600">Raw Materials</div>
                          <div className="text-xs text-muted-foreground">Created: 05 Feb 2024</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">4 Vendors</div>
                          <div className="text-sm text-green-600">{formatCurrency(2500000000)}</div>
                          <div className="text-xs text-muted-foreground">Tech: 50% | Comm: 50%</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">Materials Team</div>
                          <div className="text-muted-foreground">Robert Johnson (Lead)</div>
                          <div className="text-muted-foreground">Lisa Wong</div>
                          <div className="text-muted-foreground">Kevin Liu</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <div className="text-sm">
                            <div>Target: 01 Mar 2024</div>
                            <div className="text-orange-600">In Progress</div>
                          </div>
                          <div className="space-y-1">
                            <Progress value={75} className="h-2 w-20" />
                            <span className="text-xs text-muted-foreground">75% complete</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge('in_progress')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <PlayCircle className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell>
                        <div>
                          <div className="font-medium">IT Services Provider Evaluation</div>
                          <div className="text-sm text-muted-foreground">RFQ-2024-012</div>
                          <div className="text-xs text-blue-600">IT Services</div>
                          <div className="text-xs text-muted-foreground">Created: 12 Feb 2024</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">5 Vendors</div>
                          <div className="text-sm text-green-600">{formatCurrency(1200000000)}</div>
                          <div className="text-xs text-muted-foreground">Tech: 60% | Comm: 40%</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">IT Committee</div>
                          <div className="text-muted-foreground">Carlos Rivera (Lead)</div>
                          <div className="text-muted-foreground">Jennifer Walsh</div>
                          <div className="text-muted-foreground">Alex Wong</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <div className="text-sm">
                            <div>Target: 10 Mar 2024</div>
                            <div className="text-blue-600">In Progress</div>
                          </div>
                          <div className="space-y-1">
                            <Progress value={40} className="h-2 w-20" />
                            <span className="text-xs text-muted-foreground">40% complete</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge('in_progress')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <PlayCircle className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell>
                        <div>
                          <div className="font-medium">Construction Equipment Rental</div>
                          <div className="text-sm text-muted-foreground">RFQ-2024-015</div>
                          <div className="text-xs text-blue-600">Equipment Rental</div>
                          <div className="text-xs text-muted-foreground">Created: 18 Feb 2024</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">3 Vendors</div>
                          <div className="text-sm text-green-600">{formatCurrency(800000000)}</div>
                          <div className="text-xs text-muted-foreground">Tech: 45% | Comm: 55%</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">Construction Team</div>
                          <div className="text-muted-foreground">Amanda Wilson (Lead)</div>
                          <div className="text-muted-foreground">Mike Rodriguez</div>
                          <div className="text-muted-foreground">Helen Chen</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <div className="text-sm">
                            <div>Target: 15 Mar 2024</div>
                            <div className="text-gray-600">Draft</div>
                          </div>
                          <div className="space-y-1">
                            <Progress value={15} className="h-2 w-20" />
                            <span className="text-xs text-muted-foreground">15% complete</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge('draft')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <PlayCircle className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Settings className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell>
                        <div>
                          <div className="font-medium">Laboratory Equipment Upgrade</div>
                          <div className="text-sm text-muted-foreground">RFQ-2024-020</div>
                          <div className="text-xs text-blue-600">Scientific Equipment</div>
                          <div className="text-xs text-muted-foreground">Created: 22 Feb 2024</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">2 Vendors</div>
                          <div className="text-sm text-green-600">{formatCurrency(3200000000)}</div>
                          <div className="text-xs text-muted-foreground">Tech: 70% | Comm: 30%</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">Lab Team</div>
                          <div className="text-muted-foreground">Dr. Sarah Chen (Lead)</div>
                          <div className="text-muted-foreground">Dr. Kevin Park</div>
                          <div className="text-muted-foreground">Maria Santos</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <div className="text-sm">
                            <div>Target: 25 Mar 2024</div>
                            <div className="text-orange-600">In Progress</div>
                          </div>
                          <div className="space-y-1">
                            <Progress value={60} className="h-2 w-20" />
                            <span className="text-xs text-muted-foreground">60% complete</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge('in_progress')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <PlayCircle className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell>
                        <div>
                          <div className="font-medium">Office Furniture & Equipment</div>
                          <div className="text-sm text-muted-foreground">RFQ-2024-025</div>
                          <div className="text-xs text-blue-600">Office Equipment</div>
                          <div className="text-xs text-muted-foreground">Created: 25 Feb 2024</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">6 Vendors</div>
                          <div className="text-sm text-green-600">{formatCurrency(450000000)}</div>
                          <div className="text-xs text-muted-foreground">Tech: 40% | Comm: 60%</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">Admin Team</div>
                          <div className="text-muted-foreground">John Anderson (Lead)</div>
                          <div className="text-muted-foreground">Lisa Martinez</div>
                          <div className="text-muted-foreground">Tom Wilson</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-2">
                          <div className="text-sm">
                            <div>Target: 30 Mar 2024</div>
                            <div className="text-green-600">Completed</div>
                          </div>
                          <div className="space-y-1">
                            <Progress value={100} className="h-2 w-20" />
                            <span className="text-xs text-muted-foreground">100% complete</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge('completed')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <BarChart3 className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Evaluation Summary Statistics */}
          <div className="grid grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Evaluation Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">On-time Completion</span>
                    <span className="font-medium text-green-600">85%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Duration</span>
                    <span className="font-medium">5.2 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Vendor Qualification Rate</span>
                    <span className="font-medium text-blue-600">92%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Category Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Equipment</span>
                    <div className="flex items-center gap-2">
                      <Progress value={35} className="h-2 w-16" />
                      <span className="text-sm font-medium">35%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Materials</span>
                    <div className="flex items-center gap-2">
                      <Progress value={25} className="h-2 w-16" />
                      <span className="text-sm font-medium">25%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Services</span>
                    <div className="flex items-center gap-2">
                      <Progress value={40} className="h-2 w-16" />
                      <span className="text-sm font-medium">40%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Team Workload</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Technical Committee</span>
                    <span className="font-medium text-orange-600">3 active</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Materials Team</span>
                    <span className="font-medium text-blue-600">2 active</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">IT Committee</span>
                    <span className="font-medium text-green-600">1 active</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Scoring Matrix Tab */}
        <TabsContent value="scoring" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Scoring Matrix - CNC Machining Center Procurement</CardTitle>
              <CardDescription>Detailed scoring breakdown for all vendors and criteria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Evaluation Summary */}
                <div className="grid grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg">
                  <div>
                    <div className="text-sm text-muted-foreground">Technical Weight</div>
                    <div className="text-lg font-medium text-blue-600">{cncMachineEvaluation.technicalWeight}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Commercial Weight</div>
                    <div className="text-lg font-medium text-green-600">{cncMachineEvaluation.commercialWeight}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Min Passing Score</div>
                    <div className="text-lg font-medium text-orange-600">{cncMachineEvaluation.minPassingScore}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Vendors Evaluated</div>
                    <div className="text-lg font-medium">{cncMachineEvaluation.vendors.length}</div>
                  </div>
                </div>

                {/* Scoring Matrix Table */}
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-64">Criteria</TableHead>
                        <TableHead className="w-16 text-center">Weight</TableHead>
                        {cncMachineEvaluation.vendors.map(vendor => (
                          <TableHead key={vendor.id} className="text-center min-w-32">
                            <div>
                              <div className="font-medium">{vendor.name}</div>
                              <div className="text-xs text-muted-foreground">{vendor.companyType}</div>
                            </div>
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {/* Technical Criteria Section */}
                      <TableRow className="bg-blue-50/50">
                        <TableCell colSpan={2 + cncMachineEvaluation.vendors.length} className="font-medium text-blue-700">
                          Technical Criteria ({cncMachineEvaluation.technicalWeight}% weight)
                        </TableCell>
                      </TableRow>
                      
                      {cncMachineEvaluation.criteria.filter(c => c.category === 'technical').map(criteria => (
                        <React.Fragment key={criteria.id}>
                          <TableRow>
                            <TableCell className="font-medium">
                              <div>
                                <div>{criteria.name}</div>
                                <div className="text-sm text-muted-foreground">{criteria.description}</div>
                              </div>
                            </TableCell>
                            <TableCell className="text-center font-medium">{criteria.weight}%</TableCell>
                            {cncMachineEvaluation.vendors.map(vendor => {
                              const score = cncMachineEvaluation.scores.find(s => 
                                s.vendorId === vendor.id && s.criteriaId === criteria.id
                              );
                              return (
                                <TableCell key={vendor.id} className="text-center">
                                  <div className="space-y-1">
                                    <div className={`text-lg font-medium ${
                                      score && score.score >= 85 ? 'text-green-600' :
                                      score && score.score >= 75 ? 'text-blue-600' :
                                      score && score.score >= 60 ? 'text-orange-600' : 'text-red-600'
                                    }`}>
                                      {score ? score.score : 0}
                                    </div>
                                    <Progress 
                                      value={score ? score.score : 0} 
                                      className="h-2" 
                                    />
                                  </div>
                                </TableCell>
                              );
                            })}
                          </TableRow>
                          
                          {/* Sub-criteria */}
                          {criteria.subCriteria?.map(subCriteria => (
                            <TableRow key={subCriteria.id} className="bg-muted/20">
                              <TableCell className="pl-8 text-sm">
                                <div>
                                  <div className="font-medium">{subCriteria.name}</div>
                                  <div className="text-xs text-muted-foreground">{subCriteria.description}</div>
                                </div>
                              </TableCell>
                              <TableCell className="text-center text-sm">{subCriteria.weight}%</TableCell>
                              {cncMachineEvaluation.vendors.map(vendor => {
                                const mainScore = cncMachineEvaluation.scores.find(s => 
                                  s.vendorId === vendor.id && s.criteriaId === criteria.id
                                );
                                const subScore = mainScore?.subScores?.[subCriteria.id];
                                return (
                                  <TableCell key={vendor.id} className="text-center">
                                    <div className={`text-sm font-medium ${
                                      subScore && subScore >= 85 ? 'text-green-600' :
                                      subScore && subScore >= 75 ? 'text-blue-600' :
                                      subScore && subScore >= 60 ? 'text-orange-600' : 'text-red-600'
                                    }`}>
                                      {subScore || 0}
                                    </div>
                                  </TableCell>
                                );
                              })}
                            </TableRow>
                          ))}
                        </React.Fragment>
                      ))}

                      {/* Commercial Criteria Section */}
                      <TableRow className="bg-green-50/50">
                        <TableCell colSpan={2 + cncMachineEvaluation.vendors.length} className="font-medium text-green-700">
                          Commercial Criteria ({cncMachineEvaluation.commercialWeight}% weight)
                        </TableCell>
                      </TableRow>
                      
                      {cncMachineEvaluation.criteria.filter(c => c.category === 'commercial').map(criteria => (
                        <React.Fragment key={criteria.id}>
                          <TableRow>
                            <TableCell className="font-medium">
                              <div>
                                <div>{criteria.name}</div>
                                <div className="text-sm text-muted-foreground">{criteria.description}</div>
                              </div>
                            </TableCell>
                            <TableCell className="text-center font-medium">{criteria.weight}%</TableCell>
                            {cncMachineEvaluation.vendors.map(vendor => {
                              const score = cncMachineEvaluation.scores.find(s => 
                                s.vendorId === vendor.id && s.criteriaId === criteria.id
                              );
                              return (
                                <TableCell key={vendor.id} className="text-center">
                                  <div className="space-y-1">
                                    <div className={`text-lg font-medium ${
                                      score && score.score >= 85 ? 'text-green-600' :
                                      score && score.score >= 75 ? 'text-blue-600' :
                                      score && score.score >= 60 ? 'text-orange-600' : 'text-red-600'
                                    }`}>
                                      {score ? score.score : 0}
                                    </div>
                                    <Progress 
                                      value={score ? score.score : 0} 
                                      className="h-2" 
                                    />
                                  </div>
                                </TableCell>
                              );
                            })}
                          </TableRow>
                          
                          {/* Sub-criteria */}
                          {criteria.subCriteria?.map(subCriteria => (
                            <TableRow key={subCriteria.id} className="bg-muted/20">
                              <TableCell className="pl-8 text-sm">
                                <div>
                                  <div className="font-medium">{subCriteria.name}</div>
                                  <div className="text-xs text-muted-foreground">{subCriteria.description}</div>
                                </div>
                              </TableCell>
                              <TableCell className="text-center text-sm">{subCriteria.weight}%</TableCell>
                              {cncMachineEvaluation.vendors.map(vendor => {
                                const mainScore = cncMachineEvaluation.scores.find(s => 
                                  s.vendorId === vendor.id && s.criteriaId === criteria.id
                                );
                                const subScore = mainScore?.subScores?.[subCriteria.id];
                                return (
                                  <TableCell key={vendor.id} className="text-center">
                                    <div className={`text-sm font-medium ${
                                      subScore && subScore >= 85 ? 'text-green-600' :
                                      subScore && subScore >= 75 ? 'text-blue-600' :
                                      subScore && subScore >= 60 ? 'text-orange-600' : 'text-red-600'
                                    }`}>
                                      {subScore || 0}
                                    </div>
                                  </TableCell>
                                );
                              })}
                            </TableRow>
                          ))}
                        </React.Fragment>
                      ))}

                      {/* Total Scores */}
                      <TableRow className="bg-primary/10 border-t-2">
                        <TableCell colSpan={2} className="font-medium text-lg">
                          TOTAL WEIGHTED SCORE
                        </TableCell>
                        {cncMachineEvaluation.vendors.map(vendor => {
                          const totalScore = calculateVendorTotalScore(vendor.id, cncMachineEvaluation);
                          const isQualified = totalScore >= cncMachineEvaluation.minPassingScore;
                          return (
                            <TableCell key={vendor.id} className="text-center">
                              <div className="space-y-2">
                                <div className={`text-2xl font-bold ${
                                  isQualified ? 'text-green-600' : 'text-red-600'
                                }`}>
                                  {totalScore}
                                </div>
                                <Badge className={
                                  isQualified ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }>
                                  {isQualified ? 'QUALIFIED' : 'NOT QUALIFIED'}
                                </Badge>
                              </div>
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>

                {/* Evaluator Comments */}
                <Card>
                  <CardHeader>
                    <CardTitle>Evaluator Comments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {cncMachineEvaluation.vendors.map(vendor => (
                        <div key={vendor.id} className="border rounded-lg p-4">
                          <h4 className="font-medium mb-3">{vendor.name}</h4>
                          <div className="space-y-2">
                            {cncMachineEvaluation.scores
                              .filter(s => s.vendorId === vendor.id)
                              .map(score => {
                                const criteria = cncMachineEvaluation.criteria.find(c => c.id === score.criteriaId);
                                return (
                                  <div key={score.criteriaId} className="text-sm">
                                    <span className="font-medium">{criteria?.name}: </span>
                                    <span className="text-muted-foreground">{score.comment}</span>
                                    <span className="text-xs text-muted-foreground ml-2">
                                      - {score.evaluatedBy} ({new Date(score.evaluationDate).toLocaleDateString('id-ID')})
                                    </span>
                                  </div>
                                );
                              })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vendor Comparison Tab */}
        <TabsContent value="comparison" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Vendor Comparison - CNC Machining Center Procurement</CardTitle>
              <CardDescription>Side-by-side comparison of all evaluated vendors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Overall Ranking */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Final Ranking</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {cncMachineEvaluation.vendors
                        .map(vendor => ({
                          ...vendor,
                          totalScore: calculateVendorTotalScore(vendor.id, cncMachineEvaluation)
                        }))
                        .sort((a, b) => b.totalScore - a.totalScore)
                        .map((vendor, index) => (
                          <div key={vendor.id} className="flex items-center gap-4 p-4 border rounded-lg">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
                              index === 0 ? 'bg-yellow-100 text-yellow-700' :
                              index === 1 ? 'bg-gray-100 text-gray-700' :
                              'bg-orange-100 text-orange-700'
                            }`}>
                              {index + 1}
                            </div>
                            
                            <div className="flex-1">
                              <div className="font-medium text-lg">{vendor.name}</div>
                              <div className="text-sm text-muted-foreground">{vendor.companyType} • Est. {vendor.establishedYear}</div>
                              <div className="text-xs text-muted-foreground">{vendor.experience}</div>
                            </div>
                            
                            <div className="text-right">
                              <div className={`text-2xl font-bold ${
                                vendor.totalScore >= cncMachineEvaluation.minPassingScore ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {vendor.totalScore}
                              </div>
                              <div className="text-sm text-muted-foreground">Total Score</div>
                              <Badge className={
                                vendor.totalScore >= cncMachineEvaluation.minPassingScore ? 
                                'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }>
                                {vendor.totalScore >= cncMachineEvaluation.minPassingScore ? 'Qualified' : 'Not Qualified'}
                              </Badge>
                            </div>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Radar Chart Comparison */}
                <div className="grid grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Performance Radar Chart</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={400}>
                        <RadarChart data={getRadarData(cncMachineEvaluation)}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="criteria" />
                          <PolarRadiusAxis angle={90} domain={[0, 100]} />
                          <Radar 
                            name={cncMachineEvaluation.vendors[0]?.name} 
                            dataKey={cncMachineEvaluation.vendors[0]?.name}
                            stroke="#8884d8" 
                            fill="#8884d8" 
                            fillOpacity={0.1}
                            strokeWidth={2}
                          />
                          <Radar 
                            name={cncMachineEvaluation.vendors[1]?.name} 
                            dataKey={cncMachineEvaluation.vendors[1]?.name}
                            stroke="#82ca9d" 
                            fill="#82ca9d" 
                            fillOpacity={0.1}
                            strokeWidth={2}
                          />
                          <Radar 
                            name={cncMachineEvaluation.vendors[2]?.name} 
                            dataKey={cncMachineEvaluation.vendors[2]?.name}
                            stroke="#ffc658" 
                            fill="#ffc658" 
                            fillOpacity={0.1}
                            strokeWidth={2}
                          />
                          <Tooltip />
                        </RadarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Score Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={400}>
                        <BarChart 
                          data={cncMachineEvaluation.vendors.map(vendor => ({
                            name: vendor.name,
                            technical: cncMachineEvaluation.scores
                              .filter(s => s.vendorId === vendor.id && 
                                      cncMachineEvaluation.criteria.find(c => c.id === s.criteriaId)?.category === 'technical')
                              .reduce((sum, s) => {
                                const criteria = cncMachineEvaluation.criteria.find(c => c.id === s.criteriaId);
                                return sum + (s.score * (criteria?.weight || 0) / 100);
                              }, 0),
                            commercial: cncMachineEvaluation.scores
                              .filter(s => s.vendorId === vendor.id && 
                                      cncMachineEvaluation.criteria.find(c => c.id === s.criteriaId)?.category === 'commercial')
                              .reduce((sum, s) => {
                                const criteria = cncMachineEvaluation.criteria.find(c => c.id === s.criteriaId);
                                return sum + (s.score * (criteria?.weight || 0) / 100);
                              }, 0)
                          }))}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="technical" stackId="a" fill="#8884d8" name="Technical Score" />
                          <Bar dataKey="commercial" stackId="a" fill="#82ca9d" name="Commercial Score" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Detailed Comparison Table */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Detailed Vendor Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Attribute</TableHead>
                          {cncMachineEvaluation.vendors.map(vendor => (
                            <TableHead key={vendor.id} className="text-center">{vendor.name}</TableHead>
                          ))}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Company Type</TableCell>
                          {cncMachineEvaluation.vendors.map(vendor => (
                            <TableCell key={vendor.id} className="text-center">{vendor.companyType}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Established Year</TableCell>
                          {cncMachineEvaluation.vendors.map(vendor => (
                            <TableCell key={vendor.id} className="text-center">{vendor.establishedYear}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Employee Count</TableCell>
                          {cncMachineEvaluation.vendors.map(vendor => (
                            <TableCell key={vendor.id} className="text-center">{vendor.employeeCount}</TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Certifications</TableCell>
                          {cncMachineEvaluation.vendors.map(vendor => (
                            <TableCell key={vendor.id} className="text-center">
                              <div className="text-xs">
                                {vendor.certifications.join(', ')}
                              </div>
                            </TableCell>
                          ))}
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Previous Projects</TableCell>
                          {cncMachineEvaluation.vendors.map(vendor => (
                            <TableCell key={vendor.id} className="text-center">
                              <div className="text-xs">
                                {vendor.previousProjects.slice(0, 2).join(', ')}
                                {vendor.previousProjects.length > 2 && '...'}
                              </div>
                            </TableCell>
                          ))}
                        </TableRow>
                        <TableRow className="bg-muted/30">
                          <TableCell className="font-medium">Final Score</TableCell>
                          {cncMachineEvaluation.vendors.map(vendor => {
                            const totalScore = calculateVendorTotalScore(vendor.id, cncMachineEvaluation);
                            return (
                              <TableCell key={vendor.id} className="text-center">
                                <div className={`text-xl font-bold ${
                                  totalScore >= cncMachineEvaluation.minPassingScore ? 'text-green-600' : 'text-red-600'
                                }`}>
                                  {totalScore}
                                </div>
                              </TableCell>
                            );
                          })}
                        </TableRow>
                        <TableRow className="bg-muted/30">
                          <TableCell className="font-medium">Recommendation</TableCell>
                          {cncMachineEvaluation.vendors.map(vendor => {
                            const totalScore = calculateVendorTotalScore(vendor.id, cncMachineEvaluation);
                            const rank = cncMachineEvaluation.vendors
                              .map(v => calculateVendorTotalScore(v.id, cncMachineEvaluation))
                              .sort((a, b) => b - a)
                              .indexOf(totalScore) + 1;
                            
                            return (
                              <TableCell key={vendor.id} className="text-center">
                                <Badge className={
                                  rank === 1 ? 'bg-green-100 text-green-800' :
                                  rank === 2 ? 'bg-blue-100 text-blue-800' :
                                  'bg-orange-100 text-orange-800'
                                }>
                                  {rank === 1 ? 'RECOMMENDED' : 
                                   rank === 2 ? 'ALTERNATIVE' : 'BACKUP'}
                                </Badge>
                              </TableCell>
                            );
                          })}
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Results & Reports Tab */}
        <TabsContent value="results" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Executive Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Executive Summary</CardTitle>
                <CardDescription>Key findings and recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-800 mb-2">Recommended Vendor</h4>
                  <div className="text-green-700">
                    <div className="font-medium">PT Precision Machinery Solutions</div>
                    <div className="text-sm">Score: 87/100 • Technical Excellence</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium">Key Findings:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• All 3 vendors meet minimum technical requirements</li>
                    <li>• PT Precision Machinery leads in technical specifications (92/100)</li>
                    <li>• CV Advanced Manufacturing offers best pricing (90/100)</li>
                    <li>• Technical criteria proved more decisive than commercial</li>
                    <li>• Strong vendor pool with qualified alternatives available</li>
                  </ul>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium">Recommendations:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Award to PT Precision Machinery Solutions</li>
                    <li>• Negotiate extended warranty terms</li>
                    <li>• Consider CV Advanced Manufacturing as backup supplier</li>
                    <li>• Implement performance monitoring during delivery</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Evaluation Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Evaluation Statistics</CardTitle>
                <CardDescription>Performance metrics and insights</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">87</div>
                    <div className="text-sm text-muted-foreground">Highest Score</div>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-green-600">80</div>
                    <div className="text-sm text-muted-foreground">Average Score</div>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">7</div>
                    <div className="text-sm text-muted-foreground">Score Range</div>
                  </div>
                  <div className="text-center p-3 border rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">100%</div>
                    <div className="text-sm text-muted-foreground">Qualified Rate</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium">Criteria Analysis:</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Technical Specifications</span>
                      <span className="font-medium">Avg: 86/100</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Quality & Reliability</span>
                      <span className="font-medium">Avg: 83/100</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Pricing</span>
                      <span className="font-medium">Avg: 84/100</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Support & Service</span>
                      <span className="font-medium">Avg: 80/100</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Report Generation */}
          <Card>
            <CardHeader>
              <CardTitle>Generate Reports</CardTitle>
              <CardDescription>Create comprehensive evaluation documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Available Reports</h4>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Executive Summary Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Detailed Scoring Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <PieChartIcon className="h-4 w-4 mr-2" />
                      Vendor Comparison Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Award className="h-4 w-4 mr-2" />
                      Final Recommendation Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Database className="h-4 w-4 mr-2" />
                      Raw Data Export (Excel)
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Report Options</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="include-comments" />
                      <Label htmlFor="include-comments">Include evaluator comments</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="include-documents" />
                      <Label htmlFor="include-documents">Include vendor documents</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="include-charts" />
                      <Label htmlFor="include-charts">Include charts and graphs</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="confidential" />
                      <Label htmlFor="confidential">Mark as confidential</Label>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <Button className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Generate Complete Report Package
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Audit Trail */}
          <Card>
            <CardHeader>
              <CardTitle>Evaluation Audit Trail</CardTitle>
              <CardDescription>Complete history of evaluation activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-green-600 mt-2"></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">Evaluation Completed</div>
                      <div className="text-sm text-muted-foreground">18 Feb 2024, 16:30</div>
                    </div>
                    <div className="text-sm text-muted-foreground">Final scores submitted by Technical Evaluation Committee</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-blue-600 mt-2"></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">Commercial Evaluation Completed</div>
                      <div className="text-sm text-muted-foreground">17 Feb 2024, 14:15</div>
                    </div>
                    <div className="text-sm text-muted-foreground">Commercial criteria evaluated by David Kim</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-orange-600 mt-2"></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">Technical Evaluation Completed</div>
                      <div className="text-sm text-muted-foreground">16 Feb 2024, 11:45</div>
                    </div>
                    <div className="text-sm text-muted-foreground">Technical criteria evaluated by Sarah Johnson & Michael Chen</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-purple-600 mt-2"></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">Vendor Proposals Received</div>
                      <div className="text-sm text-muted-foreground">05 Feb 2024, 17:00</div>
                    </div>
                    <div className="text-sm text-muted-foreground">All 3 vendors submitted technical and commercial proposals</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-gray-600 mt-2"></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">Evaluation Started</div>
                      <div className="text-sm text-muted-foreground">01 Feb 2024, 09:00</div>
                    </div>
                    <div className="text-sm text-muted-foreground">Evaluation criteria and team assigned</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}