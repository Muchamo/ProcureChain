import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  status: 'good' | 'warning' | 'critical';
  unit?: string;
}

function KPICard({ title, value, change, trend, status, unit = '' }: KPICardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4" />;
      case 'down':
        return <TrendingDown className="h-4 w-4" />;
      default:
        return <Minus className="h-4 w-4" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const getTrendColor = () => {
    if (trend === 'up' && (title.includes('Rate') || title.includes('Score') || title.includes('Savings'))) {
      return 'text-green-600';
    } else if (trend === 'down' && (title.includes('Time') || title.includes('Defect'))) {
      return 'text-green-600';
    } else if (trend === 'up' && (title.includes('Time') || title.includes('Defect'))) {
      return 'text-red-600';
    } else if (trend === 'down' && (title.includes('Rate') || title.includes('Score'))) {
      return 'text-red-600';
    }
    return 'text-muted-foreground';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm">{title}</CardTitle>
        <Badge className={getStatusColor()}>
          {status === 'good' ? 'Good' : status === 'warning' ? 'Warning' : 'Critical'}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-medium">
              {value}
              {unit && <span className="text-sm text-muted-foreground ml-1">{unit}</span>}
            </div>
            <div className={`flex items-center gap-1 text-sm ${getTrendColor()}`}>
              {getTrendIcon()}
              <span>{change > 0 ? '+' : ''}{change}%</span>
              <span className="text-muted-foreground">vs last month</span>
            </div>
          </div>
          <div className="w-16 h-10 bg-muted/50 rounded flex items-end justify-center gap-1">
            {/* Mini trend visualization */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`w-1 bg-chart-1 rounded-sm ${
                  trend === 'up' 
                    ? `h-${Math.min(2 + i, 8)}` 
                    : trend === 'down' 
                    ? `h-${Math.max(8 - i, 2)}` 
                    : 'h-4'
                }`}
                style={{
                  height: trend === 'up' 
                    ? `${Math.min(20 + i * 2, 40)}px` 
                    : trend === 'down' 
                    ? `${Math.max(40 - i * 2, 10)}px` 
                    : '20px'
                }}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function KPICards() {
  const kpiData = [
    {
      title: 'Compliance Rate',
      value: '94.2',
      unit: '%',
      change: 2.1,
      trend: 'up' as const,
      status: 'good' as const,
    },
    {
      title: 'PO Cycle Time',
      value: '3.2',
      unit: 'days',
      change: -0.8,
      trend: 'down' as const,
      status: 'good' as const,
    },
    {
      title: 'Supplier Quality Score',
      value: '4.3',
      unit: '/5',
      change: 0.2,
      trend: 'up' as const,
      status: 'good' as const,
    },
    {
      title: 'On-Time Delivery Rate',
      value: '87.5',
      unit: '%',
      change: -1.2,
      trend: 'down' as const,
      status: 'warning' as const,
    },
    {
      title: 'Cost Savings (YTD)',
      value: '$2.3M',
      change: 15.7,
      trend: 'up' as const,
      status: 'good' as const,
    },
    {
      title: 'Contract Utilization',
      value: '78.9',
      unit: '%',
      change: 3.4,
      trend: 'up' as const,
      status: 'warning' as const,
    },
    {
      title: 'Defect Rate',
      value: '2.1',
      unit: '%',
      change: 0.3,
      trend: 'up' as const,
      status: 'critical' as const,
    },
    {
      title: 'SLA Adherence',
      value: '91.7',
      unit: '%',
      change: -0.5,
      trend: 'down' as const,
      status: 'warning' as const,
    },
    {
      title: 'e-Invoice Matching',
      value: '96.8',
      unit: '%',
      change: 1.8,
      trend: 'up' as const,
      status: 'good' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {kpiData.map((kpi, index) => (
        <KPICard key={index} {...kpi} />
      ))}
    </div>
  );
}