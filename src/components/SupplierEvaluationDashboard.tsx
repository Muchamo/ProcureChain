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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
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
  DollarSign,
  TrendingUp,
  TrendingDown,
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
  Activity,
  Target,
  Award,
  Star,
  Shield,
  Percent,
  Truck,
  Factory,
  Globe,
  Phone,
  MapPin,
  FileCheck,
  Scale,
  Zap,
  Settings,
  MoreHorizontal
} from 'lucide-react';

// Types for Supplier Evaluation
interface EvaluationCriteria {
  id: string;
  category: string;
  criterion: string;
  weight: number;
  score: number;
  maxScore: number;
  comments?: string;
  evidenceProvided?: string[];
  verifiedBy?: string;
  verificationDate?: string;
}

interface SupplierEvaluation {
  id: string;
  evaluationId: string;
  supplierName: string;
  supplierId: string;
  evaluationType: 'initial' | 'periodic' | 'requalification' | 'incident_based';
  evaluationPeriod: string;
  status: 'draft' | 'in_progress' | 'completed' | 'approved' | 'rejected';
  startDate: string;
  completionDate?: string;
  dueDate: string;
  evaluatedBy: string;
  reviewedBy?: string;
  approvedBy?: string;
  
  // Scores
  overallScore: number;
  maxOverallScore: number;
  qualityScore: number;
  deliveryScore: number;
  serviceScore: number;
  technicalScore: number;
  financialScore: number;
  complianceScore: number;
  
  // Performance Metrics
  onTimeDeliveryRate: number;
  qualityRejectionRate: number;
  responseTime: number;
  customerSatisfaction: number;
  
  // Business Information
  businessType: string;
  categories: string[];
  annualRevenue: number;
  employees: string;
  establishedYear: number;
  certifications: string[];
  
  // Contact
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  
  // Detailed Criteria
  criteria: EvaluationCriteria[];
  
  // Summary
  strengths: string[];
  weaknesses: string[];
  improvementAreas: string[];
  recommendations: string[];
  
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  nextEvaluationDate: string;
  notes: string;
}

