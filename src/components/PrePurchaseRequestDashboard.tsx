import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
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
  LineChart,
  Line
} from 'recharts';
import { 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Edit, 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle, 
  Users, 
  Download, 
  Upload, 
  Send, 
  Copy,
  DollarSign,
  TrendingUp,
  Calendar,
  User,
  Building2,
  Package,
  X,
  Truck,
  Factory,
  Beaker,
  ShoppingCart,
  Calculator,
  Wrench,
  BarChart3,
  Target,
  Briefcase
} from 'lucide-react';

// Types for Pra-Purchase Request
interface PrePRItem {
  id: string;
  description: string;
  specification: string;
  quantity: number;
  unit: string;
  estimatedPrice: number;
  totalEstimate: number;
  category: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  supplier?: string;
}

interface PrePurchaseRequest {
  id: string;
  prePRNumber: string;
  title: string;
  description: string;
  requestedBy: string;
  department: string;
  division: string;
  costCenter: string;
  requestDate: string;
  requiredDate: string;
  status: 'draft' | 'pending_approval' | 'approved' | 'rejected' | 'cancelled' | 'converted_to_pr';
  priority: 'low' | 'medium' | 'high' | 'critical';
  totalValue: number;
  currency: string;
  budgetCode: string;
  justification: string;
  businessCase: string;
  items: PrePRItem[];
  approvedBy?: string;
  approvalDate?: string;
  rejectedBy?: string;
  rejectedDate?: string;
  rejectionReason?: string;
  attachments: string[];
  createdBy: string;
  lastModifiedBy: string;
  lastModifiedDate: string;
  convertedToPR?: string;
  conversionDate?: string;
}

// Division-based data structure
interface DivisionData {
  division: string;
  icon: any;
  prePRCount: number;
  prCount: number;
  poCount: number;
  totalValue: number;
  pendingApprovals: number;
  completionRate: number;
}

// Sample Division Data
const divisionData: DivisionData[] = [
  {
    division: 'Sales',
    icon: Target,
    prePRCount: 12,
    prCount: 8,
    poCount: 5,
    totalValue: 2400000000,
    pendingApprovals: 3,
    completionRate: 75
  },
  {
    division: 'Marketing',
    icon: Briefcase,
    prePRCount: 8,
    prCount: 6,
    poCount: 4,
    totalValue: 1800000000,
    pendingApprovals: 2,
    completionRate: 80
  },
  {
    division: 'R&D',
    icon: Beaker,
    prePRCount: 15,
    prCount: 10,
    poCount: 7,
    totalValue: 4500000000,
    pendingApprovals: 5,
    completionRate: 70
  },
  {
    division: 'HRD',
    icon: Users,
    prePRCount: 6,
    prCount: 4,
    poCount: 3,
    totalValue: 950000000,
    pendingApprovals: 1,
    completionRate: 85
  },
  {
    division: 'Operations',
    icon: Factory,
    prePRCount: 25,
    prCount: 18,
    poCount: 12,
    totalValue: 8200000000,
    pendingApprovals: 7,
    completionRate: 72
  },
  {
    division: 'Maintenance',
    icon: Wrench,
    prePRCount: 18,
    prCount: 14,
    poCount: 10,
    totalValue: 3600000000,
    pendingApprovals: 4,
    completionRate: 78
  },
  {
    division: 'Quality Management',
    icon: CheckCircle,
    prePRCount: 10,
    prCount: 7,
    poCount: 5,
    totalValue: 2100000000,
    pendingApprovals: 3,
    completionRate: 80
  },
  {
    division: 'Supply Chains',
    icon: Truck,
    prePRCount: 20,
    prCount: 15,
    poCount: 11,
    totalValue: 5800000000,
    pendingApprovals: 5,
    completionRate: 75
  },
  {
    division: 'Finance',
    icon: Calculator,
    prePRCount: 9,
    prCount: 6,
    poCount: 4,
    totalValue: 1650000000,
    pendingApprovals: 2,
    completionRate: 82
  }
];

