import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Input } from './ui/input';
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
  Eye, CheckCircle, Clock, Download, Plus, X, TrendingDown, Target, Activity, BarChart3, DollarSign,
  Search, Filter, Edit, FileText, Users, Calendar, ArrowRight, Lightbulb, TrendingUp, AlertTriangle,
  Award, Zap, RefreshCw, PlayCircle, PauseCircle, Settings, FileCheck, Upload, Send, Copy,
  RotateCcw, CheckSquare, ArrowUpCircle, ArrowDownCircle, Percent
} from 'lucide-react';

interface CostDownProject {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'active' | 'completed' | 'on_hold' | 'cancelled';
  targetSavings: number;
  actualSavings: number;
  progress: number;
  startDate: string;
  completionDate?: string;
  owner: string;
  team: string[];
  priority: 'low' | 'medium' | 'high' | 'critical';
  methodology: 'PDCA' | 'Kaizen' | 'Lean' | 'Six Sigma';
  pdcaPhase: 'plan' | 'do' | 'check' | 'act';
  department: string;
  supplier?: string;
  currentCost: number;
  targetCost: number;
  implementationDate?: string;
  nextReviewDate: string;
  riskLevel: 'low' | 'medium' | 'high';
  benefitRealization: number;
  lessons: string[];
  nextActions: string[];
  kpi: {
    costPerUnit: number;
    qualityScore: number;
    deliveryPerformance: number;
    sustainabilityImpact: string;
  };
}

