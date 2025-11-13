import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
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
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar
} from 'recharts';
import { 
  X, 
  DollarSign, 
  TrendingUp, 
  Package, 
  Building2, 
  Calendar,
  User,
  Truck,
  CheckCircle,
  AlertTriangle,
  Clock,
  Target,
  Award,
  Sparkles,
  Brain,
  BarChart3,
  PieChart as PieChartIcon,
  Calculator,
  FileText,
  Download,
  Send,
  Combine,
  Eye,
  Star,
  Users,
  MapPin,
  CreditCard,
  Shield,
  Zap,
  Layers,
  Scale,
  TrendingDown
} from 'lucide-react';

// Types for the opportunity details
interface OpportunityDetails {
  id: string;
  title: string;
  category: string;
  itemName: string;
  itemCode: string;
  consolidatedQuantity: number;
  unit: string;
  estimatedSavings: number;
  savingsPercentage: number;
  compatibilityScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  recommendedVendor: string;
  departmentsInvolved: string[];
  detectedAt: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  currentUnitPrice: number;
  estimatedUnitPrice: number;
  totalCurrentValue: number;
  totalEstimatedValue: number;
  paymentTerms: string;
  deliveryTimeframe: string;
  qualityRequirements: string;
  complianceLevel: string;
  vendorOptions: Array<{
    name: string;
    rating: number;
    unitPrice: number;
    deliveryTime: number;
    qualityScore: number;
    riskLevel: string;
    paymentTerms: string;
    previousOrders: number;
  }>;
  relatedPRs: Array<{
    id: string;
    prNumber: string;
    department: string;
    requestedBy: string;
    quantity: number;
    unitPrice: number;
    totalValue: number;
    requiredDate: string;
    deliveryLocation: string;
    status: string;
    urgency: string;
  }>;
  riskFactors: Array<{
    category: string;
    description: string;
    impact: 'low' | 'medium' | 'high';
    mitigation: string;
  }>;
  businessImpact: {
    costSavings: number;
    efficiency: number;
    qualityImprovement: number;
    riskReduction: number;
    processOptimization: number;
  };
  timeline: Array<{
    phase: string;
    duration: number;
    dependencies: string[];
    milestones: string[];
  }>;
}

interface OpportunityDetailsModalProps {
  opportunity: OpportunityDetails | null;
  onClose: () => void;
  onConsolidate?: () => void;
  onNavigateToConsolidation?: () => void;
}

