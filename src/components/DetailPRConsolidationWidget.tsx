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
  Cell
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
  Clock
} from 'lucide-react';
import { toast } from 'sonner';

// Types for Detail PR Consolidation
interface DetailPRItem {
  id: string;
  prNumber: string;
  department: string;
  requestor: string;
  itemCode: string;
  itemName: string;
  description: string;
  specification: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalValue: number;
  vendor: string;
  requestDate: string;
  deliveryDate: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'approved' | 'in_progress';
  compatibility: number;
  riskLevel: 'low' | 'medium' | 'high';
  historicalPrice: number[];
  lastPurchasePrice: number;
  qualityRating: number;
  deliveryRating: number;
  notes: string;
}

interface ConsolidationScenario {
  id: string;
  title: string;
  description: string;
  prItems: DetailPRItem[];
  totalQuantity: number;
  totalValue: number;
  estimatedSavings: number;
  savingsPercentage: number;
  consolidatedPrice: number;
  recommendedVendor: string;
  averageCompatibility: number;
  overallRisk: 'low' | 'medium' | 'high';
  estimatedDelivery: string;
  pros: string[];
  cons: string[];
  recommendation: 'highly_recommended' | 'recommended' | 'consider' | 'not_recommended';
}

interface DetailPRConsolidationWidgetProps {
  onClose?: () => void;
  onSelectScenario?: (scenario: ConsolidationScenario) => void;
  onConsolidateSelected?: (selectedPRs: DetailPRItem[], scenario: ConsolidationScenario) => void;
}

// Sample detailed PR data
const sampleDetailPRs: DetailPRItem[] = [
  {
    id: 'pr-detail-001',
    prNumber: 'PR-00231',
    department: 'Production',
    requestor: 'Ahmad Santoso',
    itemCode: 'BOLT-A-M12',
    itemName: 'Bolt A M12x50mm',
    description: 'Stainless steel bolt for production line assembly',
    specification: 'M12x50mm, Grade A4-80, Hex head',
    quantity: 300,
    unit: 'pieces',
    unitPrice: 1250,
    totalValue: 375000,
    vendor: 'PT Baja Kuat',
    requestDate: '2025-01-15',
    deliveryDate: '2025-02-15',
    urgency: 'medium',
    status: 'approved',
    compatibility: 95,
    riskLevel: 'low',
    historicalPrice: [1300, 1280, 1250, 1240, 1220],
    lastPurchasePrice: 1280,
    qualityRating: 4.5,
    deliveryRating: 4.2,
    notes: 'Standard production requirement'
  },
  {
    id: 'pr-detail-002',
    prNumber: 'PR-00241',
    department: 'Engineering',
    requestor: 'Sari Wijaya',
    itemCode: 'BOLT-A-M12',
    itemName: 'Bolt A M12x50mm',
    description: 'Stainless steel bolt for prototype assembly',
    specification: 'M12x50mm, Grade A4-80, Hex head',
    quantity: 150,
    unit: 'pieces',
    unitPrice: 1250,
    totalValue: 187500,
    vendor: 'PT Baja Kuat',
    requestDate: '2025-01-18',
    deliveryDate: '2025-02-10',
    urgency: 'high',
    status: 'approved',
    compatibility: 98,
    riskLevel: 'low',
    historicalPrice: [1300, 1280, 1250, 1240, 1220],
    lastPurchasePrice: 1280,
    qualityRating: 4.5,
    deliveryRating: 4.2,
    notes: 'Engineering prototype development'
  },
  {
    id: 'pr-detail-003',
    prNumber: 'PR-00251',
    department: 'Maintenance',
    requestor: 'Budi Prasetyo',
    itemCode: 'BOLT-A-M12',
    itemName: 'Bolt A M12x50mm',
    description: 'Stainless steel bolt for equipment maintenance',
    specification: 'M12x50mm, Grade A4-80, Hex head',
    quantity: 400,
    unit: 'pieces',
    unitPrice: 1250,
    totalValue: 500000,
    vendor: 'PT Baja Kuat',
    requestDate: '2025-01-20',
    deliveryDate: '2025-02-20',
    urgency: 'medium',
    status: 'approved',
    compatibility: 92,
    riskLevel: 'low',
    historicalPrice: [1300, 1280, 1250, 1240, 1220],
    lastPurchasePrice: 1280,
    qualityRating: 4.5,
    deliveryRating: 4.2,
    notes: 'Preventive maintenance stock'
  },
  {
    id: 'pr-detail-004',
    prNumber: 'PR-00305',
    department: 'Production',
    requestor: 'Lisa Chen',
    itemCode: 'STEEL-5MM',
    itemName: 'Steel Plate 5mm',
    description: 'High-grade steel plate for manufacturing',
    specification: '5mm thickness, Grade Q235B, Hot rolled',
    quantity: 1000,
    unit: 'kg',
    unitPrice: 125000,
    totalValue: 125000000,
    vendor: 'PT Steel Indonesia',
    requestDate: '2025-01-12',
    deliveryDate: '2025-02-12',
    urgency: 'high',
    status: 'approved',
    compatibility: 88,
    riskLevel: 'low',
    historicalPrice: [130000, 128000, 125000, 122000, 120000],
    lastPurchasePrice: 128000,
    qualityRating: 4.3,
    deliveryRating: 4.0,
    notes: 'Critical production material'
  },
  {
    id: 'pr-detail-005',
    prNumber: 'PR-00312',
    department: 'Engineering',
    requestor: 'David Wilson',
    itemCode: 'STEEL-5MM',
    itemName: 'Steel Plate 5mm',
    description: 'High-grade steel plate for testing',
    specification: '5mm thickness, Grade Q235B, Hot rolled',
    quantity: 500,
    unit: 'kg',
    unitPrice: 125000,
    totalValue: 62500000,
    vendor: 'PT Steel Indonesia',
    requestDate: '2025-01-16',
    deliveryDate: '2025-02-16',
    urgency: 'medium',
    status: 'approved',
    compatibility: 90,
    riskLevel: 'low',
    historicalPrice: [130000, 128000, 125000, 122000, 120000],
    lastPurchasePrice: 128000,
    qualityRating: 4.3,
    deliveryRating: 4.0,
    notes: 'Material testing requirements'
  },
  {
    id: 'pr-detail-006',
    prNumber: 'PR-00318',
    department: 'QC',
    requestor: 'Maya Sari',
    itemCode: 'STEEL-5MM',
    itemName: 'Steel Plate 5mm',
    description: 'High-grade steel plate for quality testing',
    specification: '5mm thickness, Grade Q235B, Hot rolled',
    quantity: 1000,
    unit: 'kg',
    unitPrice: 125000,
    totalValue: 125000000,
    vendor: 'PT Steel Indonesia',
    requestDate: '2025-01-22',
    deliveryDate: '2025-02-22',
    urgency: 'low',
    status: 'pending',
    compatibility: 85,
    riskLevel: 'medium',
    historicalPrice: [130000, 128000, 125000, 122000, 120000],
    lastPurchasePrice: 128000,
    qualityRating: 4.3,
    deliveryRating: 4.0,
    notes: 'Quality control testing samples'
  }
];

