import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Brain,
  Sparkles,
  TrendingUp,
  DollarSign,
  ArrowRight,
  Clock,
  X,
  Eye
} from 'lucide-react';

interface AutoDetectNotificationProps {
  detectionResults: {
    totalOpportunities: number;
    totalPotentialSavings: number;
    averageSavingsPercentage: number;
    detectedAt: string;
    topOpportunity?: {
      title: string;
      savings: number;
      category: string;
    };
  };
  onView?: () => void;
  onDismiss?: () => void;
  className?: string;
}

export function AutoDetectNotificationCard({
  detectionResults,
  onView,
  onDismiss,
  className = ""
}: AutoDetectNotificationProps) {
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

  return (
    <Card className={`border-l-4 border-l-blue-500 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div className="relative flex-shrink-0">
              <Brain className="h-8 w-8 text-blue-600" />
              <Sparkles className="h-3 w-3 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-medium text-blue-900">New Auto-Detection Results</h3>
                <Badge className="bg-green-100 text-green-800">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {detectionResults.averageSavingsPercentage}% Avg Savings
                </Badge>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-3">
                <div className="text-center p-2 bg-white/60 rounded-lg">
                  <div className="text-lg font-semibold text-blue-700">{detectionResults.totalOpportunities}</div>
                  <div className="text-xs text-blue-600">Opportunities</div>
                </div>
                <div className="text-center p-2 bg-white/60 rounded-lg">
                  <div className="text-lg font-semibold text-green-700">
                    {formatCurrency(detectionResults.totalPotentialSavings / 1000000)}M
                  </div>
                  <div className="text-xs text-green-600">Potential Savings</div>
                </div>
                <div className="text-center p-2 bg-white/60 rounded-lg">
                  <div className="text-lg font-semibold text-purple-700">{detectionResults.averageSavingsPercentage}%</div>
                  <div className="text-xs text-purple-600">Avg Savings</div>
                </div>
              </div>

              {detectionResults.topOpportunity && (
                <div className="bg-white/60 rounded-lg p-3 mb-3">
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">Top Opportunity: </span>
                    <span className="text-blue-700">{detectionResults.topOpportunity.title}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <DollarSign className="h-3 w-3 text-green-600" />
                    <span className="text-sm font-medium text-green-700">
                      {formatCurrency(detectionResults.topOpportunity.savings)} potential savings
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {detectionResults.topOpportunity.category}
                    </Badge>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>Detected {formatTimeAgo(detectionResults.detectedAt)}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-2 ml-4">
            <Button size="sm" onClick={onView} className="whitespace-nowrap">
              <Eye className="h-3 w-3 mr-1" />
              View All
            </Button>
            {onDismiss && (
              <Button variant="outline" size="sm" onClick={onDismiss}>
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}