// Sample detailed opportunity data
const sampleOpportunityDetails: OpportunityDetails = {
  id: 'opp-001',
  title: 'Office Supplies Bulk Purchase - Q2 2024',
  category: 'Office Supplies',
  itemName: 'Office Stationery Package',
  itemCode: 'SUP-OFF-001',
  consolidatedQuantity: 500,
  unit: 'Packages',
  estimatedSavings: 12500000,
  savingsPercentage: 16.7,
  compatibilityScore: 92,
  riskLevel: 'low',
  recommendedVendor: 'PT Office Supplies Central',
  departmentsInvolved: ['Marketing', 'Sales', 'HR', 'Finance'],
  detectedAt: '2024-12-22T10:30:15Z',
  priority: 'high',
  currentUnitPrice: 150000,
  estimatedUnitPrice: 125000,
  totalCurrentValue: 75000000,
  totalEstimatedValue: 62500000,
  paymentTerms: '30 days',
  deliveryTimeframe: '7-14 days',
  qualityRequirements: 'ISO 9001 certified',
  complianceLevel: 'Full compliance',
  vendorOptions: [
    {
      name: 'PT Office Supplies Central',
      rating: 4.8,
      unitPrice: 125000,
      deliveryTime: 7,
      qualityScore: 95,
      riskLevel: 'low',
      paymentTerms: '30 days',
      previousOrders: 24
    },
    {
      name: 'CV Stationery Plus',
      rating: 4.5,
      unitPrice: 130000,
      deliveryTime: 10,
      qualityScore: 90,
      riskLevel: 'low',
      paymentTerms: '45 days',
      previousOrders: 18
    },
    {
      name: 'PT Paper World',
      rating: 4.2,
      unitPrice: 135000,
      deliveryTime: 14,
      qualityScore: 85,
      riskLevel: 'medium',
      paymentTerms: '60 days',
      previousOrders: 12
    }
  ],
  relatedPRs: [
    {
      id: 'pr-001',
      prNumber: 'PR-2024-078',
      department: 'Marketing',
      requestedBy: 'Sarah Johnson',
      quantity: 150,
      unitPrice: 150000,
      totalValue: 22500000,
      requiredDate: '2024-04-15',
      deliveryLocation: 'Jakarta Head Office',
      status: 'approved',
      urgency: 'medium'
    },
    {
      id: 'pr-002',
      prNumber: 'PR-2024-082',
      department: 'Sales',
      requestedBy: 'Mike Rodriguez',
      quantity: 200,
      unitPrice: 150000,
      totalValue: 30000000,
      requiredDate: '2024-04-20',
      deliveryLocation: 'Jakarta Head Office',
      status: 'approved',
      urgency: 'high'
    },
    {
      id: 'pr-003',
      prNumber: 'PR-2024-085',
      department: 'HR',
      requestedBy: 'Linda Chen',
      quantity: 100,
      unitPrice: 150000,
      totalValue: 15000000,
      requiredDate: '2024-04-25',
      deliveryLocation: 'Jakarta Head Office',
      status: 'approved',
      urgency: 'low'
    },
    {
      id: 'pr-004',
      prNumber: 'PR-2024-089',
      department: 'Finance',
      requestedBy: 'Robert Kim',
      quantity: 50,
      unitPrice: 150000,
      totalValue: 7500000,
      requiredDate: '2024-04-30',
      deliveryLocation: 'Jakarta Head Office',
      status: 'approved',
      urgency: 'medium'
    }
  ],
  riskFactors: [
    {
      category: 'Vendor Risk',
      description: 'Primary vendor concentration',
      impact: 'medium',
      mitigation: 'Backup vendor already identified and qualified'
    },
    {
      category: 'Quality Risk',
      description: 'Variation in quality across suppliers',
      impact: 'low',
      mitigation: 'Quality standards clearly defined and monitored'
    },
    {
      category: 'Delivery Risk',
      description: 'Potential delivery delays during peak season',
      impact: 'low',
      mitigation: 'Buffer time included in delivery schedule'
    }
  ],
  businessImpact: {
    costSavings: 85,
    efficiency: 78,
    qualityImprovement: 65,
    riskReduction: 70,
    processOptimization: 82
  },
  timeline: [
    {
      phase: 'Vendor Selection & Negotiation',
      duration: 5,
      dependencies: ['PR Approval', 'Budget Confirmation'],
      milestones: ['Vendor shortlist', 'Price negotiation', 'Contract terms']
    },
    {
      phase: 'PO Creation & Approval',
      duration: 3,
      dependencies: ['Vendor Selection'],
      milestones: ['PO generation', 'Management approval', 'Vendor confirmation']
    },
    {
      phase: 'Delivery & Distribution',
      duration: 10,
      dependencies: ['PO Approval'],
      milestones: ['Production start', 'Quality check', 'Delivery complete']
    }
  ]
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function OpportunityDetailsModal({ 
  opportunity = sampleOpportunityDetails, 
  onClose, 
  onConsolidate,
  onNavigateToConsolidation 
}: OpportunityDetailsModalProps) {
  const [activeTab, setActiveTab] = useState('overview');

  if (!opportunity) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const detected = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - detected.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return `${Math.floor(diffInMinutes / 1440)} days ago`;
  };

  const getPriorityBadge = (priority: string) => {
    const config = {
      critical: { label: 'Critical', className: 'bg-red-100 text-red-800' },
      high: { label: 'High Priority', className: 'bg-orange-100 text-orange-800' },
      medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-800' },
      low: { label: 'Low Priority', className: 'bg-blue-100 text-blue-800' }
    };
    
    const { label, className } = config[priority as keyof typeof config] || config.medium;
    return <Badge className={className}>{label}</Badge>;
  };

  const getRiskBadge = (risk: string) => {
    const config = {
      low: { label: 'Low Risk', className: 'bg-green-100 text-green-800' },
      medium: { label: 'Medium Risk', className: 'bg-yellow-100 text-yellow-800' },
      high: { label: 'High Risk', className: 'bg-red-100 text-red-800' }
    };
    
    const { label, className } = config[risk as keyof typeof config] || config.medium;
    return <Badge className={className}>{label}</Badge>;
  };

  const businessImpactData = Object.entries(opportunity.businessImpact).map(([key, value]) => ({
    name: key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
    value,
    fill: COLORS[Object.keys(opportunity.businessImpact).indexOf(key)]
  }));

  const savingsComparisonData = [
    {
      name: 'Current Cost',
      value: opportunity.totalCurrentValue,
      fill: '#FF8042'
    },
    {
      name: 'After Consolidation',
      value: opportunity.totalEstimatedValue,
      fill: '#00C49F'
    }
  ];

  const vendorComparisonData = opportunity.vendorOptions.map(vendor => ({
    name: vendor.name.replace('PT ', '').replace('CV ', ''),
    price: vendor.unitPrice,
    quality: vendor.qualityScore,
    delivery: vendor.deliveryTime,
    rating: vendor.rating * 20 // Convert to percentage
  }));

  const handleConsolidate = () => {
    if (onConsolidate) {
      onConsolidate();
    }
    onClose();
  };

  const handleNavigateToConsolidation = () => {
    if (onNavigateToConsolidation) {
      onNavigateToConsolidation();
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-7xl max-h-[95vh] overflow-y-auto">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Brain className="h-8 w-8 text-blue-600" />
                <Sparkles className="h-3 w-3 text-yellow-500 absolute -top-1 -right-1" />
              </div>
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-600" />
                  {opportunity.title}
                  <Badge className="bg-blue-100 text-blue-800">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Auto-Detected
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Detected {formatTimeAgo(opportunity.detectedAt)} • 
                  {opportunity.relatedPRs.length} Purchase Requests • 
                  {opportunity.departmentsInvolved.length} Departments Involved
                </CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {getPriorityBadge(opportunity.priority)}
              {getRiskBadge(opportunity.riskLevel)}
              <Button variant="outline" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="savings">Savings Analysis</TabsTrigger>
              <TabsTrigger value="vendors">Vendor Comparison</TabsTrigger>
              <TabsTrigger value="prs">Related PRs</TabsTrigger>
              <TabsTrigger value="risks">Risk Assessment</TabsTrigger>
              <TabsTrigger value="timeline">Implementation</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 mt-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-4 gap-4">
                <Card className="bg-green-50/50 border-green-200">
                  <CardContent className="p-4 text-center">
                    <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-medium text-green-900">
                      {formatCurrency(opportunity.estimatedSavings / 1000000)}M
                    </div>
                    <div className="text-sm text-green-700">Total Savings</div>
                    <div className="text-xs text-green-600 mt-1">{opportunity.savingsPercentage}% reduction</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-blue-50/50 border-blue-200">
                  <CardContent className="p-4 text-center">
                    <Package className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-medium text-blue-900">{opportunity.consolidatedQuantity}</div>
                    <div className="text-sm text-blue-700">Total {opportunity.unit}</div>
                    <div className="text-xs text-blue-600 mt-1">{opportunity.relatedPRs.length} PRs</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-purple-50/50 border-purple-200">
                  <CardContent className="p-4 text-center">
                    <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <div className="text-2xl font-medium text-purple-900">{opportunity.compatibilityScore}%</div>
                    <div className="text-sm text-purple-700">Compatibility</div>
                    <div className="text-xs text-purple-600 mt-1">Match Score</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-orange-50/50 border-orange-200">
                  <CardContent className="p-4 text-center">
                    <Building2 className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <div className="text-2xl font-medium text-orange-900">{opportunity.departmentsInvolved.length}</div>
                    <div className="text-sm text-orange-700">Departments</div>
                    <div className="text-xs text-orange-600 mt-1">Involved</div>
                  </CardContent>
                </Card>
              </div>

              {/* Opportunity Details */}
              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Item Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Item Name:</span>
                      <span className="font-medium">{opportunity.itemName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Item Code:</span>
                      <span className="font-mono">{opportunity.itemCode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Category:</span>
                      <Badge variant="outline">{opportunity.category}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Current Unit Price:</span>
                      <span className="font-medium">{formatCurrency(opportunity.currentUnitPrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Target Unit Price:</span>
                      <span className="font-medium text-green-600">{formatCurrency(opportunity.estimatedUnitPrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Quality Requirements:</span>
                      <span className="font-medium">{opportunity.qualityRequirements}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Consolidation Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Recommended Vendor:</span>
                      <span className="font-medium">{opportunity.recommendedVendor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Payment Terms:</span>
                      <span className="font-medium">{opportunity.paymentTerms}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Delivery Timeframe:</span>
                      <span className="font-medium">{opportunity.deliveryTimeframe}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Compliance Level:</span>
                      <Badge className="bg-green-100 text-green-800">{opportunity.complianceLevel}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Risk Level:</span>
                      {getRiskBadge(opportunity.riskLevel)}
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Departments:</span>
                      <span className="font-medium">{opportunity.departmentsInvolved.join(', ')}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Business Impact */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Business Impact Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={200}>
                    <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="80%" data={businessImpactData}>
                      <RadialBar dataKey="value" cornerRadius={10} fill="#8884d8" />
                      <Tooltip formatter={(value) => [`${value}%`, 'Impact Score']} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="savings" className="space-y-6 mt-6">
              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Cost Comparison</CardTitle>
                    <CardDescription>Current vs. projected costs after consolidation</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={savingsComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis tickFormatter={(value) => formatCurrency(value / 1000000) + 'M'} />
                        <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Amount']} />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Savings Breakdown</CardTitle>
                    <CardDescription>Detailed analysis of cost savings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Current Total Cost:</span>
                        <span className="font-medium">{formatCurrency(opportunity.totalCurrentValue)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Projected Total Cost:</span>
                        <span className="font-medium text-green-600">{formatCurrency(opportunity.totalEstimatedValue)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Total Savings:</span>
                        <span className="font-medium text-green-600">{formatCurrency(opportunity.estimatedSavings)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Savings Percentage:</span>
                        <span className="font-medium text-green-600">{opportunity.savingsPercentage}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Unit Price Reduction:</span>
                        <span className="font-medium text-green-600">
                          {formatCurrency(opportunity.currentUnitPrice - opportunity.estimatedUnitPrice)}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <h4 className="font-medium mb-2">Annual Impact Projection</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Quarterly Savings:</span>
                          <span className="text-green-600">{formatCurrency(opportunity.estimatedSavings)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Annual Savings:</span>
                          <span className="text-green-600 font-medium">{formatCurrency(opportunity.estimatedSavings * 4)}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="vendors" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Vendor Comparison Analysis</CardTitle>
                  <CardDescription>Comprehensive evaluation of available vendor options</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Vendor</TableHead>
                        <TableHead>Unit Price</TableHead>
                        <TableHead>Quality Score</TableHead>
                        <TableHead>Delivery Time</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead>Payment Terms</TableHead>
                        <TableHead>Previous Orders</TableHead>
                        <TableHead>Risk Level</TableHead>
                        <TableHead>Total Cost</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {opportunity.vendorOptions.map((vendor, index) => (
                        <TableRow key={index} className={vendor.name === opportunity.recommendedVendor ? 'bg-green-50' : ''}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{vendor.name}</span>
                              {vendor.name === opportunity.recommendedVendor && (
                                <Badge className="bg-green-100 text-green-800">
                                  <Star className="h-3 w-3 mr-1" />
                                  Recommended
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{formatCurrency(vendor.unitPrice)}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={vendor.qualityScore} className="w-16 h-2" />
                              <span className="text-sm">{vendor.qualityScore}%</span>
                            </div>
                          </TableCell>
                          <TableCell>{vendor.deliveryTime} days</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-yellow-500 fill-current" />
                              <span>{vendor.rating}</span>
                            </div>
                          </TableCell>
                          <TableCell>{vendor.paymentTerms}</TableCell>
                          <TableCell>{vendor.previousOrders}</TableCell>
                          <TableCell>
                            <Badge className={
                              vendor.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                              vendor.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }>
                              {vendor.riskLevel}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-medium">
                            {formatCurrency(vendor.unitPrice * opportunity.consolidatedQuantity)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="prs" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Related Purchase Requests</CardTitle>
                  <CardDescription>PRs that can be consolidated in this opportunity</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>PR Number</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Requested By</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Unit Price</TableHead>
                        <TableHead>Total Value</TableHead>
                        <TableHead>Required Date</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Urgency</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {opportunity.relatedPRs.map((pr) => (
                        <TableRow key={pr.id}>
                          <TableCell className="font-mono">{pr.prNumber}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{pr.department}</div>
                            </div>
                          </TableCell>
                          <TableCell>{pr.requestedBy}</TableCell>
                          <TableCell>{pr.quantity} {opportunity.unit}</TableCell>
                          <TableCell>{formatCurrency(pr.unitPrice)}</TableCell>
                          <TableCell className="font-medium">{formatCurrency(pr.totalValue)}</TableCell>
                          <TableCell>{new Date(pr.requiredDate).toLocaleDateString('id-ID')}</TableCell>
                          <TableCell>{pr.deliveryLocation}</TableCell>
                          <TableCell>
                            <Badge className={
                              pr.urgency === 'high' ? 'bg-red-100 text-red-800' :
                              pr.urgency === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }>
                              {pr.urgency}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              {pr.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="risks" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Risk Assessment & Mitigation</CardTitle>
                  <CardDescription>Identified risks and recommended mitigation strategies</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {opportunity.riskFactors.map((risk, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Shield className="h-5 w-5 text-blue-600" />
                            <span className="font-medium">{risk.category}</span>
                          </div>
                          <Badge className={
                            risk.impact === 'high' ? 'bg-red-100 text-red-800' :
                            risk.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-green-100 text-green-800'
                          }>
                            {risk.impact} impact
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{risk.description}</p>
                        <div className="bg-muted/50 rounded p-3">
                          <span className="text-sm font-medium">Mitigation Strategy:</span>
                          <p className="text-sm mt-1">{risk.mitigation}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="timeline" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Implementation Timeline</CardTitle>
                  <CardDescription>Projected phases and milestones for consolidation</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {opportunity.timeline.map((phase, index) => (
                      <div key={index} className="relative">
                        {index < opportunity.timeline.length - 1 && (
                          <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-border"></div>
                        )}
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="font-medium">{phase.phase}</h4>
                              <Badge variant="outline">{phase.duration} days</Badge>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Dependencies:</span>
                                <ul className="mt-1 space-y-1">
                                  {phase.dependencies.map((dep, depIndex) => (
                                    <li key={depIndex} className="text-sm">• {dep}</li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Milestones:</span>
                                <ul className="mt-1 space-y-1">
                                  {phase.milestones.map((milestone, milestoneIndex) => (
                                    <li key={milestoneIndex} className="text-sm">• {milestone}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>

        {/* Action Footer */}
        <div className="border-t p-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              <BarChart3 className="h-4 w-4 inline mr-1" />
              Potential savings of {formatCurrency(opportunity.estimatedSavings)} ({opportunity.savingsPercentage}% reduction) • 
              {opportunity.relatedPRs.length} PRs ready for consolidation
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Analysis
              </Button>
              <Button variant="outline" onClick={handleNavigateToConsolidation}>
                <Eye className="h-4 w-4 mr-2" />
                View in PR Consolidation
              </Button>
              <Button onClick={handleConsolidate} className="bg-blue-600 hover:bg-blue-700">
                <Combine className="h-4 w-4 mr-2" />
                Start Consolidation
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}