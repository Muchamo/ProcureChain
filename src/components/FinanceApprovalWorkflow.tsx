import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Progress } from './ui/progress';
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
  User,
  Shield,
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  FileText,
  Send,
  MessageCircle,
  History,
  Download,
  Eye,
  ThumbsUp,
  ThumbsDown,
  ArrowRight,
  Target,
  Award,
  Scale,
  BookOpen,
  Zap,
  Star,
  Activity,
  Calendar,
  Phone,
  Mail,
  Building2,
  BarChart3
} from 'lucide-react';
import { toast } from 'sonner';

interface ApprovalRequest {
  id: string;
  consolidationId: string;
  submittedBy: string;
  submittedDate: string;
  currentLevel: 'procurement' | 'budget_holder' | 'finance' | 'completed';
  totalSavings: number;
  realSavings: number;
  adminSavings: number;
  itemDetails: {
    itemCode: string;
    itemName: string;
    vendor: string;
    quantity: number;
    originalValue: number;
    consolidatedValue: number;
  };
  departments: string[];
  urgency: 'low' | 'medium' | 'high' | 'critical';
  businessJustification: string;
  
  // Approval History
  approvals: Array<{
    level: 'procurement' | 'budget_holder' | 'finance';
    approver: string;
    decision: 'approved' | 'rejected' | 'revision_requested';
    date: string;
    comments: string;
    attachments?: string[];
  }>;
  
  // Risk Assessment
  riskLevel: 'low' | 'medium' | 'high';
  riskFactors: string[];
  mitigationPlan: string;
  
  // Supporting Documents
  supportingDocuments: string[];
  historicalPriceData: boolean;
  vendorQuotations: boolean;
  complianceCheck: boolean;
}

interface FinanceApprovalWorkflowProps {
  userRole: 'procurement_manager' | 'budget_holder' | 'finance_controller';
  onApprove?: (requestId: string, comments: string) => void;
  onReject?: (requestId: string, reason: string) => void;
  onRequestRevision?: (requestId: string, feedback: string) => void;
}

// Sample approval requests
const sampleApprovalRequests: ApprovalRequest[] = [
  {
    id: 'approval-001',
    consolidationId: 'cons-001',
    submittedBy: 'John Procurement Manager',
    submittedDate: '2024-12-22T09:00:00Z',
    currentLevel: 'budget_holder',
    totalSavings: 11250000,
    realSavings: 8750000,
    adminSavings: 2500000,
    itemDetails: {
      itemCode: 'SUP-OFF-001',
      itemName: 'Office Stationery Package',
      vendor: 'PT Office Supplies Central',
      quantity: 450,
      originalValue: 67500000,
      consolidatedValue: 56250000
    },
    departments: ['Marketing', 'Sales', 'HR'],
    urgency: 'medium',
    businessJustification: 'Consolidation of office supplies across 3 departments to achieve bulk pricing and streamline procurement process. Expected delivery within Q1 2025.',
    approvals: [
      {
        level: 'procurement',
        approver: 'Jane Procurement',
        decision: 'approved',
        date: '2024-12-22T10:30:00Z',
        comments: 'Savings calculation verified. Vendor negotiations completed. Recommend approval for budget validation.'
      }
    ],
    riskLevel: 'low',
    riskFactors: ['Single vendor dependency', 'Bulk storage requirements'],
    mitigationPlan: 'Backup vendor identified. Storage capacity confirmed with warehouse team.',
    supportingDocuments: [
      'historical_price_analysis.pdf',
      'vendor_quotations.pdf',
      'bulk_discount_agreement.pdf'
    ],
    historicalPriceData: true,
    vendorQuotations: true,
    complianceCheck: true
  },
  {
    id: 'approval-002',
    consolidationId: 'cons-002',
    submittedBy: 'Mike Sourcing Manager',
    submittedDate: '2024-12-21T14:00:00Z',
    currentLevel: 'finance',
    totalSavings: 18500000,
    realSavings: 15000000,
    adminSavings: 3500000,
    itemDetails: {
      itemCode: 'IT-LAP-001',
      itemName: 'Business Laptop Standard',
      vendor: 'PT Tech Solutions',
      quantity: 25,
      originalValue: 550000000,
      consolidatedValue: 531500000
    },
    departments: ['IT', 'Operations', 'Finance'],
    urgency: 'high',
    businessJustification: 'Urgent laptop replacement for new employees across multiple departments. Bulk purchase provides significant cost savings.',
    approvals: [
      {
        level: 'procurement',
        approver: 'Jane Procurement',
        decision: 'approved',
        date: '2024-12-21T15:00:00Z',
        comments: 'Technical specifications verified. Vendor relationship excellent. Strong savings opportunity.'
      },
      {
        level: 'budget_holder',
        approver: 'Robert Budget Manager',
        decision: 'approved',
        date: '2024-12-22T08:00:00Z',
        comments: 'Budget allocation confirmed. Savings will contribute to Q1 cost reduction targets.'
      }
    ],
    riskLevel: 'medium',
    riskFactors: ['Technology refresh cycle', 'Market price volatility'],
    mitigationPlan: 'Price protection clause included. Warranty extended to 3 years.',
    supportingDocuments: [
      'technical_specifications.pdf',
      'market_price_comparison.pdf',
      'vendor_agreement.pdf'
    ],
    historicalPriceData: true,
    vendorQuotations: true,
    complianceCheck: true
  }
];