const sampleProjects: CostDownProject[] = [
  {
    id: 'cd-001',
    title: 'Supplier Consolidation Program',
    description: 'Reduce supplier base from 45 to 25 vendors through strategic consolidation and partnership development',
    category: 'Vendor Management',
    status: 'active',
    targetSavings: 2500000000,
    actualSavings: 1200000000,
    progress: 65,
    startDate: '2024-01-15',
    owner: 'Jennifer Liu',
    team: ['Michael Chen', 'Carlos Rivera', 'Sarah Martinez'],
    priority: 'high',
    methodology: 'PDCA',
    pdcaPhase: 'do',
    department: 'Procurement',
    supplier: 'Multiple Vendors',
    currentCost: 15000000000,
    targetCost: 12500000000,
    implementationDate: '2024-06-30',
    nextReviewDate: '2024-04-15',
    riskLevel: 'medium',
    benefitRealization: 48,
    lessons: ['Vendor relationship management critical', 'Quality standards must be maintained', 'Gradual transition reduces supply risks'],
    nextActions: ['Complete vendor assessment', 'Finalize consolidation agreements', 'Implement transition plan'],
    kpi: {
      costPerUnit: 850000,
      qualityScore: 94,
      deliveryPerformance: 96,
      sustainabilityImpact: 'Medium - Reduced transportation emissions'
    }
  },
  {
    id: 'cd-002',
    title: 'Packaging Optimization Initiative',
    description: 'Redesign packaging materials and processes to reduce material costs while maintaining product protection',
    category: 'Process Improvement',
    status: 'completed',
    targetSavings: 850000000,
    actualSavings: 920000000,
    progress: 100,
    startDate: '2023-11-01',
    completionDate: '2024-02-15',
    owner: 'Carlos Rivera',
    team: ['Design Team', 'Operations', 'Quality Assurance'],
    priority: 'medium',
    methodology: 'Lean',
    pdcaPhase: 'act',
    department: 'Operations',
    supplier: 'PT Packaging Solutions',
    currentCost: 3200000000,
    targetCost: 2350000000,
    implementationDate: '2024-01-15',
    nextReviewDate: '2024-05-15',
    riskLevel: 'low',
    benefitRealization: 108,
    lessons: ['Design thinking approach effective', 'Early supplier involvement crucial', 'Customer testing validates changes'],
    nextActions: ['Monitor long-term performance', 'Expand to other product lines', 'Share best practices'],
    kpi: {
      costPerUnit: 125000,
      qualityScore: 97,
      deliveryPerformance: 98,
      sustainabilityImpact: 'High - 35% material reduction, recyclable materials'
    }
  },
  {
    id: 'cd-003',
    title: 'Raw Material Specification Review',
    description: 'Review and optimize raw material specifications to achieve cost savings without compromising quality',
    category: 'Material Cost',
    status: 'active',
    targetSavings: 1800000000,
    actualSavings: 450000000,
    progress: 35,
    startDate: '2024-02-01',
    owner: 'Michael Chen',
    team: ['R&D Team', 'Quality Control', 'Supplier Management'],
    priority: 'high',
    methodology: 'PDCA',
    pdcaPhase: 'check',
    department: 'R&D',
    supplier: 'CV Advanced Materials',
    currentCost: 8500000000,
    targetCost: 6700000000,
    implementationDate: '2024-08-30',
    nextReviewDate: '2024-05-01',
    riskLevel: 'high',
    benefitRealization: 25,
    lessons: ['Technical validation essential', 'Multiple supplier options needed', 'Gradual implementation reduces risks'],
    nextActions: ['Complete material testing', 'Validate alternative suppliers', 'Prepare implementation plan'],
    kpi: {
      costPerUnit: 425000,
      qualityScore: 89,
      deliveryPerformance: 92,
      sustainabilityImpact: 'Medium - Alternative materials with lower environmental impact'
    }
  },
  {
    id: 'cd-004',
    title: 'Energy Efficiency Program',
    description: 'Implement energy-saving technologies and processes to reduce operational energy costs',
    category: 'Operational Cost',
    status: 'completed',
    targetSavings: 1200000000,
    actualSavings: 1350000000,
    progress: 100,
    startDate: '2023-12-01',
    completionDate: '2024-02-20',
    owner: 'Sarah Martinez',
    team: ['Facilities Management', 'Engineering', 'Maintenance'],
    priority: 'medium',
    methodology: 'Kaizen',
    pdcaPhase: 'act',
    department: 'Facilities',
    supplier: 'PT Energy Solutions',
    currentCost: 4800000000,
    targetCost: 3600000000,
    implementationDate: '2024-01-30',
    nextReviewDate: '2024-06-01',
    riskLevel: 'low',
    benefitRealization: 112,
    lessons: ['Employee engagement drives success', 'Continuous monitoring essential', 'Technology investment pays off'],
    nextActions: ['Monitor ongoing performance', 'Expand to other facilities', 'Training program enhancement'],
    kpi: {
      costPerUnit: 275000,
      qualityScore: 95,
      deliveryPerformance: 100,
      sustainabilityImpact: 'High - 28% energy reduction, renewable energy integration'
    }
  },
  {
    id: 'cd-005',
    title: 'IT Infrastructure Optimization',
    description: 'Optimize IT infrastructure through cloud migration and vendor consolidation',
    category: 'Technology',
    status: 'active',
    targetSavings: 750000000,
    actualSavings: 180000000,
    progress: 25,
    startDate: '2024-01-20',
    owner: 'Ahmed Hassan',
    team: ['IT Operations', 'Security Team', 'Vendor Management'],
    priority: 'low',
    methodology: 'Six Sigma',
    pdcaPhase: 'plan',
    department: 'IT',
    supplier: 'PT Cloud Solutions',
    currentCost: 2400000000,
    targetCost: 1650000000,
    implementationDate: '2024-09-30',
    nextReviewDate: '2024-04-20',
    riskLevel: 'medium',
    benefitRealization: 24,
    lessons: ['Security requirements complex', 'Migration planning critical', 'User training necessary'],
    nextActions: ['Complete security assessment', 'Finalize migration plan', 'Begin pilot implementation'],
    kpi: {
      costPerUnit: 195000,
      qualityScore: 91,
      deliveryPerformance: 94,
      sustainabilityImpact: 'Medium - Reduced physical infrastructure, cloud efficiency'
    }
  },
  {
    id: 'cd-006',
    title: 'Transportation Cost Optimization',
    description: 'Optimize logistics and transportation costs through route planning and carrier consolidation',
    category: 'Logistics',
    status: 'active',
    targetSavings: 950000000,
    actualSavings: 285000000,
    progress: 40,
    startDate: '2024-02-15',
    owner: 'David Kim',
    team: ['Logistics Team', 'Operations Planning', 'Vendor Relations'],
    priority: 'high',
    methodology: 'PDCA',
    pdcaPhase: 'do',
    department: 'Supply Chain',
    supplier: 'CV Logistik Express',
    currentCost: 3800000000,
    targetCost: 2850000000,
    implementationDate: '2024-07-15',
    nextReviewDate: '2024-05-15',
    riskLevel: 'medium',
    benefitRealization: 30,
    lessons: ['Route optimization significant impact', 'Carrier relationships important', 'Technology enables efficiency'],
    nextActions: ['Implement route optimization software', 'Negotiate carrier contracts', 'Monitor delivery performance'],
    kpi: {
      costPerUnit: 315000,
      qualityScore: 93,
      deliveryPerformance: 89,
      sustainabilityImpact: 'High - Route optimization reduces fuel consumption and emissions'
    }
  },
  {
    id: 'cd-007',
    title: 'Office Supplies Standardization',
    description: 'Standardize office supplies across all departments and negotiate volume discounts',
    category: 'Office Operations',
    status: 'completed',
    targetSavings: 320000000,
    actualSavings: 385000000,
    progress: 100,
    startDate: '2023-10-01',
    completionDate: '2024-01-30',
    owner: 'Lisa Martinez',
    team: ['Admin Team', 'Procurement', 'Department Heads'],
    priority: 'low',
    methodology: 'Lean',
    pdcaPhase: 'act',
    department: 'Administration',
    supplier: 'UD Office Supplies Central',
    currentCost: 1280000000,
    targetCost: 960000000,
    implementationDate: '2023-12-15',
    nextReviewDate: '2024-07-01',
    riskLevel: 'low',
    benefitRealization: 120,
    lessons: ['Standardization reduces complexity', 'Volume purchasing power', 'User buy-in essential'],
    nextActions: ['Monitor usage patterns', 'Expand standardization scope', 'Review supplier performance'],
    kpi: {
      costPerUnit: 85000,
      qualityScore: 96,
      deliveryPerformance: 97,
      sustainabilityImpact: 'Medium - Reduced packaging waste, eco-friendly products'
    }
  },
  {
    id: 'cd-008',
    title: 'Maintenance Contract Renegotiation',
    description: 'Renegotiate maintenance contracts with performance-based service level agreements',
    category: 'Service Contracts',
    status: 'active',
    targetSavings: 680000000,
    actualSavings: 195000000,
    progress: 30,
    startDate: '2024-03-01',
    owner: 'Robert Wilson',
    team: ['Maintenance Team', 'Legal', 'Procurement'],
    priority: 'medium',
    methodology: 'PDCA',
    pdcaPhase: 'plan',
    department: 'Maintenance',
    supplier: 'PT Technical Services Pro',
    currentCost: 2720000000,
    targetCost: 2040000000,
    implementationDate: '2024-08-15',
    nextReviewDate: '2024-06-01',
    riskLevel: 'medium',
    benefitRealization: 29,
    lessons: ['Performance metrics important', 'Contract terms need clarity', 'Supplier capability assessment critical'],
    nextActions: ['Finalize contract terms', 'Establish KPI framework', 'Begin contract transition'],
    kpi: {
      costPerUnit: 225000,
      qualityScore: 88,
      deliveryPerformance: 91,
      sustainabilityImpact: 'Low - Service efficiency improvements'
    }
  }
];

