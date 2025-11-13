import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Switch } from './ui/switch';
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
import { Checkbox } from './ui/checkbox';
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
  Bell,
  BellRing,
  BellOff,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  FileText,
  CreditCard,
  Package,
  RefreshCw,
  Shield,
  Target,
  Settings,
  Trash2,
  Archive,
  Download,
  Mail,
  MessageSquare,
  Phone,
  Smartphone,
  Calendar,
  TrendingUp,
  AlertCircle,
  Info,
  ChevronRight,
  MoreHorizontal,
  Volume2,
  VolumeX,
  Send,
  Edit,
  Copy,
  Star,
  Bookmark
} from 'lucide-react';

// Types
interface NotificationAlert {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success' | 'compliance' | 'workflow' | 'deadline' | 'system';
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: 'procurement' | 'finance' | 'compliance' | 'system' | 'vendor' | 'contract';
  timestamp: string;
  isRead: boolean;
  isArchived: boolean;
  relatedTo?: {
    type: 'po' | 'contract' | 'vendor' | 'rfx' | 'invoice' | 'payment';
    id: string;
    name: string;
  };
  actionRequired: boolean;
  assignedTo?: string;
  source: string;
  escalationLevel: number;
}

interface NotificationSettings {
  email: {
    enabled: boolean;
    types: string[];
    frequency: 'immediate' | 'hourly' | 'daily' | 'weekly';
  };
  inApp: {
    enabled: boolean;
    types: string[];
    sound: boolean;
    desktop: boolean;
  };
  sms: {
    enabled: boolean;
    types: string[];
    emergencyOnly: boolean;
  };
  escalation: {
    enabled: boolean;
    rules: EscalationRule[];
  };
}

interface EscalationRule {
  id: string;
  condition: string;
  timeDelay: number;
  escalateTo: string;
  notificationMethod: 'email' | 'sms' | 'both';
  active: boolean;
}

interface AlertRule {
  id: string;
  name: string;
  description: string;
  condition: string;
  threshold: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  enabled: boolean;
  recipients: string[];
  lastTriggered?: string;
  triggerCount: number;
}

// Sample Data
const notifications: NotificationAlert[] = [
  {
    id: '1',
    title: 'Contract Renewal Deadline Approaching',
    message: 'TechCorp Solutions contract expires in 7 days. Renewal process not initiated.',
    type: 'deadline',
    priority: 'high',
    category: 'contract',
    timestamp: '2024-02-08T10:30:00',
    isRead: false,
    isArchived: false,
    relatedTo: {
      type: 'contract',
      id: 'CNT-2024-001',
      name: 'IT Infrastructure Maintenance'
    },
    actionRequired: true,
    assignedTo: 'John Smith',
    source: 'Contract Management System',
    escalationLevel: 1
  },
  {
    id: '2',
    title: 'Payment Due Tomorrow',
    message: 'Invoice INV-2024-001 from Digital Solutions Ltd is due for payment tomorrow.',
    type: 'warning',
    priority: 'high',
    category: 'finance',
    timestamp: '2024-02-08T09:15:00',
    isRead: false,
    isArchived: false,
    relatedTo: {
      type: 'invoice',
      id: 'INV-2024-001',
      name: 'Software License Payment'
    },
    actionRequired: true,
    assignedTo: 'Finance Team',
    source: 'Payment System',
    escalationLevel: 0
  },
  {
    id: '3',
    title: 'New Vendor Registration',
    message: 'Construction Plus Ltd has completed vendor registration and awaits approval.',
    type: 'info',
    priority: 'medium',
    category: 'vendor',
    timestamp: '2024-02-08T08:45:00',
    isRead: true,
    isArchived: false,
    relatedTo: {
      type: 'vendor',
      id: 'VEN-2024-003',
      name: 'Construction Plus Ltd'
    },
    actionRequired: true,
    assignedTo: 'Procurement Team',
    source: 'Vendor Management',
    escalationLevel: 0
  },
  {
    id: '4',
    title: 'SLA Violation Alert',
    message: 'TechCorp Solutions has violated SLA requirements - System uptime below 99%.',
    type: 'error',
    priority: 'critical',
    category: 'compliance',
    timestamp: '2024-02-08T07:20:00',
    isRead: false,
    isArchived: false,
    relatedTo: {
      type: 'contract',
      id: 'CNT-2024-001',
      name: 'IT Infrastructure Maintenance'
    },
    actionRequired: true,
    assignedTo: 'Operations Manager',
    source: 'SLA Monitoring',
    escalationLevel: 2
  },
  {
    id: '5',
    title: 'RFP Submission Received',
    message: 'New proposal submitted for Cloud Infrastructure Services RFP.',
    type: 'success',
    priority: 'medium',
    category: 'procurement',
    timestamp: '2024-02-07T16:30:00',
    isRead: true,
    isArchived: false,
    relatedTo: {
      type: 'rfx',
      id: 'RFP-2024-003',
      name: 'Cloud Infrastructure Services'
    },
    actionRequired: false,
    source: 'RFx System',
    escalationLevel: 0
  }
];