// Sample Pra-Purchase Request Data
const samplePrePRs: PrePurchaseRequest[] = [
  // Pending Approval
  {
    id: 'prepr-001',
    prePRNumber: 'PRE-PR-2024-001',
    title: 'Sales Team Laptop Upgrade Program',
    description: 'Upgrade laptops for sales team to improve mobility and performance',
    requestedBy: 'Amanda Wilson',
    department: 'Sales Department',
    division: 'Sales',
    costCenter: 'CC-SALES-2024',
    requestDate: '2024-02-25',
    requiredDate: '2024-03-15',
    status: 'pending_approval',
    priority: 'high',
    totalValue: 450000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-SALES-2024-001',
    justification: 'Current laptops are 4+ years old and causing productivity issues. Sales team needs reliable equipment for client presentations and remote work.',
    businessCase: 'Expected to improve sales team productivity by 25% and reduce technical support costs by 40%. ROI projected within 18 months.',
    items: [
      {
        id: 'item-1',
        description: 'Business Laptop - High Performance',
        specification: 'Intel i7, 16GB RAM, 512GB SSD, 14" display',
        quantity: 15,
        unit: 'units',
        estimatedPrice: 22000000,
        totalEstimate: 330000000,
        category: 'IT Equipment',
        urgency: 'high',
        supplier: 'PT Technology Solutions'
      },
      {
        id: 'item-2',
        description: 'Laptop Carrying Cases',
        specification: 'Professional leather portfolio case',
        quantity: 15,
        unit: 'units',
        estimatedPrice: 850000,
        totalEstimate: 12750000,
        category: 'Accessories',
        urgency: 'medium'
      },
      {
        id: 'item-3',
        description: 'Extended Warranty',
        specification: '3-year comprehensive warranty',
        quantity: 15,
        unit: 'units',
        estimatedPrice: 2500000,
        totalEstimate: 37500000,
        category: 'Service',
        urgency: 'low'
      }
    ],
    attachments: ['sales_team_requirements.pdf', 'budget_justification.xlsx', 'vendor_quotations.pdf'],
    createdBy: 'Amanda Wilson',
    lastModifiedBy: 'Amanda Wilson',
    lastModifiedDate: '2024-02-25'
  },

  {
    id: 'prepr-002',
    prePRNumber: 'PRE-PR-2024-002',
    title: 'Laboratory Equipment Upgrade',
    description: 'Modernization of quality control laboratory equipment',
    requestedBy: 'Dr. Sarah Chen',
    department: 'Quality Control Laboratory',
    division: 'Quality Management',
    costCenter: 'CC-QM-LAB-2024',
    requestDate: '2024-02-26',
    requiredDate: '2024-04-15',
    status: 'pending_approval',
    priority: 'critical',
    totalValue: 1250000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-QM-2024-002',
    justification: 'Current equipment is outdated and affecting testing accuracy. Need to maintain ISO 17025 accreditation and improve testing capacity.',
    businessCase: 'Essential for maintaining product quality standards and regulatory compliance. Failure to upgrade may result in loss of certification.',
    items: [
      {
        id: 'item-4',
        description: 'High-Precision Analytical Scale',
        specification: '0.01mg precision, internal calibration',
        quantity: 2,
        unit: 'units',
        estimatedPrice: 185000000,
        totalEstimate: 370000000,
        category: 'Lab Equipment',
        urgency: 'critical',
        supplier: 'PT Scientific Instruments'
      },
      {
        id: 'item-5',
        description: 'Spectrophotometer UV-Vis',
        specification: 'Double beam, 190-1100nm range',
        quantity: 1,
        unit: 'unit',
        estimatedPrice: 450000000,
        totalEstimate: 450000000,
        category: 'Lab Equipment',
        urgency: 'critical',
        supplier: 'CV Lab Solutions'
      },
      {
        id: 'item-6',
        description: 'Environmental Test Chamber',
        specification: 'Temperature & humidity control, programmable',
        quantity: 1,
        unit: 'unit',
        estimatedPrice: 280000000,
        totalEstimate: 280000000,
        category: 'Lab Equipment',
        urgency: 'high'
      }
    ],
    attachments: ['iso_audit_requirements.pdf', 'equipment_specifications.xlsx', 'calibration_schedule.pdf'],
    createdBy: 'Dr. Sarah Chen',
    lastModifiedBy: 'Dr. Sarah Chen',
    lastModifiedDate: '2024-02-26'
  },

  {
    id: 'prepr-003',
    prePRNumber: 'PRE-PR-2024-003',
    title: 'Production Line Maintenance Tools',
    description: 'Specialized tools and equipment for preventive maintenance program',
    requestedBy: 'Michael Torres',
    department: 'Engineering Workshop',
    division: 'Maintenance',
    costCenter: 'CC-MAINT-ENG-2024',
    requestDate: '2024-02-27',
    requiredDate: '2024-03-30',
    status: 'pending_approval',
    priority: 'high',
    totalValue: 380000000,
    currency: 'IDR',
    budgetCode: 'OPEX-MAINT-2024-001',
    justification: 'Current maintenance tools are insufficient for new equipment maintenance requirements. Need to reduce downtime and improve maintenance efficiency.',
    businessCase: 'Improved maintenance efficiency expected to reduce unplanned downtime by 30% and extend equipment life by 15%.',
    items: [
      {
        id: 'item-7',
        description: 'Digital Torque Wrench Set',
        specification: '5-340 Nm range, ±2% accuracy, digital display',
        quantity: 3,
        unit: 'sets',
        estimatedPrice: 45000000,
        totalEstimate: 135000000,
        category: 'Hand Tools',
        urgency: 'high',
        supplier: 'PT Tool Master'
      },
      {
        id: 'item-8',
        description: 'Hydraulic Press',
        specification: '20-ton capacity, manual operation',
        quantity: 1,
        unit: 'unit',
        estimatedPrice: 85000000,
        totalEstimate: 85000000,
        category: 'Workshop Equipment',
        urgency: 'medium'
      }
    ],
    attachments: ['maintenance_schedule.pdf', 'tool_requirements.xlsx'],
    createdBy: 'Michael Torres',
    lastModifiedBy: 'Michael Torres',
    lastModifiedDate: '2024-02-27'
  },

  // Approved 
  {
    id: 'prepr-004',
    prePRNumber: 'PRE-PR-2024-004',
    title: 'Marketing Campaign Materials',
    description: 'Print and digital marketing materials for Q2 campaign',
    requestedBy: 'Lisa Rodriguez',
    department: 'Marketing Communications',
    division: 'Marketing',
    costCenter: 'CC-MKTG-2024',
    requestDate: '2024-02-20',
    requiredDate: '2024-03-10',
    status: 'approved',
    priority: 'medium',
    totalValue: 185000000,
    currency: 'IDR',
    budgetCode: 'OPEX-MKTG-2024-003',
    justification: 'Essential marketing materials for Q2 product launch campaign. Materials needed for trade shows, customer presentations, and digital marketing.',
    businessCase: 'Expected to support sales growth target of 15% in Q2. Campaign materials critical for brand positioning and customer engagement.',
    items: [
      {
        id: 'item-9',
        description: 'Trade Show Display System',
        specification: 'Modular pop-up display, 3x3m',
        quantity: 2,
        unit: 'sets',
        estimatedPrice: 35000000,
        totalEstimate: 70000000,
        category: 'Marketing Materials',
        urgency: 'medium',
        supplier: 'CV Creative Display'
      },
      {
        id: 'item-10',
        description: 'Product Brochures',
        specification: 'Full color, premium paper, 10,000 copies',
        quantity: 1,
        unit: 'lot',
        estimatedPrice: 45000000,
        totalEstimate: 45000000,
        category: 'Print Materials',
        urgency: 'medium'
      }
    ],
    approvedBy: 'Jennifer Walsh',
    approvalDate: '2024-02-22',
    attachments: ['campaign_brief.pdf', 'design_specifications.pdf'],
    createdBy: 'Lisa Rodriguez',
    lastModifiedBy: 'Lisa Rodriguez',
    lastModifiedDate: '2024-02-20'
  },

  {
    id: 'prepr-005',
    prePRNumber: 'PRE-PR-2024-005',
    title: 'R&D Lab Software Licenses',
    description: 'Specialized software licenses for product development and testing',
    requestedBy: 'Dr. Kevin Park',
    department: 'Research & Development',
    division: 'R&D',
    costCenter: 'CC-RND-2024',
    requestDate: '2024-02-18',
    requiredDate: '2024-03-01',
    status: 'approved',
    priority: 'high',
    totalValue: 420000000,
    currency: 'IDR',
    budgetCode: 'OPEX-RND-2024-002',
    justification: 'Critical software tools needed for new product development project. Current licenses expire soon and renewal is essential for project continuity.',
    businessCase: 'Software essential for meeting product development timeline. Delay would impact time-to-market for new products by 2-3 months.',
    items: [
      {
        id: 'item-11',
        description: 'CAD Software License',
        specification: 'Professional 3D design software, 5 seats',
        quantity: 5,
        unit: 'licenses',
        estimatedPrice: 45000000,
        totalEstimate: 225000000,
        category: 'Software',
        urgency: 'high',
        supplier: 'PT Software Solutions'
      },
      {
        id: 'item-12',
        description: 'Simulation Software',
        specification: 'Finite element analysis, 3 seats',
        quantity: 3,
        unit: 'licenses',
        estimatedPrice: 65000000,
        totalEstimate: 195000000,
        category: 'Software',
        urgency: 'high',
        supplier: 'CV Engineering Software'
      }
    ],
    approvedBy: 'Michael Chen',
    approvalDate: '2024-02-21',
    convertedToPR: 'PR-2024-015',
    conversionDate: '2024-02-23',
    attachments: ['software_requirements.pdf', 'license_comparison.xlsx'],
    createdBy: 'Dr. Kevin Park',
    lastModifiedBy: 'Dr. Kevin Park',
    lastModifiedDate: '2024-02-18'
  },

  {
    id: 'prepr-006',
    prePRNumber: 'PRE-PR-2024-006',
    title: 'Warehouse Automation Equipment',
    description: 'Automated sorting and conveyor system for distribution center',
    requestedBy: 'Robert Kim',
    department: 'Logistics & Distribution',
    division: 'Supply Chains',
    costCenter: 'CC-SCM-LOG-2024',
    requestDate: '2024-02-15',
    requiredDate: '2024-05-01',
    status: 'approved',
    priority: 'high',
    totalValue: 2800000000,
    currency: 'IDR',
    budgetCode: 'CAPEX-SCM-2024-001',
    justification: 'Automation needed to handle 40% increase in distribution volume. Current manual processes are bottleneck and causing delivery delays.',
    businessCase: 'Expected to increase throughput by 60% and reduce labor costs by 35%. ROI projected within 24 months.',
    items: [
      {
        id: 'item-13',
        description: 'Automated Conveyor System',
        specification: '200m length, variable speed, 500kg capacity',
        quantity: 1,
        unit: 'system',
        estimatedPrice: 1800000000,
        totalEstimate: 1800000000,
        category: 'Automation Equipment',
        urgency: 'high',
        supplier: 'PT Automation Solutions'
      },
      {
        id: 'item-14',
        description: 'Barcode Scanning System',
        specification: 'Fixed mount scanners, network connected',
        quantity: 8,
        unit: 'units',
        estimatedPrice: 85000000,
        totalEstimate: 680000000,
        category: 'IT Equipment',
        urgency: 'high'
      }
    ],
    approvedBy: 'Sarah Johnson',
    approvalDate: '2024-02-19',
    convertedToPR: 'PR-2024-018',
    conversionDate: '2024-02-24',
    attachments: ['automation_feasibility.pdf', 'roi_analysis.xlsx', 'vendor_proposals.pdf'],
    createdBy: 'Robert Kim',
    lastModifiedBy: 'Robert Kim',
    lastModifiedDate: '2024-02-15'
  }
];

