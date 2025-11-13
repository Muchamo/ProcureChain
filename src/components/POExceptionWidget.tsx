import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  AlertTriangle,
  XCircle,
  Clock,
  CheckCircle,
  TrendingUp,
  Eye,
  ArrowRight,
  Zap,
  Shield,
  DollarSign,
  Package,
  RefreshCw,
  Bell,
  AlertCircle
} from 'lucide-react';

interface POException {
  id: string;
  poNumber: string;
  vendor: string;
  problemType: 'quantity_mismatch' | 'quality_reject' | 'invoice_dispute' | 'delivery_delay' | 'specification_issue';
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in_progress' | 'resolved';
  detectedDate: string;
  estimatedImpact: number;
  description: string;
}

interface POExceptionWidgetProps {
  compact?: boolean;
  onNavigateToMonitoring?: () => void;
  onRefresh?: () => void;
}

// Sample PO exceptions data
const sampleExceptions: POException[] = [
  {
    id: 'exc-001',
    poNumber: 'PO-09812',
    vendor: 'PT Mekar Abadi',
    problemType: 'quality_reject',
    severity: 'high',
    status: 'in_progress',
    detectedDate: '2025-07-10',
    estimatedImpact: 120000000,
    description: '120 unit dari 1.000 dikembalikan karena kualitas cat mengelupas'
  },
  {
    id: 'exc-002',
    poNumber: 'PO-09833',
    vendor: 'PT Sinar Paku',
    problemType: 'quantity_mismatch',
    severity: 'medium',
    status: 'pending',
    detectedDate: '2025-07-15',
    estimatedImpact: 5000000,
    description: 'Terkirim 480 pcs, PO seharusnya 500 pcs'
  },
  {
    id: 'exc-003',
    poNumber: 'PO-09845',
    vendor: 'PT Logistik Express',
    problemType: 'delivery_delay',
    severity: 'medium',
    status: 'in_progress',
    detectedDate: '2025-07-18',
    estimatedImpact: 15000000,
    description: 'Pengiriman terlambat 5 hari dari jadwal'
  },
  {
    id: 'exc-004',
    poNumber: 'PO-09821',
    vendor: 'PT Material Prima',
    problemType: 'invoice_dispute',
    severity: 'high',
    status: 'pending',
    detectedDate: '2025-07-12',
    estimatedImpact: 85000000,
    description: 'Selisih harga invoice 15% dari PO'
  }
];