export function FinanceApprovalWorkflow({ 
  userRole = 'finance_controller',
  onApprove,
  onReject,
  onRequestRevision 
}: FinanceApprovalWorkflowProps) {
  const [selectedRequest, setSelectedRequest] = useState<string>('');
  const [showApprovalForm, setShowApprovalForm] = useState(false);
  const [approvalComments, setApprovalComments] = useState('');
  const [approvalDecision, setApprovalDecision] = useState<'approve' | 'reject' | 'revision'>('approve');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (level: string, currentLevel: string) => {
    if (level === currentLevel) {
      return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
    }
    
    // Check if this level is completed
    const levelOrder = ['procurement', 'budget_holder', 'finance', 'completed'];
    const currentIndex = levelOrder.indexOf(currentLevel);
    const levelIndex = levelOrder.indexOf(level);
    
    if (levelIndex < currentIndex || currentLevel === 'completed') {
      return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
    }
    
    return <Badge className="bg-gray-100 text-gray-800">Waiting</Badge>;
  };

  const getUrgencyBadge = (urgency: string) => {
    const config = {
      critical: { label: 'Critical', className: 'bg-red-100 text-red-800' },
      high: { label: 'High', className: 'bg-orange-100 text-orange-800' },
      medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-800' },
      low: { label: 'Low', className: 'bg-blue-100 text-blue-800' }
    };
    
    const { label, className } = config[urgency as keyof typeof config] || config.medium;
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

  const handleApprovalAction = (requestId: string, decision: 'approve' | 'reject' | 'revision') => {
    setSelectedRequest(requestId);
    setApprovalDecision(decision);
    setShowApprovalForm(true);
  };

  const handleSubmitApproval = () => {
    if (!approvalComments.trim()) {
      toast.error('Please provide comments for your decision');
      return;
    }

    const messages = {
      approve: 'Approval submitted successfully',
      reject: 'Rejection submitted with feedback',
      revision: 'Revision request submitted'
    };

    toast.success(messages[approvalDecision]);
    setShowApprovalForm(false);
    setApprovalComments('');
    setSelectedRequest('');

    // Call appropriate handler
    if (approvalDecision === 'approve' && onApprove) {
      onApprove(selectedRequest, approvalComments);
    } else if (approvalDecision === 'reject' && onReject) {
      onReject(selectedRequest, approvalComments);
    } else if (approvalDecision === 'revision' && onRequestRevision) {
      onRequestRevision(selectedRequest, approvalComments);
    }
  };

  const filteredRequests = sampleApprovalRequests.filter(request => {
    // Filter based on user role and current approval level
    switch (userRole) {
      case 'procurement_manager':
        return request.currentLevel === 'procurement';
      case 'budget_holder':
        return request.currentLevel === 'budget_holder';
      case 'finance_controller':
        return request.currentLevel === 'finance';
      default:
        return true;
    }
  });

  const getRoleTitle = (role: string) => {
    const titles = {
      procurement_manager: 'Procurement Manager',
      budget_holder: 'Budget Holder',
      finance_controller: 'Finance Controller'
    };
    return titles[role as keyof typeof titles] || role;
  };

  const getRoleIcon = (role: string) => {
    const icons = {
      procurement_manager: User,
      budget_holder: Shield,
      finance_controller: DollarSign
    };
    const Icon = icons[role as keyof typeof icons] || User;
    return <Icon className="h-5 w-5" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {getRoleIcon(userRole)}
          <div>
            <h2 className="text-xl font-medium">Finance Approval Workflow</h2>
            <p className="text-muted-foreground">
              {getRoleTitle(userRole)} - Review and approve consolidation savings
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-blue-100 text-blue-800">
            {filteredRequests.length} Pending Review
          </Badge>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Approval Queue */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Approvals</CardTitle>
          <CardDescription>
            Consolidation requests requiring your approval at {getRoleTitle(userRole)} level
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Request Details</TableHead>
                <TableHead>Item Information</TableHead>
                <TableHead>Savings Analysis</TableHead>
                <TableHead>Departments</TableHead>
                <TableHead>Risk Assessment</TableHead>
                <TableHead>Urgency</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.map((request) => (
                <TableRow key={request.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{request.consolidationId}</div>
                      <div className="text-sm text-muted-foreground">
                        By: {request.submittedBy}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(request.submittedDate).toLocaleDateString('id-ID')}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{request.itemDetails.itemName}</div>
                      <div className="text-sm text-muted-foreground">{request.itemDetails.itemCode}</div>
                      <div className="text-xs text-muted-foreground">
                        Qty: {request.itemDetails.quantity} | {request.itemDetails.vendor}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium text-green-600">
                        {formatCurrency(request.totalSavings)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Real: {formatCurrency(request.realSavings)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Admin: {formatCurrency(request.adminSavings)}
                      </div>
                      <div className="text-xs text-green-600">
                        {((request.totalSavings / request.itemDetails.originalValue) * 100).toFixed(1)}% savings
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {request.departments.map((dept) => (
                        <Badge key={dept} variant="outline" className="text-xs">
                          {dept}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {getRiskBadge(request.riskLevel)}
                      <div className="text-xs text-muted-foreground">
                        {request.riskFactors.length} factors
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getUrgencyBadge(request.urgency)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedRequest(request.id)}
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleApprovalAction(request.id, 'approve')}
                      >
                        <ThumbsUp className="h-3 w-3" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleApprovalAction(request.id, 'revision')}
                      >
                        <MessageCircle className="h-3 w-3" />
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleApprovalAction(request.id, 'reject')}
                      >
                        <ThumbsDown className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Approval Workflow Status */}
      <div className="grid grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-blue-600" />
              Procurement Manager
            </CardTitle>
            <CardDescription>Initial review and validation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span>Status:</span>
              {getStatusBadge('procurement', 'budget_holder')}
            </div>
            <div className="flex justify-between">
              <span>Average Review Time:</span>
              <span>2.1 hours</span>
            </div>
            <div className="flex justify-between">
              <span>Approval Rate:</span>
              <span className="text-green-600">94%</span>
            </div>
            <Progress value={94} className="h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-purple-600" />
              Budget Holder
            </CardTitle>
            <CardDescription>Budget validation and allocation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span>Status:</span>
              {getStatusBadge('budget_holder', 'finance')}
            </div>
            <div className="flex justify-between">
              <span>Average Review Time:</span>
              <span>1.5 hours</span>
            </div>
            <div className="flex justify-between">
              <span>Approval Rate:</span>
              <span className="text-green-600">91%</span>
            </div>
            <Progress value={91} className="h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              Finance Controller
            </CardTitle>
            <CardDescription>Final financial verification</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span>Status:</span>
              {getStatusBadge('finance', userRole === 'finance_controller' ? 'finance' : 'completed')}
            </div>
            <div className="flex justify-between">
              <span>Average Review Time:</span>
              <span>3.2 hours</span>
            </div>
            <div className="flex justify-between">
              <span>Approval Rate:</span>
              <span className="text-green-600">96%</span>
            </div>
            <Progress value={96} className="h-2" />
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Approval Performance Metrics</CardTitle>
          <CardDescription>Key performance indicators for the approval workflow</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-6">
            <div className="text-center">
              <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-medium">2.3</div>
              <div className="text-sm text-muted-foreground">Avg Days to Approval</div>
              <div className="text-xs text-green-600 mt-1">-0.5 days improvement</div>
            </div>
            <div className="text-center">
              <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-medium">94%</div>
              <div className="text-sm text-muted-foreground">Overall Approval Rate</div>
              <div className="text-xs text-green-600 mt-1">+2% vs last quarter</div>
            </div>
            <div className="text-center">
              <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-medium">97%</div>
              <div className="text-sm text-muted-foreground">On-Time Decisions</div>
              <div className="text-xs text-green-600 mt-1">Within SLA</div>
            </div>
            <div className="text-center">
              <Award className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
              <div className="text-2xl font-medium">{formatCurrency(420000000)}</div>
              <div className="text-sm text-muted-foreground">Approved Savings</div>
              <div className="text-xs text-green-600 mt-1">This Month</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Approval Form Modal */}
      {showApprovalForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {approvalDecision === 'approve' && <ThumbsUp className="h-5 w-5 text-green-600" />}
                {approvalDecision === 'reject' && <ThumbsDown className="h-5 w-5 text-red-600" />}
                {approvalDecision === 'revision' && <MessageCircle className="h-5 w-5 text-orange-600" />}
                {approvalDecision === 'approve' ? 'Approve Request' :
                 approvalDecision === 'reject' ? 'Reject Request' : 'Request Revision'}
              </CardTitle>
              <CardDescription>
                Provide detailed comments for your decision on consolidation request {selectedRequest}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Decision Comments</label>
                <Textarea
                  value={approvalComments}
                  onChange={(e) => setApprovalComments(e.target.value)}
                  placeholder={
                    approvalDecision === 'approve' 
                      ? "Explain why you approve this consolidation and any conditions..."
                      : approvalDecision === 'reject'
                      ? "Explain why you reject this consolidation and what needs to change..."
                      : "Specify what revisions are needed before approval..."
                  }
                  rows={4}
                />
              </div>

              {approvalDecision === 'approve' && (
                <div className="space-y-3">
                  <h4 className="font-medium">Approval Checklist</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Checkbox defaultChecked />
                      <span className="text-sm">Financial calculations verified</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox defaultChecked />
                      <span className="text-sm">Supporting documentation reviewed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox defaultChecked />
                      <span className="text-sm">Risk assessment acceptable</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox defaultChecked />
                      <span className="text-sm">Budget allocation confirmed</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button variant="outline" onClick={() => setShowApprovalForm(false)}>
                  Cancel
                </Button>
                <Button 
                  onClick={handleSubmitApproval}
                  className={
                    approvalDecision === 'approve' 
                      ? 'bg-green-600 hover:bg-green-700'
                      : approvalDecision === 'reject'
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-orange-600 hover:bg-orange-700'
                  }
                >
                  <Send className="h-4 w-4 mr-2" />
                  Submit {approvalDecision === 'approve' ? 'Approval' :
                         approvalDecision === 'reject' ? 'Rejection' : 'Revision Request'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}