interface PrePurchaseRequestDashboardProps {
  onCreatePrePR?: () => void;
}

export function PrePurchaseRequestDashboard({ onCreatePrePR }: PrePurchaseRequestDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedPrePR, setSelectedPrePR] = useState<string>('');
  const [showKPIDetails, setShowKPIDetails] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');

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
      draft: { label: 'Draft', className: 'bg-gray-100 text-gray-800', icon: FileText },
      pending_approval: { label: 'Pending Approval', className: 'bg-yellow-100 text-yellow-800', icon: Clock },
      approved: { label: 'Approved', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800', icon: XCircle },
      cancelled: { label: 'Cancelled', className: 'bg-gray-100 text-gray-800', icon: XCircle },
      converted_to_pr: { label: 'Converted to PR', className: 'bg-blue-100 text-blue-800', icon: Send }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.draft;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const config = {
      low: { label: 'Low', className: 'bg-blue-100 text-blue-800' },
      medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-800' },
      high: { label: 'High', className: 'bg-orange-100 text-orange-800' },
      critical: { label: 'Critical', className: 'bg-red-100 text-red-800' }
    };
    
    const { label, className } = config[priority as keyof typeof config] || config.medium;
    return <Badge className={className}>{label}</Badge>;
  };

  const openKPIDetails = (type: string) => {
    setShowKPIDetails(type);
  };

  // Calculate KPI data
  const pendingApproval = samplePrePRs.filter(pr => pr.status === 'pending_approval');
  const approved = samplePrePRs.filter(pr => pr.status === 'approved');
  const thisMonth = samplePrePRs.filter(pr => 
    new Date(pr.requestDate).getMonth() === new Date().getMonth() &&
    new Date(pr.requestDate).getFullYear() === new Date().getFullYear()
  );

  const getDataByKPI = (type: string) => {
    switch (type) {
      case 'pending_approval':
        return pendingApproval;
      case 'approved':
        return approved;
      case 'this_month':
        return thisMonth;
      default:
        return [];
    }
  };

  const renderKPIDetailsModal = () => {
    if (!showKPIDetails) return null;

    const data = getDataByKPI(showKPIDetails);
    const titles = {
      pending_approval: 'Pending Approval Pra-Purchase Requests',
      approved: 'Approved Pra-Purchase Requests',
      this_month: 'This Month Pra-Purchase Requests'
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-7xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{titles[showKPIDetails as keyof typeof titles]}</CardTitle>
                <CardDescription>
                  {data.length} pra-purchase request{data.length !== 1 ? 's' : ''} found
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
                  <TableHead>Pra-PR Details</TableHead>
                  <TableHead>Requestor & Division</TableHead>
                  <TableHead>Financial Impact</TableHead>
                  <TableHead>Timeline</TableHead>
                  <TableHead>Status & Priority</TableHead>
                  <TableHead>Items Summary</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((prePR) => (
                  <TableRow key={prePR.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{prePR.title}</div>
                        <div className="text-sm text-muted-foreground">{prePR.prePRNumber}</div>
                        <div className="text-xs text-muted-foreground">{prePR.budgetCode}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{prePR.requestedBy}</div>
                        <div className="text-sm text-muted-foreground">{prePR.department}</div>
                        <div className="text-xs text-blue-600 font-medium">{prePR.division}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{formatCurrency(prePR.totalValue)}</div>
                        <div className="text-xs text-muted-foreground">{prePR.currency}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>Requested: {new Date(prePR.requestDate).toLocaleDateString('id-ID')}</div>
                        <div className="text-muted-foreground">
                          Required: {new Date(prePR.requiredDate).toLocaleDateString('id-ID')}
                        </div>
                        {prePR.approvalDate && (
                          <div className="text-green-600">
                            Approved: {new Date(prePR.approvalDate).toLocaleDateString('id-ID')}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {getStatusBadge(prePR.status)}
                        {getPriorityBadge(prePR.priority)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{prePR.items.length} items</div>
                        <div className="text-sm text-muted-foreground">
                          {prePR.items.slice(0, 2).map(item => item.description).join(', ')}
                          {prePR.items.length > 2 && '...'}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm" onClick={() => setSelectedPrePR(prePR.id)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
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

  const renderPrePRDetailView = () => {
    if (!selectedPrePR) return null;

    const prePR = samplePrePRs.find(p => p.id === selectedPrePR);
    if (!prePR) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{prePR.title}</CardTitle>
                <CardDescription>
                  {prePR.prePRNumber} • Created by {prePR.createdBy} on {new Date(prePR.requestDate).toLocaleDateString('id-ID')}
                </CardDescription>
              </div>
              <Button variant="outline" onClick={() => setSelectedPrePR('')}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Header Information */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Request Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Status:</span>
                    {getStatusBadge(prePR.status)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Priority:</span>
                    {getPriorityBadge(prePR.priority)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Division:</span>
                    <span className="font-medium text-blue-600">{prePR.division}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Department:</span>
                    <span className="font-medium">{prePR.department}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Cost Center:</span>
                    <span className="font-medium">{prePR.costCenter}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Budget Code:</span>
                    <span className="font-medium">{prePR.budgetCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Value:</span>
                    <span className="font-medium text-green-600">{formatCurrency(prePR.totalValue)}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Timeline & Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Request Date:</span>
                    <span className="font-medium">{new Date(prePR.requestDate).toLocaleDateString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Required Date:</span>
                    <span className="font-medium">{new Date(prePR.requiredDate).toLocaleDateString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Last Modified:</span>
                    <span className="font-medium">{new Date(prePR.lastModifiedDate).toLocaleDateString('id-ID')}</span>
                  </div>
                  {prePR.approvedBy && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Approved By:</span>
                      <span className="font-medium text-green-600">{prePR.approvedBy}</span>
                    </div>
                  )}
                  {prePR.approvalDate && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Approval Date:</span>
                      <span className="font-medium text-green-600">{new Date(prePR.approvalDate).toLocaleDateString('id-ID')}</span>
                    </div>
                  )}
                  {prePR.convertedToPR && (
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Converted to PR:</span>
                      <span className="font-medium text-blue-600">{prePR.convertedToPR}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Justification & Business Case */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Justification</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{prePR.justification}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Business Case</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{prePR.businessCase}</p>
                </CardContent>
              </Card>
            </div>

            {/* Items List */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Requested Items</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Description</TableHead>
                      <TableHead>Specification</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead>Unit</TableHead>
                      <TableHead>Est. Price</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Urgency</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {prePR.items.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.description}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{item.specification}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>{item.unit}</TableCell>
                        <TableCell>{formatCurrency(item.estimatedPrice)}</TableCell>
                        <TableCell className="font-medium">{formatCurrency(item.totalEstimate)}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.category}</Badge>
                        </TableCell>
                        <TableCell>
                          {getPriorityBadge(item.urgency)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Attachments */}
            {prePR.attachments.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Attachments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {prePR.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 border rounded">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm flex-1">{attachment}</span>
                        <Button variant="ghost" size="sm">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>

          <div className="border-t p-6">
            <div className="flex justify-between">
              <div className="flex gap-2">
                {prePR.status === 'approved' && !prePR.convertedToPR && (
                  <Button>
                    <Send className="h-4 w-4 mr-2" />
                    Convert to PR
                  </Button>
                )}
                {prePR.status === 'pending_approval' && (
                  <Button>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve
                  </Button>
                )}
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Pra-PR
                </Button>
                <Button variant="outline">
                  <Copy className="h-4 w-4 mr-2" />
                  Duplicate
                </Button>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export PDF
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  };

  // Prepare division chart data
  const divisionChartData = divisionData.map(d => ({
    division: d.division,
    prePR: d.prePRCount,
    pr: d.prCount,
    po: d.poCount
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF7C7C', '#8DD1E1'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Pra-Purchase Request Dashboard</h2>
          <p className="text-muted-foreground">Initialize procurement needs before creating formal purchase requests</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Reports
          </Button>
          <Button onClick={onCreatePrePR}>
            <Plus className="h-4 w-4 mr-2" />
            Create Pra-PR
          </Button>
        </div>
      </div>

      {/* KPI Cards - Clickable */}
      <div className="grid grid-cols-3 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('pending_approval')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-8 w-8 text-yellow-600" />
              <div>
                <div className="text-2xl font-medium">{pendingApproval.length}</div>
                <div className="text-sm text-muted-foreground">Pending Approval</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('approved')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{approved.length}</div>
                <div className="text-sm text-muted-foreground">Approved</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => openKPIDetails('this_month')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{thisMonth.length}</div>
                <div className="text-sm text-muted-foreground">This Month</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="division-analytics">Division Analytics</TabsTrigger>
          <TabsTrigger value="active-preprs">Active Pra-PRs</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Recent Pra-PRs */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Pra-Purchase Requests</CardTitle>
              <CardDescription>Latest pre-purchase request activities across all divisions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pra-PR Number</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Requestor</TableHead>
                    <TableHead>Division</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {samplePrePRs.slice(0, 6).map((prePR) => (
                    <TableRow key={prePR.id}>
                      <TableCell className="font-mono">{prePR.prePRNumber}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{prePR.title}</div>
                          <div className="text-xs text-muted-foreground">{prePR.items.length} items</div>
                        </div>
                      </TableCell>
                      <TableCell>{prePR.requestedBy}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-blue-600 border-blue-200">{prePR.division}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">{formatCurrency(prePR.totalValue)}</TableCell>
                      <TableCell>{getPriorityBadge(prePR.priority)}</TableCell>
                      <TableCell>{getStatusBadge(prePR.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm" onClick={() => setSelectedPrePR(prePR.id)}>
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="division-analytics" className="space-y-6">
          {/* Division Overview Cards */}
          <div className="grid grid-cols-3 gap-6">
            {divisionData.slice(0, 9).map((division) => (
              <Card key={division.division} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <division.icon className="h-8 w-8 text-blue-600" />
                    <div>
                      <div className="font-medium">{division.division}</div>
                      <div className="text-sm text-muted-foreground">{formatCurrency(division.totalValue)}</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="text-lg font-medium text-blue-600">{division.prePRCount}</div>
                      <div className="text-xs text-muted-foreground">Pra-PRs</div>
                    </div>
                    <div>
                      <div className="text-lg font-medium text-green-600">{division.prCount}</div>
                      <div className="text-xs text-muted-foreground">PRs</div>
                    </div>
                    <div>
                      <div className="text-lg font-medium text-purple-600">{division.poCount}</div>
                      <div className="text-xs text-muted-foreground">POs</div>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span>Completion Rate</span>
                      <span>{division.completionRate}%</span>
                    </div>
                    <Progress value={division.completionRate} className="h-2" />
                  </div>
                  
                  {division.pendingApprovals > 0 && (
                    <div className="mt-2">
                      <Badge variant="outline" className="text-orange-600 border-orange-200">
                        {division.pendingApprovals} pending approvals
                      </Badge>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Division Charts */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Pra-PR, PR & PO by Division</CardTitle>
                <CardDescription>Procurement activity across all divisions</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={divisionChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="division" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="prePR" fill="#8884d8" name="Pra-PR" />
                    <Bar dataKey="pr" fill="#82ca9d" name="PR" />
                    <Bar dataKey="po" fill="#ffc658" name="PO" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Division Value Distribution</CardTitle>
                <CardDescription>Total procurement value by division</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={divisionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({division, percent}) => `${division}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="totalValue"
                    >
                      {divisionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Division Summary Table */}
          <Card>
            <CardHeader>
              <CardTitle>Division Summary</CardTitle>
              <CardDescription>Comprehensive overview of all division procurement activities</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Division</TableHead>
                    <TableHead>Pra-PRs</TableHead>
                    <TableHead>PRs</TableHead>
                    <TableHead>POs</TableHead>
                    <TableHead>Total Value</TableHead>
                    <TableHead>Pending Approvals</TableHead>
                    <TableHead>Completion Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {divisionData.map((division) => (
                    <TableRow key={division.division}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <division.icon className="h-4 w-4 text-blue-600" />
                          <span className="font-medium">{division.division}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-blue-600 font-medium">{division.prePRCount}</TableCell>
                      <TableCell className="text-green-600 font-medium">{division.prCount}</TableCell>
                      <TableCell className="text-purple-600 font-medium">{division.poCount}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(division.totalValue)}</TableCell>
                      <TableCell>
                        {division.pendingApprovals > 0 ? (
                          <Badge variant="outline" className="text-orange-600 border-orange-200">
                            {division.pendingApprovals}
                          </Badge>
                        ) : (
                          <span className="text-green-600">0</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={division.completionRate} className="h-2 w-16" />
                          <span className="text-sm font-medium">{division.completionRate}%</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active-preprs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Active Pra-Purchase Requests</CardTitle>
              <CardDescription>All active pra-purchase requests across the organization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Search and Filters */}
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search Pra-PRs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Pra-PR Details</TableHead>
                      <TableHead>Requestor & Division</TableHead>
                      <TableHead>Value & Budget</TableHead>
                      <TableHead>Timeline</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {samplePrePRs.map((prePR) => (
                      <TableRow key={prePR.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{prePR.title}</div>
                            <div className="text-sm text-muted-foreground">{prePR.prePRNumber}</div>
                            <div className="text-xs text-muted-foreground">{prePR.items.length} items</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{prePR.requestedBy}</div>
                            <div className="text-sm text-muted-foreground">{prePR.department}</div>
                            <Badge variant="outline" className="text-blue-600 border-blue-200 text-xs">
                              {prePR.division}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{formatCurrency(prePR.totalValue)}</div>
                            <div className="text-sm text-muted-foreground">{prePR.budgetCode}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>Created: {new Date(prePR.requestDate).toLocaleDateString('id-ID')}</div>
                            <div className="text-muted-foreground">
                              Required: {new Date(prePR.requiredDate).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {getStatusBadge(prePR.status)}
                            {getPriorityBadge(prePR.priority)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm" onClick={() => setSelectedPrePR(prePR.id)}>
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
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

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Pra-Purchase Request Reports</CardTitle>
              <CardDescription>Generate comprehensive reports and analytics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Available Reports</h4>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Division Activity Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      Budget Utilization Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Calendar className="h-4 w-4 mr-2" />
                      Monthly Summary Report
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Users className="h-4 w-4 mr-2" />
                      Requestor Performance Report
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium">Statistics</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 border rounded-lg">
                      <span className="text-sm">Total Pra-PRs</span>
                      <span className="font-medium">{samplePrePRs.length}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg">
                      <span className="text-sm">Average Value</span>
                      <span className="font-medium">{formatCurrency(samplePrePRs.reduce((sum, pr) => sum + pr.totalValue, 0) / samplePrePRs.length)}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg">
                      <span className="text-sm">Approval Rate</span>
                      <span className="font-medium text-green-600">75%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg">
                      <span className="text-sm">Avg Processing Time</span>
                      <span className="font-medium">3.2 days</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {renderKPIDetailsModal()}
      {renderPrePRDetailView()}
    </div>
  );
}