// Sample consolidation scenarios
const sampleConsolidationScenarios: ConsolidationScenario[] = [
  {
    id: 'scenario-001',
    title: 'Bolt A M12x50mm - Multi Department Consolidation',
    description: 'Consolidate all three bolt requirements from Production, Engineering, and Maintenance',
    prItems: sampleDetailPRs.slice(0, 3),
    totalQuantity: 850,
    totalValue: 1062500,
    estimatedSavings: 127500,
    savingsPercentage: 12.0,
    consolidatedPrice: 1100,
    recommendedVendor: 'PT Baja Kuat',
    averageCompatibility: 95,
    overallRisk: 'low',
    estimatedDelivery: '2025-02-15',
    pros: [
      'High compatibility score (95%)',
      'Single vendor relationship',
      'Bulk discount available (12%)',
      'Simplified logistics',
      'Reduced administrative overhead'
    ],
    cons: [
      'Engineering needs earlier delivery',
      'Mixed urgency levels',
      'Single point of failure risk'
    ],
    recommendation: 'highly_recommended'
  },
  {
    id: 'scenario-002',
    title: 'Steel Plate 5mm - Production & Engineering Only',
    description: 'Consolidate Production and Engineering steel requirements (exclude QC due to timing)',
    prItems: sampleDetailPRs.slice(3, 5),
    totalQuantity: 1500,
    totalValue: 187500000,
    estimatedSavings: 14062500,
    savingsPercentage: 7.5,
    consolidatedPrice: 115625,
    recommendedVendor: 'PT Steel Indonesia',
    averageCompatibility: 89,
    overallRisk: 'low',
    estimatedDelivery: '2025-02-16',
    pros: [
      'Significant cost savings (7.5%)',
      'Good compatibility (89%)',
      'Same vendor preference',
      'Similar delivery timeline',
      'Quality consistency'
    ],
    cons: [
      'QC requirement excluded',
      'Large quantity commitment',
      'Storage requirements'
    ],
    recommendation: 'recommended'
  },
  {
    id: 'scenario-003',
    title: 'Steel Plate 5mm - Full Consolidation (All 3 Departments)',
    description: 'Consolidate all three steel plate requirements including QC with adjusted timeline',
    prItems: sampleDetailPRs.slice(3, 6),
    totalQuantity: 2500,
    totalValue: 312500000,
    estimatedSavings: 31250000,
    savingsPercentage: 10.0,
    consolidatedPrice: 112500,
    recommendedVendor: 'PT Steel Indonesia',
    averageCompatibility: 87.7,
    overallRisk: 'medium',
    estimatedDelivery: '2025-02-22',
    pros: [
      'Maximum cost savings (10%)',
      'Unified procurement approach',
      'Best bulk pricing',
      'Complete requirement coverage',
      'Long-term vendor relationship'
    ],
    cons: [
      'QC has lower compatibility (85%)',
      'Mixed urgency and timing',
      'Higher risk due to complexity',
      'Delayed delivery for urgent needs'
    ],
    recommendation: 'consider'
  }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function DetailPRConsolidationWidget({ 
  onClose, 
  onSelectScenario, 
  onConsolidateSelected 
}: DetailPRConsolidationWidgetProps) {
  const [activeTab, setActiveTab] = useState('scenarios');
  const [selectedScenario, setSelectedScenario] = useState<ConsolidationScenario | null>(null);
  const [selectedPRs, setSelectedPRs] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [urgencyFilter, setUrgencyFilter] = useState('all');
  const [itemFilter, setItemFilter] = useState('all');
  const [showPRDetails, setShowPRDetails] = useState(false);
  const [selectedPRDetail, setSelectedPRDetail] = useState<DetailPRItem | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResults, setSimulationResults] = useState<any>(null);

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

  const getUrgencyBadge = (urgency: string) => {
    const config = {
      low: { label: 'Low', className: 'bg-blue-100 text-blue-800' },
      medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-800' },
      high: { label: 'High', className: 'bg-orange-100 text-orange-800' },
      critical: { label: 'Critical', className: 'bg-red-100 text-red-800' }
    };
    
    const { label, className } = config[urgency as keyof typeof config] || config.medium;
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

  const getRecommendationBadge = (recommendation: string) => {
    const config = {
      highly_recommended: { 
        label: 'Highly Recommended', 
        className: 'bg-green-100 text-green-800 border-green-300', 
        icon: ThumbsUp 
      },
      recommended: { 
        label: 'Recommended', 
        className: 'bg-blue-100 text-blue-800 border-blue-300', 
        icon: CheckCircle 
      },
      consider: { 
        label: 'Consider', 
        className: 'bg-yellow-100 text-yellow-800 border-yellow-300', 
        icon: AlertTriangle 
      },
      not_recommended: { 
        label: 'Not Recommended', 
        className: 'bg-red-100 text-red-800 border-red-300', 
        icon: XCircle 
      }
    };
    
    const { label, className, icon: Icon } = config[recommendation as keyof typeof config] || config.consider;
    return (
      <Badge className={`${className} border`}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    const config = {
      pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      approved: { label: 'Approved', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-800', icon: Activity }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.pending;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const filteredPRs = sampleDetailPRs.filter(pr => {
    const matchesSearch = pr.prNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pr.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pr.requestor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDepartment = departmentFilter === 'all' || pr.department === departmentFilter;
    const matchesUrgency = urgencyFilter === 'all' || pr.urgency === urgencyFilter;
    const matchesItem = itemFilter === 'all' || pr.itemCode === itemFilter;
    
    return matchesSearch && matchesDepartment && matchesUrgency && matchesItem;
  });

  const handleSelectPR = (prId: string) => {
    setSelectedPRs(prev => 
      prev.includes(prId) 
        ? prev.filter(id => id !== prId)
        : [...prev, prId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPRs.length === filteredPRs.length) {
      setSelectedPRs([]);
    } else {
      setSelectedPRs(filteredPRs.map(pr => pr.id));
    }
  };

  const handleScenarioSelect = (scenario: ConsolidationScenario) => {
    setSelectedScenario(scenario);
    setSelectedPRs(scenario.prItems.map(pr => pr.id));
    setActiveTab('simulation');
  };

  const handlePRDetailView = (pr: DetailPRItem) => {
    setSelectedPRDetail(pr);
    setShowPRDetails(true);
  };

  const handleRunSimulation = async () => {
    if (selectedPRs.length < 2) {
      toast.error('Please select at least 2 PRs for consolidation simulation');
      return;
    }

    setIsSimulating(true);
    
    toast.loading('🧮 Running real-time consolidation simulation...', {
      id: 'simulation-loading'
    });

    try {
      // Simulate calculation delay
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      const selectedPRData = sampleDetailPRs.filter(pr => selectedPRs.includes(pr.id));
      const totalValue = selectedPRData.reduce((sum, pr) => sum + pr.totalValue, 0);
      const totalQuantity = selectedPRData.reduce((sum, pr) => sum + pr.quantity, 0);
      const averagePrice = totalValue / totalQuantity;
      const estimatedSavings = totalValue * 0.08; // 8% estimated savings
      const consolidatedPrice = averagePrice * 0.92; // 8% price reduction
      
      const results = {
        selectedPRs: selectedPRData.length,
        totalValue,
        totalQuantity,
        averagePrice,
        estimatedSavings,
        savingsPercentage: 8.0,
        consolidatedPrice,
        averageCompatibility: selectedPRData.reduce((sum, pr) => sum + pr.compatibility, 0) / selectedPRData.length,
        riskAssessment: 'low',
        estimatedDelivery: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      };
      
      setSimulationResults(results);
      
      toast.success('🎯 Simulation completed successfully!', {
        id: 'simulation-loading',
        duration: 4000,
        description: `${results.selectedPRs} PRs analyzed with ${results.savingsPercentage}% potential savings (${formatCurrency(results.estimatedSavings)})`
      });
      
    } catch (error) {
      toast.error('Failed to run simulation. Please try again.', {
        id: 'simulation-loading',
        duration: 4000
      });
    } finally {
      setIsSimulating(false);
    }
  };

  const handleConsolidateSelected = () => {
    if (!selectedScenario && selectedPRs.length < 2) {
      toast.error('Please select a scenario or minimum 2 PRs for consolidation');
      return;
    }

    const selectedPRData = sampleDetailPRs.filter(pr => selectedPRs.includes(pr.id));
    const scenario = selectedScenario || {
      id: `custom-${Date.now()}`,
      title: 'Custom Consolidation',
      description: `Custom consolidation of ${selectedPRData.length} PRs`,
      prItems: selectedPRData,
      totalQuantity: simulationResults?.totalQuantity || 0,
      totalValue: simulationResults?.totalValue || 0,
      estimatedSavings: simulationResults?.estimatedSavings || 0,
      savingsPercentage: simulationResults?.savingsPercentage || 0,
      consolidatedPrice: simulationResults?.consolidatedPrice || 0,
      recommendedVendor: selectedPRData[0]?.vendor || '',
      averageCompatibility: simulationResults?.averageCompatibility || 0,
      overallRisk: simulationResults?.riskAssessment || 'medium',
      estimatedDelivery: simulationResults?.estimatedDelivery || '',
      pros: ['Custom consolidation based on simulation'],
      cons: ['Manual scenario creation'],
      recommendation: 'consider'
    };

    if (onConsolidateSelected) {
      onConsolidateSelected(selectedPRData, scenario);
    }

    toast.success('✅ Proceeding with selected consolidation', {
      duration: 3000,
      description: `${selectedPRData.length} PRs selected for consolidation with estimated savings of ${formatCurrency(scenario.estimatedSavings)}`
    });

    if (onClose) {
      onClose();
    }
  };

  const calculateSelectedTotals = () => {
    const selectedPRData = sampleDetailPRs.filter(pr => selectedPRs.includes(pr.id));
    return {
      count: selectedPRData.length,
      totalValue: selectedPRData.reduce((sum, pr) => sum + pr.totalValue, 0),
      totalQuantity: selectedPRData.reduce((sum, pr) => sum + pr.quantity, 0),
      averageCompatibility: selectedPRData.length > 0 
        ? selectedPRData.reduce((sum, pr) => sum + pr.compatibility, 0) / selectedPRData.length 
        : 0
    };
  };

  const selectedTotals = calculateSelectedTotals();

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[95vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Detail PR Consolidation Analysis & Scenario Selection
          </DialogTitle>
          <DialogDescription>
            Comprehensive analysis of consolidation opportunities with granular control, real-time simulations, and actionable insights for optimal decision making
          </DialogDescription>
        </DialogHeader>

        {/* Selection Summary Bar */}
        {selectedPRs.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-blue-600" />
                <span className="font-medium">{selectedTotals.count} PRs Selected</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Total Value: {formatCurrency(selectedTotals.totalValue)}
              </div>
              <div className="text-sm text-muted-foreground">
                Avg Compatibility: {selectedTotals.averageCompatibility.toFixed(1)}%
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleRunSimulation} disabled={isSimulating}>
                {isSimulating ? (
                  <>
                    <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                    Simulating...
                  </>
                ) : (
                  <>
                    <Calculator className="h-3 w-3 mr-1" />
                    Run Simulation
                  </>
                )}
              </Button>
              <Button size="sm" onClick={handleConsolidateSelected}>
                <Send className="h-3 w-3 mr-1" />
                Consolidate Selected
              </Button>
            </div>
          </div>
        )}

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="scenarios">Recommended Scenarios</TabsTrigger>
            <TabsTrigger value="detailed-prs">Detailed PR Analysis</TabsTrigger>
            <TabsTrigger value="simulation">Real-time Simulation</TabsTrigger>
            <TabsTrigger value="comparison">Scenario Comparison</TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-y-auto">
            <TabsContent value="scenarios" className="space-y-6 mt-6">
              {/* Scenario Cards */}
              <div className="grid grid-cols-1 gap-6">
                {sampleConsolidationScenarios.map((scenario) => (
                  <Card key={scenario.id} className="border-2 hover:border-blue-300 transition-colors">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{scenario.title}</CardTitle>
                          <CardDescription className="mt-1">{scenario.description}</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          {getRecommendationBadge(scenario.recommendation)}
                          {getRiskBadge(scenario.overallRisk)}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Scenario Metrics */}
                      <div className="grid grid-cols-6 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-muted-foreground">PRs</div>
                          <div className="text-lg font-medium">{scenario.prItems.length}</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-muted-foreground">Total Quantity</div>
                          <div className="text-lg font-medium">{scenario.totalQuantity.toLocaleString()}</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-muted-foreground">Total Value</div>
                          <div className="text-sm font-medium">{formatCurrency(scenario.totalValue)}</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-sm text-muted-foreground">Est. Savings</div>
                          <div className="text-sm font-medium text-green-600">{formatCurrency(scenario.estimatedSavings)}</div>
                        </div>
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-sm text-muted-foreground">Savings %</div>
                          <div className="text-lg font-medium text-green-600">{scenario.savingsPercentage}%</div>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-sm text-muted-foreground">Compatibility</div>
                          <div className="text-lg font-medium text-blue-600">{scenario.averageCompatibility}%</div>
                        </div>
                      </div>

                      {/* Pros and Cons */}
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-medium text-green-600 mb-2 flex items-center gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            Advantages
                          </h4>
                          <ul className="space-y-1">
                            {scenario.pros.map((pro, index) => (
                              <li key={index} className="text-sm flex items-start gap-2">
                                <CheckCircle className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium text-orange-600 mb-2 flex items-center gap-1">
                            <AlertTriangle className="h-4 w-4" />
                            Considerations
                          </h4>
                          <ul className="space-y-1">
                            {scenario.cons.map((con, index) => (
                              <li key={index} className="text-sm flex items-start gap-2">
                                <AlertCircle className="h-3 w-3 text-orange-600 mt-0.5 flex-shrink-0" />
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* PR Items in Scenario */}
                      <div>
                        <h4 className="font-medium mb-3">Included Purchase Requests</h4>
                        <div className="space-y-2">
                          {scenario.prItems.map((pr) => (
                            <div key={pr.id} className="flex items-center justify-between p-3 border rounded-lg bg-gray-50">
                              <div className="flex items-center gap-3">
                                <Checkbox
                                  checked={selectedPRs.includes(pr.id)}
                                  onCheckedChange={() => handleSelectPR(pr.id)}
                                />
                                <div>
                                  <div className="font-medium">{pr.prNumber}</div>
                                  <div className="text-sm text-muted-foreground">{pr.department} • {pr.requestor}</div>
                                </div>
                                <div>
                                  <div className="text-sm">{pr.itemName}</div>
                                  <div className="text-xs text-muted-foreground">{pr.quantity} {pr.unit}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="text-right">
                                  <div className="text-sm font-medium">{formatCurrency(pr.totalValue)}</div>
                                  <div className="text-xs text-muted-foreground">Delivery: {formatDate(pr.deliveryDate)}</div>
                                </div>
                                {getUrgencyBadge(pr.urgency)}
                                <Button variant="outline" size="sm" onClick={() => handlePRDetailView(pr)}>
                                  <Eye className="h-3 w-3" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex justify-end gap-3">
                        <Button variant="outline" onClick={() => handleScenarioSelect(scenario)}>
                          <Calculator className="h-4 w-4 mr-2" />
                          Analyze Scenario
                        </Button>
                        <Button onClick={() => {
                          handleScenarioSelect(scenario);
                          handleConsolidateSelected();
                        }}>
                          <Send className="h-4 w-4 mr-2" />
                          Select This Scenario
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="detailed-prs" className="space-y-6 mt-6">
              {/* Filters */}
              <Card>
                <CardContent className="p-4">
                  <div className="grid grid-cols-5 gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search PRs..."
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
                        <SelectItem value="Production">Production</SelectItem>
                        <SelectItem value="Engineering">Engineering</SelectItem>
                        <SelectItem value="Maintenance">Maintenance</SelectItem>
                        <SelectItem value="QC">Quality Control</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="Urgency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Urgency</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={itemFilter} onValueChange={setItemFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="Item Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Items</SelectItem>
                        <SelectItem value="BOLT-A-M12">Bolt A M12x50mm</SelectItem>
                        <SelectItem value="STEEL-5MM">Steel Plate 5mm</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" onClick={handleSelectAll}>
                      {selectedPRs.length === filteredPRs.length ? 'Deselect All' : 'Select All'}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Detailed PR Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Purchase Request Analysis</CardTitle>
                  <CardDescription>
                    Comprehensive view of all PRs with compatibility scoring, risk assessment, and consolidation recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">Select</TableHead>
                        <TableHead>PR Details</TableHead>
                        <TableHead>Item Information</TableHead>
                        <TableHead>Financial</TableHead>
                        <TableHead>Timeline</TableHead>
                        <TableHead>Compatibility</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredPRs.map((pr) => (
                        <TableRow key={pr.id}>
                          <TableCell>
                            <Checkbox
                              checked={selectedPRs.includes(pr.id)}
                              onCheckedChange={() => handleSelectPR(pr.id)}
                            />
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{pr.prNumber}</div>
                              <div className="text-sm text-muted-foreground">{pr.department}</div>
                              <div className="text-sm text-muted-foreground">{pr.requestor}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{pr.itemName}</div>
                              <div className="text-sm text-muted-foreground">{pr.itemCode}</div>
                              <div className="text-sm text-muted-foreground">
                                {pr.quantity} {pr.unit}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{formatCurrency(pr.totalValue)}</div>
                              <div className="text-sm text-muted-foreground">
                                Unit: {formatCurrency(pr.unitPrice)}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                Last: {formatCurrency(pr.lastPurchasePrice)}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="text-sm">Req: {formatDate(pr.requestDate)}</div>
                              <div className="text-sm">Del: {formatDate(pr.deliveryDate)}</div>
                              {getUrgencyBadge(pr.urgency)}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <Progress value={pr.compatibility} className="w-16" />
                                <span className="text-sm">{pr.compatibility}%</span>
                              </div>
                              {getRiskBadge(pr.riskLevel)}
                              <div className="text-xs text-muted-foreground">
                                Quality: {pr.qualityRating}/5
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(pr.status)}
                          </TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm" onClick={() => handlePRDetailView(pr)}>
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

            <TabsContent value="simulation" className="space-y-6 mt-6">
              {simulationResults ? (
                <div className="space-y-6">
                  {/* Simulation Results */}
                  <Card className="border-green-200 bg-green-50">
                    <CardHeader>
                      <CardTitle className="text-green-800 flex items-center gap-2">
                        <Calculator className="h-5 w-5" />
                        Real-time Consolidation Simulation Results
                      </CardTitle>
                      <CardDescription>
                        Comprehensive analysis of selected PRs with financial impact and risk assessment
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-4 gap-6">
                        <div className="text-center p-4 bg-white rounded-lg border">
                          <div className="text-2xl font-medium text-green-600">{simulationResults.selectedPRs}</div>
                          <div className="text-sm text-muted-foreground">PRs Selected</div>
                        </div>
                        <div className="text-center p-4 bg-white rounded-lg border">
                          <div className="text-lg font-medium">{formatCurrency(simulationResults.totalValue)}</div>
                          <div className="text-sm text-muted-foreground">Total Value</div>
                        </div>
                        <div className="text-center p-4 bg-white rounded-lg border">
                          <div className="text-lg font-medium text-green-600">{formatCurrency(simulationResults.estimatedSavings)}</div>
                          <div className="text-sm text-muted-foreground">Est. Savings</div>
                        </div>
                        <div className="text-center p-4 bg-white rounded-lg border">
                          <div className="text-2xl font-medium text-green-600">{simulationResults.savingsPercentage}%</div>
                          <div className="text-sm text-muted-foreground">Savings Rate</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6 mt-6">
                        <div className="space-y-3">
                          <h4 className="font-medium">Financial Analysis</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span>Total Quantity:</span>
                              <span className="font-medium">{simulationResults.totalQuantity.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Average Current Price:</span>
                              <span className="font-medium">{formatCurrency(simulationResults.averagePrice)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Consolidation Price:</span>
                              <span className="font-medium text-green-600">{formatCurrency(simulationResults.consolidatedPrice)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Price Reduction:</span>
                              <span className="font-medium text-green-600">
                                {formatCurrency(simulationResults.averagePrice - simulationResults.consolidatedPrice)}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <h4 className="font-medium">Risk Assessment</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Compatibility Score:</span>
                              <div className="flex items-center gap-2">
                                <Progress value={simulationResults.averageCompatibility} className="w-20" />
                                <span className="text-sm font-medium">{simulationResults.averageCompatibility.toFixed(1)}%</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Risk Level:</span>
                              {getRiskBadge(simulationResults.riskAssessment)}
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm">Est. Delivery:</span>
                              <span className="text-sm font-medium">{formatDate(simulationResults.estimatedDelivery)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Selected PRs Details */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Selected PRs for Consolidation</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {sampleDetailPRs.filter(pr => selectedPRs.includes(pr.id)).map((pr) => (
                          <div key={pr.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <div>
                                <div className="font-medium">{pr.prNumber} - {pr.itemName}</div>
                                <div className="text-sm text-muted-foreground">{pr.department} • {pr.requestor}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-medium">{formatCurrency(pr.totalValue)}</div>
                              <div className="text-xs text-muted-foreground">{pr.quantity} {pr.unit}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Calculator className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-medium mb-2">No Simulation Results</h3>
                    <p className="text-muted-foreground mb-4">
                      Select PRs and run simulation to see detailed consolidation analysis
                    </p>
                    <Button onClick={() => setActiveTab('detailed-prs')}>
                      <ArrowRight className="h-4 w-4 mr-2" />
                      Select PRs for Analysis
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="comparison" className="space-y-6 mt-6">
              {/* Scenario Comparison Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Scenario Comparison Matrix</CardTitle>
                  <CardDescription>
                    Side-by-side comparison of all consolidation scenarios with key metrics and recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Scenario</TableHead>
                        <TableHead>PRs</TableHead>
                        <TableHead>Total Value</TableHead>
                        <TableHead>Savings</TableHead>
                        <TableHead>Savings %</TableHead>
                        <TableHead>Compatibility</TableHead>
                        <TableHead>Risk</TableHead>
                        <TableHead>Recommendation</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sampleConsolidationScenarios.map((scenario) => (
                        <TableRow key={scenario.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{scenario.title}</div>
                              <div className="text-sm text-muted-foreground">{scenario.description}</div>
                            </div>
                          </TableCell>
                          <TableCell className="text-center">{scenario.prItems.length}</TableCell>
                          <TableCell>{formatCurrency(scenario.totalValue)}</TableCell>
                          <TableCell className="text-green-600 font-medium">{formatCurrency(scenario.estimatedSavings)}</TableCell>
                          <TableCell className="text-green-600 font-medium">{scenario.savingsPercentage}%</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={scenario.averageCompatibility} className="w-16" />
                              <span className="text-sm">{scenario.averageCompatibility}%</span>
                            </div>
                          </TableCell>
                          <TableCell>{getRiskBadge(scenario.overallRisk)}</TableCell>
                          <TableCell>{getRecommendationBadge(scenario.recommendation)}</TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm" onClick={() => handleScenarioSelect(scenario)}>
                              <Eye className="h-3 w-3 mr-1" />
                              Analyze
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Comparison Charts */}
              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Savings Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={sampleConsolidationScenarios}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="title" tick={{ fontSize: 12 }} />
                        <YAxis tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                        <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Savings']} />
                        <Bar dataKey="estimatedSavings" fill="#10B981" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Risk vs Compatibility</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={sampleConsolidationScenarios}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="title" tick={{ fontSize: 12 }} />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Bar dataKey="averageCompatibility" fill="#3B82F6" name="Compatibility %" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </div>
        </Tabs>

        {/* Action Bar */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              {selectedPRs.length > 0 && (
                <>
                  {selectedPRs.length} PRs selected • 
                  Total: {formatCurrency(selectedTotals.totalValue)} • 
                  Avg Compatibility: {selectedTotals.averageCompatibility.toFixed(1)}%
                </>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="outline" onClick={() => setActiveTab('detailed-prs')}>
              <Filter className="h-4 w-4 mr-2" />
              Filter PRs
            </Button>
            {selectedPRs.length >= 2 && (
              <Button onClick={handleConsolidateSelected}>
                <Send className="h-4 w-4 mr-2" />
                Proceed with Consolidation
              </Button>
            )}
          </div>
        </div>

        {/* PR Detail Modal */}
        <Dialog open={showPRDetails} onOpenChange={setShowPRDetails}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Purchase Request Details
              </DialogTitle>
              <DialogDescription>
                {selectedPRDetail?.prNumber} • {selectedPRDetail?.department}
              </DialogDescription>
            </DialogHeader>
            
            {selectedPRDetail && (
              <div className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Request Information</h4>
                    <div className="space-y-1 text-sm">
                      <div><strong>PR Number:</strong> {selectedPRDetail.prNumber}</div>
                      <div><strong>Department:</strong> {selectedPRDetail.department}</div>
                      <div><strong>Requestor:</strong> {selectedPRDetail.requestor}</div>
                      <div><strong>Request Date:</strong> {formatDate(selectedPRDetail.requestDate)}</div>
                      <div><strong>Delivery Date:</strong> {formatDate(selectedPRDetail.deliveryDate)}</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Item Information</h4>
                    <div className="space-y-1 text-sm">
                      <div><strong>Item Code:</strong> {selectedPRDetail.itemCode}</div>
                      <div><strong>Item Name:</strong> {selectedPRDetail.itemName}</div>
                      <div><strong>Quantity:</strong> {selectedPRDetail.quantity} {selectedPRDetail.unit}</div>
                      <div><strong>Unit Price:</strong> {formatCurrency(selectedPRDetail.unitPrice)}</div>
                      <div><strong>Total Value:</strong> {formatCurrency(selectedPRDetail.totalValue)}</div>
                    </div>
                  </div>
                </div>

                {/* Specifications and Description */}
                <div>
                  <h4 className="font-medium mb-2">Specifications</h4>
                  <p className="text-sm bg-gray-50 p-3 rounded">{selectedPRDetail.specification}</p>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm bg-gray-50 p-3 rounded">{selectedPRDetail.description}</p>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded">
                    <div className="text-lg font-medium text-blue-600">{selectedPRDetail.compatibility}%</div>
                    <div className="text-sm text-muted-foreground">Compatibility</div>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded">
                    <div className="text-lg font-medium text-yellow-600">{selectedPRDetail.qualityRating}/5</div>
                    <div className="text-sm text-muted-foreground">Quality Rating</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded">
                    <div className="text-lg font-medium text-green-600">{selectedPRDetail.deliveryRating}/5</div>
                    <div className="text-sm text-muted-foreground">Delivery Rating</div>
                  </div>
                </div>

                {/* Status and Urgency */}
                <div className="flex items-center gap-4">
                  {getStatusBadge(selectedPRDetail.status)}
                  {getUrgencyBadge(selectedPRDetail.urgency)}
                  {getRiskBadge(selectedPRDetail.riskLevel)}
                </div>

                {/* Historical Price Chart */}
                <div>
                  <h4 className="font-medium mb-2">Price History (Last 5 Purchases)</h4>
                  <ResponsiveContainer width="100%" height={150}>
                    <LineChart data={selectedPRDetail.historicalPrice.map((price, index) => ({ index: index + 1, price }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="index" />
                      <YAxis tickFormatter={(value) => formatCurrency(value)} />
                      <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Price']} />
                      <Line type="monotone" dataKey="price" stroke="#3B82F6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {selectedPRDetail.notes && (
                  <div>
                    <h4 className="font-medium mb-2">Notes</h4>
                    <p className="text-sm bg-gray-50 p-3 rounded">{selectedPRDetail.notes}</p>
                  </div>
                )}
              </div>
            )}
            
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowPRDetails(false)}>
                Close
              </Button>
              {selectedPRDetail && (
                <Button onClick={() => {
                  handleSelectPR(selectedPRDetail.id);
                  setShowPRDetails(false);
                }}>
                  {selectedPRs.includes(selectedPRDetail.id) ? 'Remove from' : 'Add to'} Selection
                </Button>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </DialogContent>
    </Dialog>
  );
}