// Sample Supplier Evaluation Data
const sampleSupplierEvaluations: SupplierEvaluation[] = [
  {
    id: 'eval-001',
    evaluationId: 'EVAL-2024-001',
    supplierName: 'PT Global Manufacturing Solutions',
    supplierId: 'SUP-2024-001',
    evaluationType: 'periodic',
    evaluationPeriod: 'Q1 2024',
    status: 'completed',
    startDate: '2024-01-15',
    completionDate: '2024-02-15',
    dueDate: '2024-02-20',
    evaluatedBy: 'Quality Team - Maria Santos',
    reviewedBy: 'Jennifer Liu',
    approvedBy: 'Michael Chen',
    
    overallScore: 485,
    maxOverallScore: 500,
    qualityScore: 92,
    deliveryScore: 88,
    serviceScore: 95,
    technicalScore: 90,
    financialScore: 85,
    complianceScore: 98,
    
    onTimeDeliveryRate: 96,
    qualityRejectionRate: 2.1,
    responseTime: 4.2,
    customerSatisfaction: 94,
    
    businessType: 'Manufacturing Equipment Supplier',
    categories: ['CNC Machines', 'Industrial Equipment', 'Precision Tools'],
    annualRevenue: 150000000000,
    employees: '200-500',
    establishedYear: 2010,
    certifications: ['ISO 9001:2015', 'ISO 14001', 'OHSAS 18001'],
    
    contactPerson: 'Robert Johnson',
    email: 'robert.johnson@globalmanufacturing.co.id',
    phone: '+62 21 5556789',
    address: 'Jl. Industri Raya No. 150, Jakarta Timur',
    
    criteria: [
      {
        id: 'crit-001',
        category: 'Quality Management',
        criterion: 'Quality System Certification',
        weight: 20,
        score: 95,
        maxScore: 100,
        comments: 'ISO 9001:2015 certified with excellent audit results',
        evidenceProvided: ['ISO Certificate', 'Audit Report'],
        verifiedBy: 'Quality Manager',
        verificationDate: '2024-02-10'
      },
      {
        id: 'crit-002',
        category: 'Delivery Performance',
        criterion: 'On-Time Delivery Rate',
        weight: 15,
        score: 88,
        maxScore: 100,
        comments: '96% on-time delivery rate, above target of 95%',
        evidenceProvided: ['Delivery Reports', 'Performance Data'],
        verifiedBy: 'Logistics Manager',
        verificationDate: '2024-02-12'
      }
    ],
    
    strengths: [
      'Excellent quality management system',
      'Strong technical capabilities',
      'Responsive customer service',
      'Competitive pricing'
    ],
    weaknesses: [
      'Limited production capacity during peak periods',
      'Dependency on specific raw materials'
    ],
    improvementAreas: [
      'Expand production capacity',
      'Develop alternative suppliers for critical materials',
      'Implement predictive maintenance'
    ],
    recommendations: [
      'Continue partnership with current terms',
      'Explore capacity expansion opportunities',
      'Quarterly performance reviews'
    ],
    
    riskLevel: 'low',
    nextEvaluationDate: '2024-07-15',
    notes: 'Top-performing supplier with consistent quality and delivery. Recommended for strategic partnership.'
  },
  
  {
    id: 'eval-002',
    evaluationId: 'EVAL-2024-002',
    supplierName: 'CV Teknologi Prima Indonesia',
    supplierId: 'SUP-2024-002',
    evaluationType: 'requalification',
    evaluationPeriod: 'Q1 2024 Requalification',
    status: 'completed',
    startDate: '2024-02-01',
    completionDate: '2024-02-28',
    dueDate: '2024-03-05',
    evaluatedBy: 'IT Team - Alex Wong',
    reviewedBy: 'Carlos Rivera',
    approvedBy: 'Sarah Johnson',
    
    overallScore: 420,
    maxOverallScore: 500,
    qualityScore: 85,
    deliveryScore: 82,
    serviceScore: 88,
    technicalScore: 92,
    financialScore: 78,
    complianceScore: 95,
    
    onTimeDeliveryRate: 89,
    qualityRejectionRate: 3.8,
    responseTime: 6.1,
    customerSatisfaction: 87,
    
    businessType: 'IT Solutions Provider',
    categories: ['Software Development', 'System Integration', 'Technical Support'],
    annualRevenue: 35000000000,
    employees: '50-100',
    establishedYear: 2018,
    certifications: ['ISO 27001', 'Microsoft Gold Partner'],
    
    contactPerson: 'Ahmad Susanto',
    email: 'ahmad.susanto@teknologiprima.co.id',
    phone: '+62 22 7776543',
    address: 'Jl. Teknologi No. 88, Bandung',
    
    criteria: [
      {
        id: 'crit-003',
        category: 'Technical Capability',
        criterion: 'Technology Stack Proficiency',
        weight: 25,
        score: 92,
        maxScore: 100,
        comments: 'Strong expertise in modern technologies and frameworks',
        evidenceProvided: ['Portfolio', 'Certifications', 'Case Studies'],
        verifiedBy: 'Technical Lead',
        verificationDate: '2024-02-25'
      }
    ],
    
    strengths: [
      'Strong technical expertise',
      'Good innovation capabilities',
      'Flexible project management',
      'Competitive development costs'
    ],
    weaknesses: [
      'Limited large-scale project experience',
      'Resource availability constraints',
      'Documentation quality varies'
    ],
    improvementAreas: [
      'Standardize documentation processes',
      'Expand team capacity',
      'Improve project management tools'
    ],
    recommendations: [
      'Approve for continued partnership',
      'Provide smaller projects initially',
      'Monitor delivery performance closely'
    ],
    
    riskLevel: 'medium',
    nextEvaluationDate: '2024-08-01',
    notes: 'Good technical provider with growth potential. Suitable for medium-complexity projects.'
  },
  
  {
    id: 'eval-003',
    evaluationId: 'EVAL-2024-003',
    supplierName: 'PT Sumber Bahan Kimia',
    supplierId: 'SUP-2024-003',
    evaluationType: 'incident_based',
    evaluationPeriod: 'Incident Review - Feb 2024',
    status: 'completed',
    startDate: '2024-02-20',
    completionDate: '2024-03-05',
    dueDate: '2024-03-10',
    evaluatedBy: 'Safety Team - Dr. Elena Rodriguez',
    reviewedBy: 'Environmental Manager',
    approvedBy: 'Operations Director',
    
    overallScore: 320,
    maxOverallScore: 500,
    qualityScore: 75,
    deliveryScore: 70,
    serviceScore: 65,
    technicalScore: 80,
    financialScore: 68,
    complianceScore: 62,
    
    onTimeDeliveryRate: 78,
    qualityRejectionRate: 8.2,
    responseTime: 12.5,
    customerSatisfaction: 68,
    
    businessType: 'Chemical Supplier',
    categories: ['Industrial Chemicals', 'Laboratory Reagents', 'Specialty Chemicals'],
    annualRevenue: 85000000000,
    employees: '100-200',
    establishedYear: 2012,
    certifications: ['ISO 9001:2015', 'REACH Compliance'],
    
    contactPerson: 'Dr. Lisa Rodriguez',
    email: 'lisa.rodriguez@sbkimia.co.id',
    phone: '+62 21 8887654',
    address: 'Jl. Kimia Industri No. 25, Cikarang',
    
    criteria: [
      {
        id: 'crit-004',
        category: 'Safety & Compliance',
        criterion: 'Environmental Compliance',
        weight: 30,
        score: 62,
        maxScore: 100,
        comments: 'Recent environmental incident requires improvement plan',
        evidenceProvided: ['Incident Report', 'Corrective Action Plan'],
        verifiedBy: 'Environmental Officer',
        verificationDate: '2024-03-01'
      }
    ],
    
    strengths: [
      'Wide product range',
      'Competitive pricing',
      'Technical expertise in chemistry',
      'Local market knowledge'
    ],
    weaknesses: [
      'Environmental compliance issues',
      'Inconsistent quality control',
      'Slow incident response',
      'Limited quality documentation'
    ],
    improvementAreas: [
      'Implement robust environmental management system',
      'Upgrade quality control processes',
      'Improve incident response procedures',
      'Enhance documentation standards'
    ],
    recommendations: [
      'Place on probationary status',
      'Require monthly progress reports',
      'Conduct quarterly audits',
      'Review partnership in 6 months'
    ],
    
    riskLevel: 'high',
    nextEvaluationDate: '2024-06-20',
    notes: 'Supplier requires significant improvement in environmental and quality areas. Close monitoring required.'
  },
  
  {
    id: 'eval-004',
    evaluationId: 'EVAL-2024-004',
    supplierName: 'CV Logistik Nusantara',
    supplierId: 'SUP-2024-004',
    evaluationType: 'initial',
    evaluationPeriod: 'Initial Assessment',
    status: 'completed',
    startDate: '2024-02-10',
    completionDate: '2024-03-01',
    dueDate: '2024-03-05',
    evaluatedBy: 'Logistics Team - Michael Wong',
    reviewedBy: 'Supply Chain Manager',
    approvedBy: 'Procurement Director',
    
    overallScore: 375,
    maxOverallScore: 500,
    qualityScore: 78,
    deliveryScore: 85,
    serviceScore: 82,
    technicalScore: 72,
    financialScore: 75,
    complianceScore: 83,
    
    onTimeDeliveryRate: 92,
    qualityRejectionRate: 4.5,
    responseTime: 8.2,
    customerSatisfaction: 81,
    
    businessType: 'Logistics & Transportation Services',
    categories: ['Transportation', 'Warehousing', 'Distribution'],
    annualRevenue: 45000000000,
    employees: '100-200',
    establishedYear: 2015,
    certifications: ['ISO 9001:2015', 'HACCP'],
    
    contactPerson: 'Budi Santoso',
    email: 'budi.santoso@logistiknusantara.co.id',
    phone: '+62 31 7778888',
    address: 'Jl. Cargo Terminal No. 45, Surabaya',
    
    criteria: [
      {
        id: 'crit-005',
        category: 'Service Quality',
        criterion: 'Delivery Performance',
        weight: 20,
        score: 85,
        maxScore: 100,
        comments: 'Good track record with existing clients',
        evidenceProvided: ['Client References', 'Performance Reports'],
        verifiedBy: 'Logistics Manager',
        verificationDate: '2024-02-28'
      }
    ],
    
    strengths: [
      'Extensive distribution network',
      'Good delivery performance',
      'Competitive pricing',
      'Local market expertise'
    ],
    weaknesses: [
      'Limited technology integration',
      'Basic tracking systems',
      'No real-time visibility'
    ],
    improvementAreas: [
      'Implement advanced tracking systems',
      'Upgrade technology infrastructure',
      'Improve communication protocols'
    ],
    recommendations: [
      'Approve for trial period',
      'Start with regional deliveries',
      'Evaluate technology upgrades',
      'Review after 3 months'
    ],
    
    riskLevel: 'medium',
    nextEvaluationDate: '2024-06-10',
    notes: 'Promising new logistics partner. Good foundation but needs technology improvements.'
  },
  
  {
    id: 'eval-005',
    evaluationId: 'EVAL-2024-005',
    supplierName: 'PT Konstruksi Bangunan Teknik',
    supplierId: 'SUP-2024-005',
    evaluationType: 'periodic',
    evaluationPeriod: 'Q1 2024',
    status: 'in_progress',
    startDate: '2024-03-01',
    dueDate: '2024-03-31',
    evaluatedBy: 'Engineering Team - David Kim',
    
    overallScore: 0,
    maxOverallScore: 500,
    qualityScore: 0,
    deliveryScore: 0,
    serviceScore: 0,
    technicalScore: 0,
    financialScore: 0,
    complianceScore: 0,
    
    onTimeDeliveryRate: 87,
    qualityRejectionRate: 5.2,
    responseTime: 24.0,
    customerSatisfaction: 84,
    
    businessType: 'Construction & Engineering Services',
    categories: ['Civil Engineering', 'Mechanical Engineering', 'Electrical Systems'],
    annualRevenue: 280000000000,
    employees: '500+',
    establishedYear: 2008,
    certifications: ['ISO 9001:2015', 'OHSAS 18001', 'ISO 14001'],
    
    contactPerson: 'Ir. Sari Dewi',
    email: 'sari.dewi@konstruksiteknik.co.id',
    phone: '+62 21 9998877',
    address: 'Jl. Konstruksi No. 120, Tangerang',
    
    criteria: [],
    strengths: [],
    weaknesses: [],
    improvementAreas: [],
    recommendations: [],
    
    riskLevel: 'medium',
    nextEvaluationDate: '2024-09-01',
    notes: 'Evaluation in progress. Initial data looks promising.'
  }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export function SupplierEvaluationDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedEvaluation, setSelectedEvaluation] = useState<string>('');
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
      draft: { label: 'Draft', className: 'bg-gray-100 text-gray-800', icon: Edit },
      in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-800', icon: Clock },
      completed: { label: 'Completed', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      approved: { label: 'Approved', className: 'bg-emerald-100 text-emerald-800', icon: Award },
      rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.draft;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getEvaluationTypeBadge = (type: string) => {
    const config = {
      initial: { label: 'Initial Assessment', className: 'bg-blue-100 text-blue-800' },
      periodic: { label: 'Periodic Review', className: 'bg-green-100 text-green-800' },
      requalification: { label: 'Requalification', className: 'bg-yellow-100 text-yellow-800' },
      incident_based: { label: 'Incident Review', className: 'bg-red-100 text-red-800' }
    };
    
    const { label, className } = config[type as keyof typeof config] || config.periodic;
    return <Badge className={className}>{label}</Badge>;
  };

  const getRiskBadge = (risk: string) => {
    const config = {
      low: { label: 'Low Risk', className: 'bg-green-100 text-green-800' },
      medium: { label: 'Medium Risk', className: 'bg-yellow-100 text-yellow-800' },
      high: { label: 'High Risk', className: 'bg-orange-100 text-orange-800' },
      critical: { label: 'Critical Risk', className: 'bg-red-100 text-red-800' }
    };
    
    const { label, className } = config[risk as keyof typeof config] || config.medium;
    return <Badge className={className}>{label}</Badge>;
  };

  const openKPIDetails = (type: string) => {
    setShowKPIDetails(type);
  };

  // Calculate KPI data
  const totalEvaluations = sampleSupplierEvaluations.length;
  const completedEvaluations = sampleSupplierEvaluations.filter(e => e.status === 'completed' || e.status === 'approved').length;
  const inProgressEvaluations = sampleSupplierEvaluations.filter(e => e.status === 'in_progress' || e.status === 'draft').length;
  const avgScore = Math.round(
    sampleSupplierEvaluations.filter(e => e.overallScore > 0).reduce((sum, e) => sum + ((e.overallScore / e.maxOverallScore) * 100), 0) / 
    sampleSupplierEvaluations.filter(e => e.overallScore > 0).length
  );

  // Performance data for charts
  const performanceData = sampleSupplierEvaluations.filter(e => e.overallScore > 0).map(evaluation => ({
    supplier: evaluation.supplierName.split(' ').slice(-2).join(' '),
    quality: evaluation.qualityScore,
    delivery: evaluation.deliveryScore,
    service: evaluation.serviceScore,
    technical: evaluation.technicalScore,
    overall: Math.round((evaluation.overallScore / evaluation.maxOverallScore) * 100)
  }));

  const categoryData = [
    { category: 'Manufacturing', count: 2, avgScore: 92 },
    { category: 'IT Services', count: 1, avgScore: 84 },
    { category: 'Chemicals', count: 1, avgScore: 64 },
    { category: 'Logistics', count: 1, avgScore: 75 },
    { category: 'Construction', count: 1, avgScore: 0 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Supplier Evaluation Dashboard</h2>
          <p className="text-muted-foreground">Comprehensive supplier performance evaluation and assessment system</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Reports
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Evaluation
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('total_evaluations')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{totalEvaluations}</div>
                <div className="text-sm text-muted-foreground">Total Evaluations</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('completed_evaluations')}>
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
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('in_progress_evaluations')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">{inProgressEvaluations}</div>
                <div className="text-sm text-muted-foreground">In Progress</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('average_score')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Star className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium">{avgScore}%</div>
                <div className="text-sm text-muted-foreground">Average Score</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="all-evaluations">All Evaluations</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Evaluation Status Summary</CardTitle>
                <CardDescription>Current status of all evaluations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Completed Evaluations</span>
                    <span className="font-medium text-green-600">{completedEvaluations}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">In Progress</span>
                    <span className="font-medium text-blue-600">{inProgressEvaluations}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Score</span>
                    <span className="font-medium text-purple-600">{avgScore}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">High Performers (≥90%)</span>
                    <span className="font-medium text-emerald-600">
                      {sampleSupplierEvaluations.filter(e => (e.overallScore / e.maxOverallScore) * 100 >= 90).length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Evaluation Types</CardTitle>
                <CardDescription>Distribution by evaluation type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Periodic Reviews</span>
                    <div className="flex items-center gap-2">
                      <Progress value={40} className="h-2 w-16" />
                      <span className="text-sm font-medium">2</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Initial Assessments</span>
                    <div className="flex items-center gap-2">
                      <Progress value={20} className="h-2 w-16" />
                      <span className="text-sm font-medium">1</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Requalifications</span>
                    <div className="flex items-center gap-2">
                      <Progress value={20} className="h-2 w-16" />
                      <span className="text-sm font-medium">1</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Incident Reviews</span>
                    <div className="flex items-center gap-2">
                      <Progress value={20} className="h-2 w-16" />
                      <span className="text-sm font-medium">1</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Risk Distribution</CardTitle>
                <CardDescription>Supplier risk levels</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Low Risk</span>
                    <div className="flex items-center gap-2">
                      <Progress value={40} className="h-2 w-16" />
                      <span className="text-sm font-medium text-green-600">2</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Medium Risk</span>
                    <div className="flex items-center gap-2">
                      <Progress value={60} className="h-2 w-16" />
                      <span className="text-sm font-medium text-yellow-600">3</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">High Risk</span>
                    <div className="flex items-center gap-2">
                      <Progress value={20} className="h-2 w-16" />
                      <span className="text-sm font-medium text-red-600">1</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Critical Risk</span>
                    <div className="flex items-center gap-2">
                      <Progress value={0} className="h-2 w-16" />
                      <span className="text-sm font-medium">0</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Evaluations */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Evaluations</CardTitle>
              <CardDescription>Latest supplier evaluation activities</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Evaluation Type</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleSupplierEvaluations.slice(0, 5).map((evaluation) => (
                    <TableRow key={evaluation.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{evaluation.supplierName}</div>
                          <div className="text-sm text-muted-foreground">{evaluation.evaluationId}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getEvaluationTypeBadge(evaluation.evaluationType)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {evaluation.overallScore > 0 ? (
                            <>
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                <span className="font-medium">
                                  {Math.round((evaluation.overallScore / evaluation.maxOverallScore) * 100)}%
                                </span>
                              </div>
                            </>
                          ) : (
                            <span className="text-muted-foreground">In Progress</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{getRiskBadge(evaluation.riskLevel)}</TableCell>
                      <TableCell>{getStatusBadge(evaluation.status)}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm" onClick={() => setSelectedEvaluation(evaluation.id)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="all-evaluations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>All Supplier Evaluations</CardTitle>
              <CardDescription>Comprehensive list of all supplier evaluations and assessments</CardDescription>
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
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Evaluation
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Supplier Details</TableHead>
                      <TableHead>Evaluation Information</TableHead>
                      <TableHead>Performance Scores</TableHead>
                      <TableHead>Business Information</TableHead>
                      <TableHead>Status & Risk</TableHead>
                      <TableHead>Timeline</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sampleSupplierEvaluations.map((evaluation) => (
                      <TableRow key={evaluation.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{evaluation.supplierName}</div>
                            <div className="text-sm text-muted-foreground">{evaluation.supplierId}</div>
                            <div className="text-xs text-blue-600">{evaluation.contactPerson}</div>
                            <div className="text-xs text-muted-foreground">{evaluation.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{evaluation.evaluationId}</div>
                            <div className="text-sm text-muted-foreground">{evaluation.evaluationPeriod}</div>
                            {getEvaluationTypeBadge(evaluation.evaluationType)}
                            <div className="text-xs text-muted-foreground mt-1">
                              By: {evaluation.evaluatedBy}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {evaluation.overallScore > 0 ? (
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                <span className="font-medium text-lg">
                                  {Math.round((evaluation.overallScore / evaluation.maxOverallScore) * 100)}%
                                </span>
                              </div>
                              <div className="grid grid-cols-2 gap-1 text-xs">
                                <div>Quality: {evaluation.qualityScore}%</div>
                                <div>Delivery: {evaluation.deliveryScore}%</div>
                                <div>Service: {evaluation.serviceScore}%</div>
                                <div>Technical: {evaluation.technicalScore}%</div>
                              </div>
                            </div>
                          ) : (
                            <div className="text-muted-foreground">
                              <Clock className="h-4 w-4 mb-1" />
                              <div className="text-xs">Evaluation in progress</div>
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium text-sm">{evaluation.businessType}</div>
                            <div className="text-xs text-muted-foreground">Est. {evaluation.establishedYear}</div>
                            <div className="text-xs text-muted-foreground">{evaluation.employees} employees</div>
                            <div className="text-xs text-green-600">
                              {formatCurrency(evaluation.annualRevenue)}
                            </div>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {evaluation.categories.slice(0, 2).map((cat, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {cat}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {getStatusBadge(evaluation.status)}
                            {getRiskBadge(evaluation.riskLevel)}
                            {evaluation.onTimeDeliveryRate > 0 && (
                              <div className="text-xs text-blue-600">
                                OTD: {evaluation.onTimeDeliveryRate}%
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>Started: {new Date(evaluation.startDate).toLocaleDateString('id-ID')}</div>
                            <div className="text-muted-foreground">
                              Due: {new Date(evaluation.dueDate).toLocaleDateString('id-ID')}
                            </div>
                            {evaluation.completionDate && (
                              <div className="text-green-600">
                                Completed: {new Date(evaluation.completionDate).toLocaleDateString('id-ID')}
                              </div>
                            )}
                            <div className="text-xs text-muted-foreground">
                              Next: {new Date(evaluation.nextEvaluationDate).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm" onClick={() => setSelectedEvaluation(evaluation.id)}>
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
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
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Supplier Performance Analysis</CardTitle>
              <CardDescription>Detailed performance metrics and comparative analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Performance Summary Cards */}
                <div className="grid grid-cols-5 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Shield className="h-6 w-6 text-green-600" />
                        <div>
                          <div className="font-medium">88.2%</div>
                          <div className="text-xs text-muted-foreground">Avg Quality Score</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Truck className="h-6 w-6 text-blue-600" />
                        <div>
                          <div className="font-medium">85.0%</div>
                          <div className="text-xs text-muted-foreground">Avg Delivery Score</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Users className="h-6 w-6 text-purple-600" />
                        <div>
                          <div className="font-medium">86.0%</div>
                          <div className="text-xs text-muted-foreground">Avg Service Score</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Zap className="h-6 w-6 text-orange-600" />
                        <div>
                          <div className="font-medium">83.5%</div>
                          <div className="text-xs text-muted-foreground">Avg Technical Score</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Star className="h-6 w-6 text-yellow-600" />
                        <div>
                          <div className="font-medium">85.2%</div>
                          <div className="text-xs text-muted-foreground">Overall Average</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Performance Comparison Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Supplier Performance Comparison</CardTitle>
                    <CardDescription>Multi-dimensional performance analysis</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <BarChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="supplier" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="quality" fill="#22C55E" name="Quality" />
                        <Bar dataKey="delivery" fill="#3B82F6" name="Delivery" />
                        <Bar dataKey="service" fill="#8B5CF6" name="Service" />
                        <Bar dataKey="technical" fill="#F59E0B" name="Technical" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Individual Performance Details */}
                <Card>
                  <CardHeader>
                    <CardTitle>Individual Supplier Performance</CardTitle>
                    <CardDescription>Detailed performance breakdown by supplier</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Supplier</TableHead>
                          <TableHead>Overall Score</TableHead>
                          <TableHead>Quality Performance</TableHead>
                          <TableHead>Delivery Performance</TableHead>
                          <TableHead>Service Quality</TableHead>
                          <TableHead>Technical Capability</TableHead>
                          <TableHead>Performance Trend</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sampleSupplierEvaluations.filter(e => e.overallScore > 0).map((evaluation) => (
                          <TableRow key={evaluation.id}>
                            <TableCell>
                              <div>
                                <div className="font-medium">{evaluation.supplierName}</div>
                                <div className="text-sm text-muted-foreground">{evaluation.businessType}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <div className="text-lg font-medium">
                                  {Math.round((evaluation.overallScore / evaluation.maxOverallScore) * 100)}%
                                </div>
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <Progress value={evaluation.qualityScore} className="h-2 w-16" />
                                  <span className="text-sm font-medium">{evaluation.qualityScore}%</span>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Rejection Rate: {evaluation.qualityRejectionRate}%
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <Progress value={evaluation.deliveryScore} className="h-2 w-16" />
                                  <span className="text-sm font-medium">{evaluation.deliveryScore}%</span>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  On-Time: {evaluation.onTimeDeliveryRate}%
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <Progress value={evaluation.serviceScore} className="h-2 w-16" />
                                  <span className="text-sm font-medium">{evaluation.serviceScore}%</span>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Response: {evaluation.responseTime}h
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <Progress value={evaluation.technicalScore} className="h-2 w-16" />
                                  <span className="text-sm font-medium">{evaluation.technicalScore}%</span>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {evaluation.certifications.length} certifications
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center">
                                {Math.round((evaluation.overallScore / evaluation.maxOverallScore) * 100) >= 90 ? 
                                  <TrendingUp className="h-4 w-4 text-green-600" /> :
                                  Math.round((evaluation.overallScore / evaluation.maxOverallScore) * 100) >= 80 ?
                                  <div className="h-4 w-4 text-blue-600">→</div> :
                                  <TrendingDown className="h-4 w-4 text-red-600" />
                                }
                                <span className="ml-1 text-sm">
                                  {Math.round((evaluation.overallScore / evaluation.maxOverallScore) * 100) >= 90 ? 'Excellent' :
                                   Math.round((evaluation.overallScore / evaluation.maxOverallScore) * 100) >= 80 ? 'Good' :
                                   Math.round((evaluation.overallScore / evaluation.maxOverallScore) * 100) >= 70 ? 'Average' : 'Below Average'}
                                </span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Evaluation Analytics & Insights</CardTitle>
              <CardDescription>Data-driven insights and analytics for supplier evaluation performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Analytics Summary Cards */}
                <div className="grid grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-6 w-6 text-blue-600" />
                        <div>
                          <div className="font-medium">85.2%</div>
                          <div className="text-xs text-muted-foreground">Avg Evaluation Score</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                        <div>
                          <div className="font-medium">15</div>
                          <div className="text-xs text-muted-foreground">Days Avg Completion</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Award className="h-6 w-6 text-purple-600" />
                        <div>
                          <div className="font-medium">80%</div>
                          <div className="text-xs text-muted-foreground">Approval Rate</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-6 w-6 text-orange-600" />
                        <div>
                          <div className="font-medium">20%</div>
                          <div className="text-xs text-muted-foreground">Require Improvement</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Performance by Category</CardTitle>
                      <CardDescription>Average scores across different supplier categories</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={categoryData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="category" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="avgScore" fill="#8884d8" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Risk Distribution</CardTitle>
                      <CardDescription>Supplier risk level distribution</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Low Risk', value: 2, color: '#22C55E' },
                              { name: 'Medium Risk', value: 3, color: '#F59E0B' },
                              { name: 'High Risk', value: 1, color: '#EF4444' },
                              { name: 'Critical Risk', value: 0, color: '#DC2626' }
                            ]}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({name, value}) => `${name}: ${value}`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {[
                              { name: 'Low Risk', value: 2, color: '#22C55E' },
                              { name: 'Medium Risk', value: 3, color: '#F59E0B' },
                              { name: 'High Risk', value: 1, color: '#EF4444' },
                              { name: 'Critical Risk', value: 0, color: '#DC2626' }
                            ].map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Evaluation Trends */}
                <Card>
                  <CardHeader>
                    <CardTitle>Evaluation Trends & Insights</CardTitle>
                    <CardDescription>Key insights and trends from supplier evaluations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-medium">Top Performing Suppliers</h4>
                        <div className="space-y-3">
                          {sampleSupplierEvaluations
                            .filter(e => e.overallScore > 0)
                            .sort((a, b) => (b.overallScore / b.maxOverallScore) - (a.overallScore / a.maxOverallScore))
                            .slice(0, 3)
                            .map((evaluation, index) => (
                              <div key={evaluation.id} className="flex items-center gap-3 p-3 border rounded-lg">
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-100">
                                  <span className="text-sm font-medium text-yellow-800">{index + 1}</span>
                                </div>
                                <div className="flex-1">
                                  <div className="font-medium">{evaluation.supplierName}</div>
                                  <div className="text-sm text-muted-foreground">{evaluation.businessType}</div>
                                </div>
                                <div className="text-right">
                                  <div className="font-medium text-green-600">
                                    {Math.round((evaluation.overallScore / evaluation.maxOverallScore) * 100)}%
                                  </div>
                                  <div className="text-xs text-muted-foreground">{evaluation.evaluationType}</div>
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-medium">Areas for Improvement</h4>
                        <div className="space-y-3">
                          <div className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium">Environmental Compliance</span>
                              <Badge className="bg-red-100 text-red-800">High Priority</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              20% of suppliers need improvement in environmental compliance standards
                            </p>
                          </div>
                          
                          <div className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium">Documentation Quality</span>
                              <Badge className="bg-yellow-100 text-yellow-800">Medium Priority</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Documentation standards need improvement across multiple suppliers
                            </p>
                          </div>
                          
                          <div className="p-3 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium">Response Time</span>
                              <Badge className="bg-yellow-100 text-yellow-800">Medium Priority</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Average response time exceeds target in service categories
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Evaluation Completion Metrics */}
                <Card>
                  <CardHeader>
                    <CardTitle>Evaluation Process Metrics</CardTitle>
                    <CardDescription>Key performance indicators for the evaluation process</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-4 gap-4">
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-medium text-blue-600">15 days</div>
                        <div className="text-sm text-muted-foreground">Average Completion Time</div>
                      </div>
                      
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-medium text-green-600">95%</div>
                        <div className="text-sm text-muted-foreground">On-Time Completion Rate</div>
                      </div>
                      
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-medium text-purple-600">4.2</div>
                        <div className="text-sm text-muted-foreground">Avg Evaluator Rating</div>
                      </div>
                      
                      <div className="text-center p-4 border rounded-lg">
                        <div className="text-2xl font-medium text-orange-600">85%</div>
                        <div className="text-sm text-muted-foreground">Supplier Satisfaction</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}