const alertRules: AlertRule[] = [
  {
    id: '1',
    name: 'Contract Renewal Reminder',
    description: 'Alert when contract renewal is due within specified days',
    condition: 'contract.renewal_date <= TODAY + 30',
    threshold: 30,
    priority: 'high',
    enabled: true,
    recipients: ['Procurement Manager', 'Contract Manager'],
    lastTriggered: '2024-02-08T10:30:00',
    triggerCount: 5
  },
  {
    id: '2',
    name: 'Payment Due Alert',
    description: 'Alert when invoice payment is due within specified days',
    condition: 'invoice.due_date <= TODAY + 1',
    threshold: 1,
    priority: 'high',
    enabled: true,
    recipients: ['Finance Team', 'Accounts Payable'],
    lastTriggered: '2024-02-08T09:15:00',
    triggerCount: 12
  },
  {
    id: '3',
    name: 'SLA Violation Monitor',
    description: 'Alert when SLA metrics fall below threshold',
    condition: 'sla.performance < threshold',
    threshold: 99,
    priority: 'critical',
    enabled: true,
    recipients: ['Operations Manager', 'Vendor Manager'],
    lastTriggered: '2024-02-08T07:20:00',
    triggerCount: 3
  }
];

const notificationTrendData = [
  { week: 'Week 1', total: 45, critical: 5, high: 15, medium: 20, low: 5 },
  { week: 'Week 2', total: 38, critical: 3, high: 12, medium: 18, low: 5 },
  { week: 'Week 3', total: 52, critical: 8, high: 18, medium: 21, low: 5 },
  { week: 'Week 4', total: 41, critical: 4, high: 14, medium: 18, low: 5 }
];

const alertTypeDistribution = [
  { name: 'Workflow', value: 35, color: 'hsl(var(--chart-1))' },
  { name: 'Compliance', value: 25, color: 'hsl(var(--chart-2))' },
  { name: 'Deadlines', value: 20, color: 'hsl(var(--chart-3))' },
  { name: 'System', value: 20, color: 'hsl(var(--chart-4))' }
];

