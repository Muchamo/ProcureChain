import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  FileText, 
  ShoppingCart, 
  Package, 
  Truck, 
  CreditCard,
  Plus,
  Upload,
  UserPlus,

  BarChart3,
  ChevronRight,
  AlertCircle
} from 'lucide-react';

// Workflow Pipeline Data
const workflowSteps = [
  {
    id: 'pr',
    name: 'Purchase Request',
    icon: FileText,
    total: 45,
    pending: 12,
    completed: 33,
    color: 'hsl(var(--chart-1))'
  },
  {
    id: 'rfq',
    name: 'RFQ/Tender',
    icon: ShoppingCart,
    total: 23,
    pending: 8,
    completed: 15,
    color: 'hsl(var(--chart-2))'
  },
  {
    id: 'po',
    name: 'Purchase Order',
    icon: Package,
    total: 18,
    pending: 5,
    completed: 13,
    color: 'hsl(var(--chart-3))'
  },
  {
    id: 'delivery',
    name: 'Delivery',
    icon: Truck,
    total: 15,
    pending: 7,
    completed: 8,
    color: 'hsl(var(--chart-4))'
  },
  {
    id: 'payment',
    name: 'Payment',
    icon: CreditCard,
    total: 12,
    pending: 3,
    completed: 9,
    color: 'hsl(var(--chart-5))'
  },
];



// Bottleneck alerts
const bottlenecks = [
  {
    stage: 'RFQ Response',
    count: 5,
    avgDelay: '3.2 days',
    severity: 'high'
  },
  {
    stage: 'Approval Workflow',
    count: 8,
    avgDelay: '1.8 days',
    severity: 'medium'
  },
  {
    stage: 'Delivery Confirmation',
    count: 3,
    avgDelay: '2.1 days',
    severity: 'low'
  },
];

export function WorkflowSnapshot() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Procurement Pipeline</CardTitle>
        <CardDescription>Current status of procurement workflows</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Pipeline Visualization */}
          <div className="flex items-center justify-between">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon;
              const completionRate = (step.completed / step.total) * 100;
              
              return (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center space-y-2 flex-1">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                      style={{ backgroundColor: step.color }}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-sm">{step.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {step.completed}/{step.total}
                      </div>
                      <div className="w-16 mt-1">
                        <Progress value={completionRate} className="h-1" />
                      </div>
                      {step.pending > 0 && (
                        <Badge variant="outline" className="text-xs mt-1">
                          {step.pending} pending
                        </Badge>
                      )}
                    </div>
                  </div>
                  {index < workflowSteps.length - 1 && (
                    <ChevronRight className="h-5 w-5 text-muted-foreground mx-2" />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Bottleneck Alerts */}
          <div className="border-t pt-4">
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-orange-500" />
              Process Bottlenecks
            </h4>
            <div className="space-y-2">
              {bottlenecks.map((bottleneck, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <Badge 
                      variant={
                        bottleneck.severity === 'high' ? 'destructive' : 
                        bottleneck.severity === 'medium' ? 'default' : 
                        'secondary'
                      }
                    >
                      {bottleneck.count} items
                    </Badge>
                    <span className="text-sm">{bottleneck.stage}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Avg delay: {bottleneck.avgDelay}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface ActionCenterProps {
  onCreatePrePR?: () => void;
  onCreatePR?: () => void;
  onCreatePO?: () => void;
}

export function ActionCenter({ onCreatePrePR, onCreatePR, onCreatePO }: ActionCenterProps) {
  const handleActionClick = (actionId: string) => {
    switch (actionId) {
      case 'create-pre-pr':
        onCreatePrePR?.();
        break;
      case 'create-pr':
        onCreatePR?.();
        break;
      case 'create-po':
        onCreatePO?.();
        break;
      case 'send-rfq':
        // Add RFQ creation logic here
        break;
      case 'add-supplier':
        // Add supplier registration logic here
        break;
      case 'upload-contract':
        // Add contract upload logic here
        break;
      case 'vendor-evaluation':
        // Add vendor evaluation logic here
        break;
      case 'contract-management':
        // Add contract management logic here
        break;
      default:
        console.log(`Action ${actionId} clicked`);
    }
  };

  // Updated quick actions with form triggers
  const enhancedQuickActions = [
    {
      id: 'create-pre-pr',
      label: 'Create Pra-PR',
      icon: FileText,
      description: 'Pre-purchase request',
      color: 'bg-blue-500'
    },
    {
      id: 'create-pr',
      label: 'Create PR',
      icon: ShoppingCart,
      description: 'Purchase request',
      color: 'bg-green-500'
    },
    {
      id: 'create-po',
      label: 'Create PO',
      icon: Package,
      description: 'Purchase order',
      color: 'bg-purple-500'
    },
    {
      id: 'send-rfq',
      label: 'Send RFQ',
      icon: Upload,
      description: 'Request for quotation',
      color: 'bg-orange-500'
    },
    {
      id: 'add-supplier',
      label: 'Add Supplier',
      icon: UserPlus,
      description: 'Register new vendor',
      color: 'bg-teal-500'
    },
    {
      id: 'vendor-evaluation',
      label: 'Vendor Evaluation',
      icon: BarChart3,
      description: 'Performance review',
      color: 'bg-indigo-500'
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Frequently used procurement functions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {enhancedQuickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.id}
                variant="outline"
                className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-accent"
                onClick={() => handleActionClick(action.id)}
              >
                <div 
                  className={`w-10 h-10 rounded-full ${action.color} flex items-center justify-center text-white`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-center">
                  <div className="font-medium text-sm">{action.label}</div>
                  <div className="text-xs text-muted-foreground">{action.description}</div>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}