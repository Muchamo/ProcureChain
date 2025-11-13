import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Sparkles,
  Brain,
  TrendingUp,
  DollarSign,
  Package,
  Building2,
  Users,
  ArrowRight,
  Eye,
  CheckCircle,
  Clock,
  Target,
  Zap,
  BarChart3,
  X,
  RefreshCw,
  Download,
  Filter,
  Star,
  Award
} from 'lucide-react';

// Types for Auto-Detect Results
interface DetectedOpportunity {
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
}

interface AutoDetectResults {
  detectionId: string;
  detectedAt: string;
  totalOpportunities: number;
  totalPotentialSavings: number;
  averageSavingsPercentage: number;
  averageCompatibilityScore: number;
  opportunities: DetectedOpportunity[];
  detectionDuration: number; // in seconds
  categoriesAnalyzed: string[];
  departmentsAnalyzed: string[];
}

interface AutoDetectResultsWidgetProps {
  results?: AutoDetectResults | null;
  onViewOpportunity?: (opportunityId: string) => void;
  onNavigateToConsolidation?: () => void;
  onDismiss?: () => void;
  compact?: boolean;
}

// Sample data for demonstration - Enhanced with more detailed opportunities
const sampleAutoDetectResults: AutoDetectResults = {
  detectionId: 'detect-20241222-001',
  detectedAt: '2024-12-22T10:30:00Z',
  totalOpportunities: 5,
  totalPotentialSavings: 67500000,
  averageSavingsPercentage: 14.8,
  averageCompatibilityScore: 87,
  detectionDuration: 4.2,
  categoriesAnalyzed: ['IT Equipment', 'Office Supplies', 'Facility Management', 'Office Furniture'],
  departmentsAnalyzed: ['Sales', 'R&D', 'Operations', 'Finance', 'HR', 'Marketing'],
  opportunities: [
    {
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
      priority: 'high'
    },
    {
      id: 'opp-002',
      title: 'IT Accessories Consolidation - Q2 2024',
      category: 'IT Equipment',
      itemName: 'USB Accessories Package',
      itemCode: 'ACC-IT-001',
      consolidatedQuantity: 200,
      unit: 'Sets',
      estimatedSavings: 20000000,
      savingsPercentage: 18.2,
      compatibilityScore: 89,
      riskLevel: 'low',
      recommendedVendor: 'PT Tech Accessories',
      departmentsInvolved: ['R&D', 'Operations', 'Sales'],
      detectedAt: '2024-12-22T10:30:25Z',
      priority: 'high'
    },
    {
      id: 'opp-003',
      title: 'Cleaning Supplies Consolidation - Q2 2024',
      category: 'Facility Management',
      itemName: 'Janitorial Supplies Package',
      itemCode: 'CLN-SUP-001',
      consolidatedQuantity: 100,
      unit: 'Packages',
      estimatedSavings: 15000000,
      savingsPercentage: 15.0,
      compatibilityScore: 75,
      riskLevel: 'medium',
      recommendedVendor: 'PT Cleaning Solutions',
      departmentsInvolved: ['Operations', 'Facility Management'],
      detectedAt: '2024-12-22T10:30:35Z',
      priority: 'medium'
    },
    {
      id: 'opp-004',
      title: 'Office Furniture Bulk Order - Q2 2024',
      category: 'Office Furniture',
      itemName: 'Office Desk Package',
      itemCode: 'DESK-OFF-001',
      consolidatedQuantity: 25,
      unit: 'Units',
      estimatedSavings: 12000000,
      savingsPercentage: 12.5,
      compatibilityScore: 85,
      riskLevel: 'low',
      recommendedVendor: 'PT Office Furniture Pro',
      departmentsInvolved: ['HR', 'Operations'],
      detectedAt: '2024-12-22T10:30:45Z',
      priority: 'medium'
    },
    {
      id: 'opp-005',
      title: 'Printing Supplies Consolidation - Q2 2024',
      category: 'Office Supplies',
      itemName: 'Printer Toner & Paper Bundle',
      itemCode: 'PRT-SUP-001',
      consolidatedQuantity: 150,
      unit: 'Sets',
      estimatedSavings: 8000000,
      savingsPercentage: 10.8,
      compatibilityScore: 82,
      riskLevel: 'low',
      recommendedVendor: 'PT Printing Solutions',
      departmentsInvolved: ['All Departments'],
      detectedAt: '2024-12-22T10:30:55Z',
      priority: 'low'
    }
  ]
};