// Analytics Data
const savingsByCategory = [
  { category: 'Vendor Management', amount: 1200000000, target: 2500000000, projects: 1 },
  { category: 'Process Improvement', amount: 920000000, target: 850000000, projects: 1 },
  { category: 'Material Cost', amount: 450000000, target: 1800000000, projects: 1 },
  { category: 'Operational Cost', amount: 1350000000, target: 1200000000, projects: 1 },
  { category: 'Technology', amount: 180000000, target: 750000000, projects: 1 },
  { category: 'Logistics', amount: 285000000, target: 950000000, projects: 1 },
  { category: 'Office Operations', amount: 385000000, target: 320000000, projects: 1 },
  { category: 'Service Contracts', amount: 195000000, target: 680000000, projects: 1 }
];

const monthlyTrend = [
  { month: 'Oct 2023', actual: 320000000, target: 300000000 },
  { month: 'Nov 2023', actual: 580000000, target: 500000000 },
  { month: 'Dec 2023', actual: 920000000, target: 800000000 },
  { month: 'Jan 2024', actual: 1250000000, target: 1200000000 },
  { month: 'Feb 2024', actual: 1850000000, target: 1600000000 },
  { month: 'Mar 2024', actual: 2200000000, target: 2000000000 }
];

const pdcaDistribution = [
  { phase: 'Plan', count: 3, percentage: 37.5 },
  { phase: 'Do', count: 2, percentage: 25 },
  { phase: 'Check', count: 1, percentage: 12.5 },
  { phase: 'Act', count: 2, percentage: 25 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFBB28', '#FF8042'];

export function ProcurementCostDownDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showKPIDetails, setShowKPIDetails] = useState<string>('');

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
      active: { label: 'Active', className: 'bg-blue-100 text-blue-800', icon: Activity },
      completed: { label: 'Completed', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      on_hold: { label: 'On Hold', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-800', icon: X }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.active;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  // Calculate KPI data
  const totalCostSaving = sampleProjects.reduce((sum, p) => sum + p.actualSavings, 0);
  const totalProjects = sampleProjects.length;
  const activeProjects = sampleProjects.filter(p => p.status === 'active');
  const completedProjects = sampleProjects.filter(p => p.status === 'completed');
  const targetAchievement = Math.round(
    (sampleProjects.reduce((sum, p) => sum + p.actualSavings, 0) / 
     sampleProjects.reduce((sum, p) => sum + p.targetSavings, 0)) * 100
  );

  const getDataByKPI = (type: string) => {
    switch (type) {
      case 'total_savings': return sampleProjects;
      case 'total_projects': return sampleProjects;
      case 'active_projects': return activeProjects;
      case 'completed': return completedProjects;
      case 'target_achievement': return sampleProjects;
      default: return [];
    }
  };

  const renderKPIDetailsModal = () => {
    if (!showKPIDetails) return null;
    const data = getDataByKPI(showKPIDetails);
    const titles = {
      total_savings: 'Total Cost Savings',
      total_projects: 'All Cost Down Projects',
      active_projects: 'Active Projects (In Progress)',
      completed: 'Completed Projects',
      target_achievement: 'Target Achievement Analysis'
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-7xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{titles[showKPIDetails as keyof typeof titles]}</CardTitle>
                <CardDescription>
                  {data.length} project{data.length !== 1 ? 's' : ''} found
                  {showKPIDetails === 'total_savings' && ` • Total Savings: ${formatCurrency(totalCostSaving)}`}
                  {showKPIDetails === 'target_achievement' && ` • Achievement: ${targetAchievement}%`}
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
                  <TableHead>Project</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Target Savings</TableHead>
                  <TableHead>Actual Savings</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{project.title}</div>
                        <div className="text-sm text-muted-foreground">Started: {new Date(project.startDate).toLocaleDateString('id-ID')}</div>
                      </div>
                    </TableCell>
                    <TableCell>{project.category}</TableCell>
                    <TableCell className="font-medium">{formatCurrency(project.targetSavings)}</TableCell>
                    <TableCell className="font-medium text-green-600">{formatCurrency(project.actualSavings)}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Progress value={project.progress} className="h-2 w-20" />
                        <span className="text-xs text-muted-foreground">{project.progress}%</span>
                      </div>
                    </TableCell>
                    <TableCell>{project.owner}</TableCell>
                    <TableCell>{getStatusBadge(project.status)}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        <Eye className="h-3 w-3" />
                      </Button>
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
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Procurement Cost Down Program</h2>
          <p className="text-muted-foreground">PDCA-based cost reduction initiatives with systematic improvement processes</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export Report</Button>
          <Button><Plus className="h-4 w-4 mr-2" />New Project</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowKPIDetails('total_savings')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingDown className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{formatCurrency(totalCostSaving).replace('Rp', '').trim().slice(0, -3)}M</div>
                <div className="text-sm text-muted-foreground">Total Cost Savings</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowKPIDetails('total_projects')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{totalProjects}</div>
                <div className="text-sm text-muted-foreground">Total Projects</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowKPIDetails('active_projects')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">{activeProjects.length}</div>
                <div className="text-sm text-muted-foreground">Active Projects</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowKPIDetails('completed')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{completedProjects.length}</div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowKPIDetails('target_achievement')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium">{targetAchievement}%</div>
                <div className="text-sm text-muted-foreground">Target Achievement</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="projects">All Projects</TabsTrigger>
          <TabsTrigger value="methodology">PDCA Methodology</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Cost Down Project Summary</CardTitle>
              <CardDescription>Overview of all cost reduction initiatives and their performance</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Target vs Actual</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sampleProjects.map((project) => (
                    <TableRow key={project.id}>
                      <TableCell className="font-medium">{project.title}</TableCell>
                      <TableCell>{project.category}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>Target: {formatCurrency(project.targetSavings)}</div>
                          <div className="text-green-600">Actual: {formatCurrency(project.actualSavings)}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <Progress value={project.progress} className="h-2 w-20" />
                          <span className="text-xs text-muted-foreground">{project.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(project.status)}</TableCell>
                      <TableCell>{project.owner}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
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

        <TabsContent value="projects" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>All Cost Down Projects</CardTitle>
              <CardDescription>Comprehensive project management with PDCA methodology and Kanban tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search projects..."
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Project
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Project Details</TableHead>
                      <TableHead>PDCA Phase</TableHead>
                      <TableHead>Financial Impact</TableHead>
                      <TableHead>Progress & Timeline</TableHead>
                      <TableHead>Team & Owner</TableHead>
                      <TableHead>Risk & Priority</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sampleProjects.map((project) => (
                      <TableRow key={project.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{project.title}</div>
                            <div className="text-sm text-muted-foreground">{project.description}</div>
                            <div className="text-xs text-blue-600">{project.category} • {project.department}</div>
                            {project.supplier && (
                              <div className="text-xs text-muted-foreground">Supplier: {project.supplier}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <Badge className={
                              project.pdcaPhase === 'plan' ? 'bg-blue-100 text-blue-800' :
                              project.pdcaPhase === 'do' ? 'bg-orange-100 text-orange-800' :
                              project.pdcaPhase === 'check' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }>
                              {project.pdcaPhase.toUpperCase()}
                            </Badge>
                            <div className="text-xs text-muted-foreground">
                              {project.methodology}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium text-green-600">
                              {formatCurrency(project.actualSavings)}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              Target: {formatCurrency(project.targetSavings)}
                            </div>
                            <div className="text-xs text-purple-600">
                              ROI: {project.benefitRealization}%
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Progress value={project.progress} className="h-2 w-16" />
                              <span className="text-sm font-medium">{project.progress}%</span>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Started: {new Date(project.startDate).toLocaleDateString('id-ID')}
                            </div>
                            <div className="text-xs text-blue-600">
                              Next Review: {new Date(project.nextReviewDate).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium text-sm">{project.owner}</div>
                            <div className="text-xs text-muted-foreground">
                              Team: {project.team.length} members
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {project.team.slice(0, 2).join(', ')}
                              {project.team.length > 2 && ` +${project.team.length - 2} more`}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <Badge className={
                              project.priority === 'critical' ? 'bg-red-100 text-red-800' :
                              project.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                              project.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }>
                              {project.priority.toUpperCase()}
                            </Badge>
                            <Badge className={
                              project.riskLevel === 'high' ? 'bg-red-100 text-red-800' :
                              project.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }>
                              {project.riskLevel.toUpperCase()} RISK
                            </Badge>
                            {getStatusBadge(project.status)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm">
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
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
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="methodology" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>PDCA Methodology Framework</CardTitle>
              <CardDescription>Plan-Do-Check-Act continuous improvement cycle for systematic cost reduction</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* PDCA Overview */}
                <div className="grid grid-cols-4 gap-4">
                  <Card className="border-2 border-blue-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-blue-600" />
                        PLAN
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">Identify opportunities, set objectives, develop action plans</p>
                      <div className="text-xs">
                        <div>• Problem identification</div>
                        <div>• Root cause analysis</div>
                        <div>• Target setting</div>
                        <div>• Implementation plan</div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">
                        {pdcaDistribution.find(p => p.phase === 'Plan')?.count} Projects
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-orange-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <PlayCircle className="h-5 w-5 text-orange-600" />
                        DO
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">Execute the plan, implement solutions, collect data</p>
                      <div className="text-xs">
                        <div>• Solution implementation</div>
                        <div>• Process execution</div>
                        <div>• Data collection</div>
                        <div>• Progress monitoring</div>
                      </div>
                      <Badge className="bg-orange-100 text-orange-800">
                        {pdcaDistribution.find(p => p.phase === 'Do')?.count} Projects
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-yellow-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <CheckSquare className="h-5 w-5 text-yellow-600" />
                        CHECK
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">Evaluate results, measure performance, analyze outcomes</p>
                      <div className="text-xs">
                        <div>• Results evaluation</div>
                        <div>• Performance analysis</div>
                        <div>• Gap identification</div>
                        <div>• Lessons learned</div>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">
                        {pdcaDistribution.find(p => p.phase === 'Check')?.count} Projects
                      </Badge>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-green-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <RotateCcw className="h-5 w-5 text-green-600" />
                        ACT
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-sm text-muted-foreground">Standardize improvements, deploy best practices, continuous improvement</p>
                      <div className="text-xs">
                        <div>• Process standardization</div>
                        <div>• Best practice deployment</div>
                        <div>• Knowledge sharing</div>
                        <div>• Continuous improvement</div>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        {pdcaDistribution.find(p => p.phase === 'Act')?.count} Projects
                      </Badge>
                    </CardContent>
                  </Card>
                </div>

                {/* PDCA Distribution Chart */}
                <Card>
                  <CardHeader>
                    <CardTitle>PDCA Phase Distribution</CardTitle>
                    <CardDescription>Current project distribution across PDCA phases</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={pdcaDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({phase, percentage}) => `${phase}: ${percentage}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="count"
                        >
                          {pdcaDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Active PDCA Projects */}
                <Card>
                  <CardHeader>
                    <CardTitle>Active PDCA Projects by Phase</CardTitle>
                    <CardDescription>Detailed view of projects in each PDCA phase</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {['plan', 'do', 'check', 'act'].map((phase) => {
                        const phaseProjects = sampleProjects.filter(p => p.pdcaPhase === phase);
                        return (
                          <div key={phase} className="border rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-3">
                              <Badge className={
                                phase === 'plan' ? 'bg-blue-100 text-blue-800' :
                                phase === 'do' ? 'bg-orange-100 text-orange-800' :
                                phase === 'check' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-green-100 text-green-800'
                              }>
                                {phase.toUpperCase()} PHASE
                              </Badge>
                              <span className="text-sm text-muted-foreground">
                                {phaseProjects.length} project{phaseProjects.length !== 1 ? 's' : ''}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                              {phaseProjects.map((project) => (
                                <div key={project.id} className="border rounded p-3">
                                  <div className="font-medium text-sm">{project.title}</div>
                                  <div className="text-xs text-muted-foreground mb-1">{project.category}</div>
                                  <div className="text-xs text-green-600 mb-1">
                                    Savings: {formatCurrency(project.actualSavings)}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Progress value={project.progress} className="h-1 flex-1" />
                                    <span className="text-xs">{project.progress}%</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Cost Savings Analytics & ROI Insights</CardTitle>
              <CardDescription>Comprehensive analysis of cost reduction performance and return on investment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Analytics KPI Cards */}
                <div className="grid grid-cols-5 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <TrendingDown className="h-6 w-6 text-green-600" />
                        <div>
                          <div className="font-medium">{formatCurrency(sampleProjects.reduce((sum, p) => sum + p.actualSavings, 0)).replace('Rp', '').trim().slice(0, -3)}M</div>
                          <div className="text-xs text-muted-foreground">Total Savings</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Percent className="h-6 w-6 text-blue-600" />
                        <div>
                          <div className="font-medium">{Math.round((sampleProjects.reduce((sum, p) => sum + p.actualSavings, 0) / sampleProjects.reduce((sum, p) => sum + p.targetSavings, 0)) * 100)}%</div>
                          <div className="text-xs text-muted-foreground">Target Achievement</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Award className="h-6 w-6 text-purple-600" />
                        <div>
                          <div className="font-medium">{Math.round(sampleProjects.reduce((sum, p) => sum + p.benefitRealization, 0) / sampleProjects.length)}%</div>
                          <div className="text-xs text-muted-foreground">Avg ROI</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-6 w-6 text-emerald-600" />
                        <div>
                          <div className="font-medium">{sampleProjects.filter(p => p.status === 'completed').length}</div>
                          <div className="text-xs text-muted-foreground">Completed</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Activity className="h-6 w-6 text-orange-600" />
                        <div>
                          <div className="font-medium">{Math.round(sampleProjects.reduce((sum, p) => sum + p.progress, 0) / sampleProjects.length)}%</div>
                          <div className="text-xs text-muted-foreground">Avg Progress</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Savings by Category */}
                <Card>
                  <CardHeader>
                    <CardTitle>Savings by Category</CardTitle>
                    <CardDescription>Cost reduction performance across different categories</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <BarChart data={savingsByCategory}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip formatter={(value: number) => formatCurrency(value)} />
                        <Bar dataKey="amount" fill="#22C55E" name="Actual Savings" />
                        <Bar dataKey="target" fill="#94A3B8" name="Target Savings" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Monthly Trend */}
                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Savings Trend</CardTitle>
                    <CardDescription>Cumulative cost savings performance over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={monthlyTrend}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value: number) => formatCurrency(value)} />
                        <Area type="monotone" dataKey="actual" stackId="1" stroke="#22C55E" fill="#22C55E" name="Actual Savings" />
                        <Area type="monotone" dataKey="target" stackId="2" stroke="#3B82F6" fill="#3B82F6" name="Target Savings" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Performance Analysis Table */}
                <Card>
                  <CardHeader>
                    <CardTitle>Project Performance Analysis</CardTitle>
                    <CardDescription>Detailed ROI and impact analysis by project</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Project</TableHead>
                          <TableHead>Investment vs Return</TableHead>
                          <TableHead>ROI & Benefit Realization</TableHead>
                          <TableHead>Cost Per Unit Impact</TableHead>
                          <TableHead>Quality & Performance</TableHead>
                          <TableHead>Sustainability Impact</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sampleProjects.map((project) => (
                          <TableRow key={project.id}>
                            <TableCell>
                              <div>
                                <div className="font-medium">{project.title}</div>
                                <div className="text-sm text-muted-foreground">{project.category}</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <div className="text-sm">
                                  <span className="text-muted-foreground">Current:</span> {formatCurrency(project.currentCost)}
                                </div>
                                <div className="text-sm">
                                  <span className="text-muted-foreground">Target:</span> {formatCurrency(project.targetCost)}
                                </div>
                                <div className="text-sm font-medium text-green-600">
                                  Savings: {formatCurrency(project.actualSavings)}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <div className="text-lg font-medium text-purple-600">{project.benefitRealization}%</div>
                                  {project.benefitRealization >= 100 ? 
                                    <ArrowUpCircle className="h-4 w-4 text-green-600" /> :
                                    <ArrowDownCircle className="h-4 w-4 text-orange-600" />
                                  }
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  Target: {Math.round((project.actualSavings / project.targetSavings) * 100)}%
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm">
                                <div className="font-medium">{formatCurrency(project.kpi.costPerUnit)}</div>
                                <div className="text-xs text-muted-foreground">per unit</div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="space-y-1">
                                <div className="text-sm">Quality: {project.kpi.qualityScore}%</div>
                                <div className="text-sm">Delivery: {project.kpi.deliveryPerformance}%</div>
                                <div className="flex items-center gap-1">
                                  <Progress value={(project.kpi.qualityScore + project.kpi.deliveryPerformance) / 2} className="h-1 w-16" />
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="text-xs">
                                <Badge className={
                                  project.kpi.sustainabilityImpact.includes('High') ? 'bg-green-100 text-green-800' :
                                  project.kpi.sustainabilityImpact.includes('Medium') ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-blue-100 text-blue-800'
                                }>
                                  {project.kpi.sustainabilityImpact.split(' - ')[0]}
                                </Badge>
                                <div className="mt-1 text-muted-foreground">
                                  {project.kpi.sustainabilityImpact.split(' - ')[1]}
                                </div>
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
      </Tabs>

      {renderKPIDetailsModal()}
    </div>
  );
}