export function AlertsNotificationDashboard() {
  const [activeTab, setActiveTab] = useState('notifications');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showSettings, setShowSettings] = useState(false);
  
  // Settings state
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    email: {
      enabled: true,
      types: ['critical', 'high', 'deadline', 'compliance'],
      frequency: 'immediate'
    },
    inApp: {
      enabled: true,
      types: ['critical', 'high', 'medium', 'deadline', 'workflow'],
      sound: true,
      desktop: true
    },
    sms: {
      enabled: false,
      types: ['critical'],
      emergencyOnly: true
    },
    escalation: {
      enabled: true,
      rules: []
    }
  });

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffHours < 48) return 'Yesterday';
    return date.toLocaleDateString('id-ID');
  };

  const getAlertIcon = (type: string) => {
    const icons = {
      info: Info,
      warning: AlertTriangle,
      error: XCircle,
      success: CheckCircle,
      compliance: Shield,
      workflow: RefreshCw,
      deadline: Clock,
      system: Settings
    };
    
    return icons[type as keyof typeof icons] || Info;
  };

  const getAlertBadge = (type: string, priority: string) => {
    const typeConfig = {
      info: { className: 'bg-blue-100 text-blue-800' },
      warning: { className: 'bg-yellow-100 text-yellow-800' },
      error: { className: 'bg-red-100 text-red-800' },
      success: { className: 'bg-green-100 text-green-800' },
      compliance: { className: 'bg-purple-100 text-purple-800' },
      workflow: { className: 'bg-indigo-100 text-indigo-800' },
      deadline: { className: 'bg-orange-100 text-orange-800' },
      system: { className: 'bg-gray-100 text-gray-800' }
    };

    const priorityConfig = {
      critical: { className: 'bg-red-100 text-red-800' },
      high: { className: 'bg-orange-100 text-orange-800' },
      medium: { className: 'bg-yellow-100 text-yellow-800' },
      low: { className: 'bg-green-100 text-green-800' }
    };

    const typeStyle = typeConfig[type as keyof typeof typeConfig]?.className || 'bg-gray-100 text-gray-800';
    const priorityStyle = priorityConfig[priority as keyof typeof priorityConfig]?.className || 'bg-gray-100 text-gray-800';

    return { typeStyle, priorityStyle };
  };

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || notification.type === typeFilter;
    const matchesPriority = priorityFilter === 'all' || notification.priority === priorityFilter;
    
    return matchesSearch && matchesType && matchesPriority;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const criticalCount = notifications.filter(n => n.priority === 'critical').length;
  const actionRequiredCount = notifications.filter(n => n.actionRequired && !n.isRead).length;
  const totalNotifications = notifications.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Alerts & Notifications</h2>
          <p className="text-muted-foreground">Manage system notifications, alerts, and compliance monitoring</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowSettings(true)}>
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Alert Rule
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <BellRing className="h-8 w-8 text-blue-600" />
              <div>
                <div className="text-2xl font-medium">{unreadCount}</div>
                <div className="text-sm text-muted-foreground">Unread Notifications</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-8 w-8 text-red-600" />
              <div>
                <div className="text-2xl font-medium">{criticalCount}</div>
                <div className="text-sm text-muted-foreground">Critical Alerts</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">{actionRequiredCount}</div>
                <div className="text-sm text-muted-foreground">Action Required</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Bell className="h-8 w-8 text-purple-600" />
              <div>
                <div className="text-2xl font-medium">{totalNotifications}</div>
                <div className="text-sm text-muted-foreground">Total This Month</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="alert-rules">Alert Rules</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search notifications..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="info">Information</SelectItem>
                    <SelectItem value="compliance">Compliance</SelectItem>
                    <SelectItem value="deadline">Deadline</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notifications List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Recent Notifications
                {unreadCount > 0 && (
                  <Badge variant="destructive">{unreadCount} unread</Badge>
                )}
              </CardTitle>
              <CardDescription>Latest alerts and system notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredNotifications.map((notification) => {
                  const Icon = getAlertIcon(notification.type);
                  const { typeStyle, priorityStyle } = getAlertBadge(notification.type, notification.priority);
                  
                  return (
                    <div 
                      key={notification.id} 
                      className={`flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors ${!notification.isRead ? 'bg-blue-50 border-blue-200' : ''}`}
                    >
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full ${!notification.isRead ? 'bg-blue-100' : 'bg-muted'}`}>
                        <Icon className={`h-5 w-5 ${!notification.isRead ? 'text-blue-600' : 'text-muted-foreground'}`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className={`font-medium ${!notification.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
                                {notification.title}
                              </h4>
                              {!notification.isRead && (
                                <div className="w-2 h-2 bg-blue-600 rounded-full" />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {notification.message}
                            </p>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={typeStyle}>{notification.type}</Badge>
                              <Badge className={priorityStyle}>{notification.priority}</Badge>
                              {notification.actionRequired && (
                                <Badge variant="outline">Action Required</Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>{formatTimestamp(notification.timestamp)}</span>
                              <span>•</span>
                              <span>{notification.source}</span>
                              {notification.assignedTo && (
                                <>
                                  <span>•</span>
                                  <span>Assigned to {notification.assignedTo}</span>
                                </>
                              )}
                              {notification.relatedTo && (
                                <>
                                  <span>•</span>
                                  <span>Related: {notification.relatedTo.name}</span>
                                </>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-1">
                            {notification.actionRequired && (
                              <Button size="sm" variant="default">
                                Take Action
                              </Button>
                            )}
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <MoreHorizontal className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Alert Rules Tab */}
        <TabsContent value="alert-rules" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Alert Rules Configuration</CardTitle>
              <CardDescription>Configure automated alert conditions and escalation rules</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rule Name</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Last Triggered</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {alertRules.map((rule) => (
                    <TableRow key={rule.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{rule.name}</div>
                          <div className="text-sm text-muted-foreground">{rule.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-mono text-sm bg-muted p-2 rounded">
                          {rule.condition}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getAlertBadge('info', rule.priority).priorityStyle}>
                          {rule.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {rule.recipients.join(', ')}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {rule.lastTriggered ? formatTimestamp(rule.lastTriggered) : 'Never'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch checked={rule.enabled} />
                          <span className="text-sm">{rule.enabled ? 'Active' : 'Inactive'}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Copy className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-3 w-3" />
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

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Notification Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Notification Trends</CardTitle>
                <CardDescription>Weekly notification volume by priority</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={notificationTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="critical" stackId="a" fill="hsl(var(--chart-1))" name="Critical" />
                      <Bar dataKey="high" stackId="a" fill="hsl(var(--chart-2))" name="High" />
                      <Bar dataKey="medium" stackId="a" fill="hsl(var(--chart-3))" name="Medium" />
                      <Bar dataKey="low" stackId="a" fill="hsl(var(--chart-4))" name="Low" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Alert Type Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Alert Type Distribution</CardTitle>
                <CardDescription>Breakdown of alerts by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={alertTypeDistribution}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label={({ value }) => `${value}%`}
                      >
                        {alertTypeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Alert Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-medium text-green-600">92%</div>
                  <div className="text-sm text-muted-foreground">Response Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium text-blue-600">15min</div>
                  <div className="text-sm text-muted-foreground">Avg Response Time</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium text-orange-600">5%</div>
                  <div className="text-sm text-muted-foreground">False Positives</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium text-purple-600">8</div>
                  <div className="text-sm text-muted-foreground">Escalated Alerts</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification History</CardTitle>
              <CardDescription>Archive of past notifications and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <Input placeholder="Search history..." className="max-w-sm" />
                <Select>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7days">Last 7 days</SelectItem>
                    <SelectItem value="30days">Last 30 days</SelectItem>
                    <SelectItem value="90days">Last 90 days</SelectItem>
                    <SelectItem value="custom">Custom range</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {notifications.filter(n => n.isArchived || n.isRead).map((notification) => (
                    <TableRow key={notification.id}>
                      <TableCell>{formatTimestamp(notification.timestamp)}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{notification.title}</div>
                          <div className="text-sm text-muted-foreground truncate max-w-xs">
                            {notification.message}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getAlertBadge(notification.type, notification.priority).typeStyle}>
                          {notification.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getAlertBadge(notification.type, notification.priority).priorityStyle}>
                          {notification.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={notification.isArchived ? 'outline' : 'default'}>
                          {notification.isArchived ? 'Archived' : 'Read'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Archive className="h-3 w-3" />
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
      </Tabs>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Notification Settings</CardTitle>
                  <CardDescription>Configure your notification preferences</CardDescription>
                </div>
                <Button variant="outline" onClick={() => setShowSettings(false)}>
                  ✕
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Email Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="email-enabled">Enable Email Notifications</Label>
                    <Switch 
                      id="email-enabled"
                      checked={notificationSettings.email.enabled}
                      onCheckedChange={(checked) => 
                        setNotificationSettings(prev => ({
                          ...prev,
                          email: { ...prev.email, enabled: checked }
                        }))
                      }
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Notification Types</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {['critical', 'high', 'medium', 'deadline', 'compliance'].map((type) => (
                        <div key={type} className="flex items-center space-x-2">
                          <Checkbox 
                            id={`email-${type}`}
                            checked={notificationSettings.email.types.includes(type)}
                          />
                          <Label htmlFor={`email-${type}`} className="capitalize">{type}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Email Frequency</Label>
                    <Select 
                      value={notificationSettings.email.frequency}
                      onValueChange={(value) => 
                        setNotificationSettings(prev => ({
                          ...prev,
                          email: { ...prev.email, frequency: value as any }
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate</SelectItem>
                        <SelectItem value="hourly">Hourly Digest</SelectItem>
                        <SelectItem value="daily">Daily Digest</SelectItem>
                        <SelectItem value="weekly">Weekly Digest</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* In-App Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <BellRing className="h-4 w-4" />
                    In-App Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="inapp-enabled">Enable In-App Notifications</Label>
                    <Switch 
                      id="inapp-enabled"
                      checked={notificationSettings.inApp.enabled}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sound-enabled">Play Sound</Label>
                    <Switch 
                      id="sound-enabled"
                      checked={notificationSettings.inApp.sound}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="desktop-enabled">Desktop Notifications</Label>
                    <Switch 
                      id="desktop-enabled"
                      checked={notificationSettings.inApp.desktop}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* SMS Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Smartphone className="h-4 w-4" />
                    SMS Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sms-enabled">Enable SMS Notifications</Label>
                    <Switch 
                      id="sms-enabled"
                      checked={notificationSettings.sms.enabled}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="emergency-only">Emergency Only</Label>
                    <Switch 
                      id="emergency-only"
                      checked={notificationSettings.sms.emergencyOnly}
                    />
                  </div>
                </CardContent>
              </Card>
            </CardContent>

            <div className="border-t p-6">
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowSettings(false)}>
                  Cancel
                </Button>
                <Button>
                  Save Settings
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}