export function AutoDetectResultsWidget({ 
  results = sampleAutoDetectResults,
  onViewOpportunity,
  onNavigateToConsolidation,
  onDismiss,
  compact = false 
}: AutoDetectResultsWidgetProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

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

  const handleViewOpportunity = (opportunityId: string) => {
    if (onViewOpportunity) {
      onViewOpportunity(opportunityId);
    }
  };

  const handleNavigateToConsolidation = () => {
    if (onNavigateToConsolidation) {
      onNavigateToConsolidation();
    }
  };

  const handleDismiss = () => {
    setIsVisible(false);
    if (onDismiss) {
      onDismiss();
    }
  };

  const filteredOpportunities = results ? 
    (selectedCategory === 'all' ? 
      results.opportunities : 
      results.opportunities.filter(opp => opp.category === selectedCategory)
    ) : [];

  if (!results || !isVisible) {
    return null;
  }

  if (compact) {
    return (
      <Card className="border-l-4 border-l-blue-500 bg-gradient-to-r from-blue-50/50 to-purple-50/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Brain className="h-8 w-8 text-blue-600" />
                <Sparkles className="h-3 w-3 text-yellow-500 absolute -top-1 -right-1" />
              </div>
              <div>
                <div className="font-medium">Auto-Detection Complete!</div>
                <div className="text-sm text-muted-foreground">
                  Found {results.totalOpportunities} opportunities • {formatCurrency(results.totalPotentialSavings)} potential savings
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={handleNavigateToConsolidation}>
                <Eye className="h-3 w-3 mr-1" />
                View All
              </Button>
              <Button variant="outline" size="sm" onClick={handleDismiss}>
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-l-4 border-l-blue-500">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Brain className="h-8 w-8 text-blue-600" />
              <Sparkles className="h-4 w-4 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-600" />
                AI Auto-Detection Results
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Completed
                </Badge>
              </CardTitle>
              <CardDescription>
                Detection completed {formatTimeAgo(results.detectedAt)} • 
                Analysis took {results.detectionDuration}s • 
                {results.categoriesAnalyzed.length} categories analyzed
              </CardDescription>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-3 w-3 mr-1" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-3 w-3 mr-1" />
              Re-analyze
            </Button>
            <Button variant="outline" size="sm" onClick={handleDismiss}>
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Summary Statistics */}
        <div className="grid grid-cols-4 gap-4">
          <Card className="bg-blue-50/50 border-blue-200">
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-medium text-blue-900">{results.totalOpportunities}</div>
              <div className="text-sm text-blue-700">Opportunities Found</div>
            </CardContent>
          </Card>
          
          <Card className="bg-green-50/50 border-green-200">
            <CardContent className="p-4 text-center">
              <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-medium text-green-900">
                {formatCurrency(results.totalPotentialSavings / 1000000)}M
              </div>
              <div className="text-sm text-green-700">Total Potential Savings</div>
            </CardContent>
          </Card>
          
          <Card className="bg-purple-50/50 border-purple-200">
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-medium text-purple-900">{results.averageSavingsPercentage}%</div>
              <div className="text-sm text-purple-700">Avg Savings Rate</div>
            </CardContent>
          </Card>
          
          <Card className="bg-orange-50/50 border-orange-200">
            <CardContent className="p-4 text-center">
              <Award className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-medium text-orange-900">{results.averageCompatibilityScore}%</div>
              <div className="text-sm text-orange-700">Avg Compatibility</div>
            </CardContent>
          </Card>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filter by category:</span>
          <div className="flex gap-2">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
            >
              All ({results.opportunities.length})
            </Button>
            {[...new Set(results.opportunities.map(opp => opp.category))].map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category} ({results.opportunities.filter(opp => opp.category === category).length})
              </Button>
            ))}
          </div>
        </div>

        {/* Opportunities List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Detected Opportunities</h3>
            <Button onClick={handleNavigateToConsolidation}>
              <ArrowRight className="h-4 w-4 mr-2" />
              View in PR Consolidation
            </Button>
          </div>

          <div className="grid gap-4">
            {filteredOpportunities.map((opportunity) => (
              <Card key={opportunity.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{opportunity.title}</h4>
                        {getPriorityBadge(opportunity.priority)}
                        {getRiskBadge(opportunity.riskLevel)}
                        <Badge className="bg-blue-100 text-blue-800">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Auto-Detected
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-6 gap-4 text-sm mb-3">
                        <div>
                          <span className="text-muted-foreground">Item:</span>
                          <div className="font-medium">{opportunity.itemName}</div>
                          <div className="text-xs text-muted-foreground">{opportunity.itemCode}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Quantity:</span>
                          <div className="font-medium">{opportunity.consolidatedQuantity} {opportunity.unit}</div>
                          <div className="text-xs text-muted-foreground">{opportunity.category}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Potential Savings:</span>
                          <div className="font-medium text-green-600">{formatCurrency(opportunity.estimatedSavings)}</div>
                          <div className="text-xs text-green-600">{opportunity.savingsPercentage}% reduction</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Compatibility:</span>
                          <div className="font-medium">{opportunity.compatibilityScore}%</div>
                          <div className="text-xs text-muted-foreground">Match Score</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Vendor:</span>
                          <div className="font-medium">{opportunity.recommendedVendor}</div>
                          <div className="text-xs text-muted-foreground">Recommended</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Departments:</span>
                          <div className="font-medium">{opportunity.departmentsInvolved.length}</div>
                          <div className="text-xs text-muted-foreground">Involved</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          Detected {formatTimeAgo(opportunity.detectedAt)}
                        </span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">
                          Departments: {opportunity.departmentsInvolved.join(', ')}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleViewOpportunity(opportunity.id)}
                        className="hover:bg-blue-50 hover:border-blue-200"
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Package className="h-3 w-3 mr-1" />
                        Start Consolidation
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              <BarChart3 className="h-4 w-4 inline mr-1" />
              Analysis covered {results.departmentsAnalyzed.length} departments and {results.categoriesAnalyzed.length} categories
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Star className="h-4 w-4 mr-2" />
                Save Analysis
              </Button>
              <Button onClick={handleNavigateToConsolidation}>
                <ArrowRight className="h-4 w-4 mr-2" />
                Go to PR Consolidation
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}