export function POExceptionWidget({ 
  compact = false, 
  onNavigateToMonitoring,
  onRefresh 
}: POExceptionWidgetProps) {
  const [lastRefresh, setLastRefresh] = useState(new Date());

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

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-orange-600 bg-orange-50';
      case 'low': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'in_progress': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved': return CheckCircle;
      case 'in_progress': return Clock;
      case 'pending': return AlertTriangle;
      default: return AlertCircle;
    }
  };

  const getProblemTypeIcon = (type: string) => {
    switch (type) {
      case 'quality_reject': return XCircle;
      case 'quantity_mismatch': return Package;
      case 'invoice_dispute': return DollarSign;
      case 'delivery_delay': return Clock;
      case 'specification_issue': return Shield;
      default: return AlertTriangle;
    }
  };

  const getProblemTypeLabel = (type: string) => {
    const labels = {
      quality_reject: 'Quality Reject',
      quantity_mismatch: 'Quantity Mismatch',
      invoice_dispute: 'Invoice Dispute',
      delivery_delay: 'Delivery Delay',
      specification_issue: 'Specification Issue'
    };
    return labels[type as keyof typeof labels] || type;
  };

  // Calculate statistics
  const totalExceptions = sampleExceptions.length;
  const criticalCount = sampleExceptions.filter(e => e.severity === 'critical').length;
  const highCount = sampleExceptions.filter(e => e.severity === 'high').length;
  const pendingCount = sampleExceptions.filter(e => e.status === 'pending').length;
  const inProgressCount = sampleExceptions.filter(e => e.status === 'in_progress').length;
  const resolvedCount = sampleExceptions.filter(e => e.status === 'resolved').length;
  const totalImpact = sampleExceptions.reduce((sum, e) => sum + e.estimatedImpact, 0);

  const handleNavigate = () => {
    if (onNavigateToMonitoring) {
      onNavigateToMonitoring();
    }
  };

  const handleRefresh = () => {
    setLastRefresh(new Date());
    if (onRefresh) {
      onRefresh();
    }
  };

  if (compact) {
    return (
      <Card className="border-l-4 border-l-red-500 bg-gradient-to-r from-red-50/50 to-orange-50/50 cursor-pointer hover:shadow-md transition-shadow" onClick={handleNavigate}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <AlertTriangle className="h-8 w-8 text-red-600" />
                {totalExceptions > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 bg-red-600 text-white text-xs flex items-center justify-center">
                    {totalExceptions}
                  </Badge>
                )}
              </div>
              <div>
                <div className="font-medium text-red-900">
                  {totalExceptions} PO Bermasalah
                </div>
                <div className="text-sm text-red-700">
                  {pendingCount} pending • {inProgressCount} in progress
                </div>
                <div className="text-xs text-red-600">
                  Impact: {formatCurrency(totalImpact)}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex flex-col gap-1">
                {criticalCount > 0 && (
                  <Badge className="bg-red-100 text-red-800 text-xs">
                    {criticalCount} Critical
                  </Badge>
                )}
                {highCount > 0 && (
                  <Badge className="bg-orange-100 text-orange-800 text-xs">
                    {highCount} High
                  </Badge>
                )}
              </div>
              <ArrowRight className="h-4 w-4 text-red-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-l-4 border-l-red-500">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center relative">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              {totalExceptions > 0 && (
                <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 bg-red-600 text-white text-xs flex items-center justify-center">
                  {totalExceptions}
                </Badge>
              )}
            </div>
            <div>
              <CardTitle className="text-lg text-red-900">PO Bermasalah Hari Ini</CardTitle>
              <CardDescription className="text-red-700">
                Klik untuk lihat akar masalah & progress penanganan
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-red-100 text-red-800">
              <Bell className="h-3 w-3 mr-1" />
              {totalExceptions} Active
            </Badge>
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              <RefreshCw className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Summary Metrics */}
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center p-3 rounded-lg bg-red-50 border border-red-200">
            <AlertTriangle className="h-6 w-6 text-red-600 mx-auto mb-1" />
            <div className="text-xl font-medium text-red-900">{totalExceptions}</div>
            <div className="text-xs text-red-700">Total Issues</div>
          </div>
          
          <div className="text-center p-3 rounded-lg bg-orange-50 border border-orange-200">
            <Clock className="h-6 w-6 text-orange-600 mx-auto mb-1" />
            <div className="text-xl font-medium text-orange-900">{pendingCount}</div>
            <div className="text-xs text-orange-700">Pending Action</div>
          </div>
          
          <div className="text-center p-3 rounded-lg bg-blue-50 border border-blue-200">
            <Zap className="h-6 w-6 text-blue-600 mx-auto mb-1" />
            <div className="text-xl font-medium text-blue-900">{inProgressCount}</div>
            <div className="text-xs text-blue-700">In Progress</div>
          </div>
          
          <div className="text-center p-3 rounded-lg bg-gray-50 border border-gray-200">
            <DollarSign className="h-6 w-6 text-gray-600 mx-auto mb-1" />
            <div className="text-xl font-medium text-gray-900">{formatCurrency(totalImpact)}</div>
            <div className="text-xs text-gray-700">Est. Impact</div>
          </div>
        </div>

        {/* Problem Breakdown */}
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Recent Problems</h4>
          <div className="space-y-2">
            {sampleExceptions.slice(0, 3).map((exception) => {
              const StatusIcon = getStatusIcon(exception.status);
              const ProblemIcon = getProblemTypeIcon(exception.problemType);
              
              return (
                <div key={exception.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getSeverityColor(exception.severity)}`}>
                      <ProblemIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{exception.poNumber}</div>
                      <div className="text-xs text-muted-foreground">{exception.vendor}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={`text-xs ${getStatusColor(exception.status)}`}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {exception.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="text-xs text-muted-foreground">
            Last updated: {lastRefresh.toLocaleTimeString('id-ID')}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Eye className="h-3 w-3 mr-1" />
              Quick View
            </Button>
            <Button size="sm" className="bg-red-600 hover:bg-red-700" onClick={handleNavigate}>
              <ArrowRight className="h-3 w-3 mr-1" />
              Full Monitoring
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}