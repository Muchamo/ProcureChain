import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Target,
  Award,
  Calendar,
  CheckCircle,
  Clock,
  AlertTriangle,
  Eye,
  Download,
  RefreshCw,
  Zap,
  Sparkles,
  BarChart3,
  PieChart,
  Activity,
  Star
} from 'lucide-react';

interface RealSavingsData {
  totalConfirmedSavings: number;
  monthlyTarget: number;
  ytdSavings: number;
  annualTarget: number;
  averageSavingsRate: number;
  totalConsolidations: number;
  pendingVerification: number;
  thisMonthSavings: number;
  lastMonthSavings: number;
  savingsGrowth: number;
  topCategory: string;
  topVendor: string;
}

interface RealSavingsWidgetProps {
  data?: RealSavingsData;
  compact?: boolean;
  onViewDetails?: () => void;
  onGenerateReport?: () => void;
}

const defaultSavingsData: RealSavingsData = {
  totalConfirmedSavings: 420000000,
  monthlyTarget: 50000000,
  ytdSavings: 3850000000,
  annualTarget: 5000000000,
  averageSavingsRate: 15.8,
  totalConsolidations: 18,
  pendingVerification: 45000000,
  thisMonthSavings: 42000000,
  lastMonthSavings: 38000000,
  savingsGrowth: 10.5,
  topCategory: 'Office Supplies',
  topVendor: 'PT Office Supplies Central'
};

export function RealSavingsWidget({ 
  data = defaultSavingsData, 
  compact = false,
  onViewDetails,
  onGenerateReport 
}: RealSavingsWidgetProps) {
  const [timeframe, setTimeframe] = useState<'month' | 'quarter' | 'ytd' | 'annual'>('month');

  const formatCurrency = (amount: number) => {
    if (amount >= 1000000000) {
      return `${(amount / 1000000000).toFixed(1)}B`;
    } else if (amount >= 1000000) {
      return `${(amount / 1000000).toFixed(1)}M`;
    }
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const monthlyProgress = calculateProgress(data.thisMonthSavings, data.monthlyTarget);
  const annualProgress = calculateProgress(data.ytdSavings, data.annualTarget);

  if (compact) {
    return (
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-lg font-medium text-green-900">
                  {formatCurrency(data.totalConfirmedSavings)}
                </div>
                <div className="text-sm text-green-700">Confirmed Savings</div>
                <div className="text-xs text-green-600">
                  +{data.savingsGrowth}% vs last month
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Target Progress</div>
              <div className="text-lg font-medium">{monthlyProgress.toFixed(0)}%</div>
              <Progress value={monthlyProgress} className="w-20 h-2 mt-1" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border-green-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <CardTitle className="text-lg text-green-900">Real Savings Dashboard</CardTitle>
              <CardDescription className="text-green-700">
                Consolidated procurement savings with Finance validation
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-100 text-green-800">
              <Zap className="h-3 w-3 mr-1" />
              Live Data
            </Badge>
            <Button variant="outline" size="sm" onClick={onGenerateReport}>
              <Download className="h-3 w-3 mr-1" />
              Report
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Main Metrics */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-4 rounded-lg bg-white/50 border border-green-200">
            <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-medium text-green-900">
              {formatCurrency(data.totalConfirmedSavings)}
            </div>
            <div className="text-sm text-green-700">Total Confirmed</div>
            <div className="text-xs text-green-600 mt-1">This Month</div>
          </div>
          
          <div className="text-center p-4 rounded-lg bg-white/50 border border-blue-200">
            <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-medium text-blue-900">{data.averageSavingsRate}%</div>
            <div className="text-sm text-blue-700">Avg Savings Rate</div>
            <div className="text-xs text-blue-600 mt-1">vs Market Price</div>
          </div>
          
          <div className="text-center p-4 rounded-lg bg-white/50 border border-purple-200">
            <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-medium text-purple-900">{annualProgress.toFixed(0)}%</div>
            <div className="text-sm text-purple-700">Annual Target</div>
            <div className="text-xs text-purple-600 mt-1">
              {formatCurrency(data.ytdSavings)} / {formatCurrency(data.annualTarget)}
            </div>
          </div>
          
          <div className="text-center p-4 rounded-lg bg-white/50 border border-orange-200">
            <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-medium text-orange-900">
              {formatCurrency(data.pendingVerification)}
            </div>
            <div className="text-sm text-orange-700">Pending Verification</div>
            <div className="text-xs text-orange-600 mt-1">Finance Review</div>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Monthly Target Progress</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {formatCurrency(data.thisMonthSavings)} / {formatCurrency(data.monthlyTarget)}
              </span>
            </div>
            <Progress value={monthlyProgress} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>0</span>
              <span className={monthlyProgress >= 100 ? 'text-green-600' : 'text-orange-600'}>
                {monthlyProgress.toFixed(0)}%
              </span>
              <span>{formatCurrency(data.monthlyTarget)}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-medium">Annual Target Progress</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {formatCurrency(data.ytdSavings)} / {formatCurrency(data.annualTarget)}
              </span>
            </div>
            <Progress value={annualProgress} className="h-3" />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>0</span>
              <span className={annualProgress >= 80 ? 'text-green-600' : annualProgress >= 60 ? 'text-yellow-600' : 'text-red-600'}>
                {annualProgress.toFixed(0)}%
              </span>
              <span>{formatCurrency(data.annualTarget)}</span>
            </div>
          </div>
        </div>

        {/* Performance Highlights */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-white/50 border border-green-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-green-900">This Month Performance</h4>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Current Month:</span>
                <span className="font-medium text-green-600">{formatCurrency(data.thisMonthSavings)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Last Month:</span>
                <span className="font-medium">{formatCurrency(data.lastMonthSavings)}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="text-sm text-muted-foreground">Growth:</span>
                <Badge className="bg-green-100 text-green-800">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +{data.savingsGrowth}%
                </Badge>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-white/50 border border-blue-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-blue-900">Key Metrics</h4>
              <BarChart3 className="h-4 w-4 text-blue-600" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Consolidations:</span>
                <span className="font-medium">{data.totalConsolidations}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Top Category:</span>
                <span className="font-medium text-blue-600">{data.topCategory}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="text-sm text-muted-foreground">Top Vendor:</span>
                <span className="font-medium text-blue-600 text-xs">{data.topVendor}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="flex items-center justify-between p-4 rounded-lg bg-white/50 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <div className="text-sm font-medium">Finance Validated</div>
                <div className="text-xs text-muted-foreground">{formatCurrency(data.totalConfirmedSavings)}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-orange-600" />
              <div>
                <div className="text-sm font-medium">Pending Review</div>
                <div className="text-xs text-muted-foreground">{formatCurrency(data.pendingVerification)}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-600" />
              <div>
                <div className="text-sm font-medium">Active Projects</div>
                <div className="text-xs text-muted-foreground">5 in progress</div>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onViewDetails}>
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
            <Button size="sm" className="bg-green-600 hover:bg-green-700">
              <RefreshCw className="h-3 w-3 mr-1" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
            <Star className="h-3 w-3 mr-1" />
            Top Performer
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">
            <PieChart className="h-3 w-3 mr-1" />
            Analytics
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-purple-50">
            <Award className="h-3 w-3 mr-1" />
            Achievements
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}