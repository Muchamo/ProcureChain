import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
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
import { Progress } from './ui/progress';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  Tooltip,
  LineChart,
  Line
} from 'recharts';
import { 
  Settings, 
  Users, 
  Shield, 
  Database, 
  Globe, 
  Palette, 
  FileText, 
  Download, 
  Upload, 
  RefreshCw, 
  Key, 
  Lock, 
  Eye, 
  EyeOff, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  AlertTriangle, 
  CheckCircle, 
  Copy, 
  ExternalLink, 
  Server, 
  Zap, 
  Bell, 
  Mail, 
  Smartphone, 
  Laptop, 
  Monitor, 
  Sun, 
  Moon, 
  Languages, 
  Calendar, 
  Clock, 
  MapPin, 
  Building2, 
  CreditCard, 
  Award, 
  HelpCircle, 
  BookOpen, 
  Phone, 
  MessageSquare,
  Search,
  Filter,
  Archive,
  Trash,
  History
} from 'lucide-react';

// Types
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'active' | 'inactive' | 'suspended';
  lastLogin: string;
  permissions: string[];
}

interface SystemIntegration {
  id: string;
  name: string;
  type: 'erp' | 'api' | 'database' | 'email' | 'sms' | 'storage';
  status: 'connected' | 'disconnected' | 'error';
  lastSync: string;
  syncFrequency: string;
  endpoint: string;
  description: string;
}

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  module: string;
  details: string;
  ipAddress: string;
  userAgent: string;
}

interface SystemMetric {
  id: string;
  name: string;
  value: string;
  status: 'good' | 'warning' | 'error';
  lastUpdated: string;
}

// Sample Data
const users: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@company.com',
    role: 'Procurement Manager',
    department: 'Procurement',
    status: 'active',
    lastLogin: '2024-02-08T10:30:00',
    permissions: ['procurement.manage', 'vendors.manage', 'contracts.view', 'reports.view']
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    role: 'Finance Director',
    department: 'Finance',
    status: 'active',
    lastLogin: '2024-02-08T09:15:00',
    permissions: ['finance.manage', 'payments.approve', 'reports.manage', 'users.view']
  },
  {
    id: '3',
    name: 'Michael Chen',
    email: 'michael.chen@company.com',
    role: 'Operations Manager',
    department: 'Operations',
    status: 'active',
    lastLogin: '2024-02-07T16:45:00',
    permissions: ['operations.manage', 'vendors.evaluate', 'contracts.manage']
  }
];

const integrations: SystemIntegration[] = [
  {
    id: '1',
    name: 'SAP ERP Integration',
    type: 'erp',
    status: 'connected',
    lastSync: '2024-02-08T11:30:00',
    syncFrequency: 'Every 15 minutes',
    endpoint: 'https://sap.company.com/api/procurement',
    description: 'Two-way sync for purchase orders, vendors, and financial data'
  },
  {
    id: '2',
    name: 'Email Service (SendGrid)',
    type: 'email',
    status: 'connected',
    lastSync: '2024-02-08T11:25:00',
    syncFrequency: 'Real-time',
    endpoint: 'https://api.sendgrid.com/v3/',
    description: 'Email notifications and communication services'
  },
  {
    id: '3',
    name: 'Document Storage (AWS S3)',
    type: 'storage',
    status: 'connected',
    lastSync: '2024-02-08T11:20:00',
    syncFrequency: 'Real-time',
    endpoint: 's3://procurement-docs-bucket/',
    description: 'Secure document storage for contracts and attachments'
  },
  {
    id: '4',
    name: 'Oracle Database',
    type: 'database',
    status: 'error',
    lastSync: '2024-02-08T10:15:00',
    syncFrequency: 'Every 30 minutes',
    endpoint: 'oracle://db.company.com:1521/PROCUREMENT',
    description: 'Legacy vendor and contract database synchronization'
  }
];

const auditLogs: AuditLog[] = [
  {
    id: '1',
    timestamp: '2024-02-08T11:30:00',
    user: 'John Smith',
    action: 'Contract Created',
    module: 'Contract Management',
    details: 'Created new contract CNT-2024-005 with TechCorp Solutions',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  },
  {
    id: '2',
    timestamp: '2024-02-08T11:15:00',
    user: 'Sarah Johnson',
    action: 'Payment Approved',
    module: 'Payment Management',
    details: 'Approved payment for invoice INV-2024-001 (IDR 158,400,000)',
    ipAddress: '192.168.1.101',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  },
  {
    id: '3',
    timestamp: '2024-02-08T10:45:00',
    user: 'Michael Chen',
    action: 'Vendor Evaluation',
    module: 'Vendor Management',
    details: 'Completed vendor evaluation for Digital Solutions Ltd',
    ipAddress: '192.168.1.102',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
  }
];

const systemMetrics: SystemMetric[] = [
  { id: '1', name: 'System Uptime', value: '99.8%', status: 'good', lastUpdated: '2024-02-08T11:30:00' },
  { id: '2', name: 'Database Performance', value: '145ms', status: 'good', lastUpdated: '2024-02-08T11:30:00' },
  { id: '3', name: 'Active Users', value: '47', status: 'good', lastUpdated: '2024-02-08T11:30:00' },
  { id: '4', name: 'Storage Usage', value: '78%', status: 'warning', lastUpdated: '2024-02-08T11:30:00' },
  { id: '5', name: 'Daily Transactions', value: '1,245', status: 'good', lastUpdated: '2024-02-08T11:30:00' },
  { id: '6', name: 'Error Rate', value: '0.2%', status: 'good', lastUpdated: '2024-02-08T11:30:00' }
];

const systemUsageData = [
  { month: 'Oct', users: 42, transactions: 1150, storage: 72 },
  { month: 'Nov', users: 45, transactions: 1280, storage: 75 },
  { month: 'Dec', users: 48, transactions: 1420, storage: 76 },
  { month: 'Jan', users: 47, transactions: 1245, storage: 78 },
  { month: 'Feb', users: 49, transactions: 1380, storage: 78 }
];

export function SystemSettingsDashboard() {
  const [activeTab, setActiveTab] = useState('general');
  const [searchTerm, setSearchTerm] = useState('');
  const [showUserForm, setShowUserForm] = useState(false);
  const [showIntegrationForm, setShowIntegrationForm] = useState(false);
  
  // Settings states
  const [generalSettings, setGeneralSettings] = useState({
    companyName: 'PT. Global Technology Solutions',
    companyAddress: 'Jl. Sudirman No. 123, Jakarta 10220',
    companyPhone: '+62 21 1234567',
    companyEmail: 'info@globaltech.co.id',
    timezone: 'Asia/Jakarta',
    language: 'id-ID',
    currency: 'IDR',
    dateFormat: 'DD/MM/YYYY'
  });

  const [systemSettings, setSystemSettings] = useState({
    maintenance: false,
    debugMode: false,
    autoBackup: true,
    sessionTimeout: 120,
    maxFileSize: 100,
    emailNotifications: true,
    auditLogging: true
  });

  const [themeSettings, setThemeSettings] = useState({
    theme: 'light',
    primaryColor: '#030213',
    sidebarCollapsed: false,
    compactMode: false
  });

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('id-ID');
  };

  const getStatusBadge = (status: string) => {
    const config = {
      active: { label: 'Active', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      inactive: { label: 'Inactive', className: 'bg-gray-100 text-gray-800', icon: Eye },
      suspended: { label: 'Suspended', className: 'bg-red-100 text-red-800', icon: AlertTriangle },
      connected: { label: 'Connected', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      disconnected: { label: 'Disconnected', className: 'bg-gray-100 text-gray-800', icon: AlertTriangle },
      error: { label: 'Error', className: 'bg-red-100 text-red-800', icon: AlertTriangle },
      good: { label: 'Good', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      warning: { label: 'Warning', className: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.active;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getIntegrationIcon = (type: string) => {
    const icons = {
      erp: Server,
      api: Zap,
      database: Database,
      email: Mail,
      sms: Smartphone,
      storage: Archive
    };
    
    return icons[type as keyof typeof icons] || Server;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">System Settings</h2>
          <p className="text-muted-foreground">Configure system preferences, users, integrations, and security settings</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Settings
          </Button>
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            System Health Check
          </Button>
        </div>
      </div>

      {/* System Status Cards */}
      <div className="grid grid-cols-6 gap-4">
        {systemMetrics.map((metric) => (
          <Card key={metric.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-medium">{metric.value}</div>
                  <div className="text-xs text-muted-foreground">{metric.name}</div>
                </div>
                <div className="flex items-center">
                  {getStatusBadge(metric.status)}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Settings Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="users">Users & Roles</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
          <TabsTrigger value="analytics">Analytics & Reports</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
        </TabsList>

        {/* General Settings Tab */}
        <TabsContent value="general" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Company Information */}
            <Card>
              <CardHeader>
                <CardTitle>Company Information</CardTitle>
                <CardDescription>Basic company details and contact information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Company Name</Label>
                  <Input 
                    value={generalSettings.companyName}
                    onChange={(e) => setGeneralSettings(prev => ({...prev, companyName: e.target.value}))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Address</Label>
                  <Textarea 
                    value={generalSettings.companyAddress}
                    onChange={(e) => setGeneralSettings(prev => ({...prev, companyAddress: e.target.value}))}
                    rows={2}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input 
                      value={generalSettings.companyPhone}
                      onChange={(e) => setGeneralSettings(prev => ({...prev, companyPhone: e.target.value}))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input 
                      type="email"
                      value={generalSettings.companyEmail}
                      onChange={(e) => setGeneralSettings(prev => ({...prev, companyEmail: e.target.value}))}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Regional Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Regional & Localization</CardTitle>
                <CardDescription>Language, timezone, and formatting preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Select value={generalSettings.timezone} onValueChange={(value) => setGeneralSettings(prev => ({...prev, timezone: value}))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Asia/Jakarta">Asia/Jakarta (WIB)</SelectItem>
                      <SelectItem value="Asia/Makassar">Asia/Makassar (WITA)</SelectItem>
                      <SelectItem value="Asia/Jayapura">Asia/Jayapura (WIT)</SelectItem>
                      <SelectItem value="UTC">UTC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select value={generalSettings.language} onValueChange={(value) => setGeneralSettings(prev => ({...prev, language: value}))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="id-ID">Bahasa Indonesia</SelectItem>
                      <SelectItem value="en-US">English (US)</SelectItem>
                      <SelectItem value="en-GB">English (UK)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Currency</Label>
                  <Select value={generalSettings.currency} onValueChange={(value) => setGeneralSettings(prev => ({...prev, currency: value}))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IDR">Indonesian Rupiah (IDR)</SelectItem>
                      <SelectItem value="USD">US Dollar (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Date Format</Label>
                  <Select value={generalSettings.dateFormat} onValueChange={(value) => setGeneralSettings(prev => ({...prev, dateFormat: value}))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Theme & Appearance */}
          <Card>
            <CardHeader>
              <CardTitle>Theme & Appearance</CardTitle>
              <CardDescription>Customize the look and feel of the application</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-6">
                <div className="space-y-2">
                  <Label>Theme Mode</Label>
                  <Select value={themeSettings.theme} onValueChange={(value) => setThemeSettings(prev => ({...prev, theme: value}))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Primary Color</Label>
                  <div className="flex items-center gap-2">
                    <Input 
                      type="color" 
                      value={themeSettings.primaryColor}
                      onChange={(e) => setThemeSettings(prev => ({...prev, primaryColor: e.target.value}))}
                      className="w-12 h-8 p-0 border-0"
                    />
                    <Input 
                      value={themeSettings.primaryColor}
                      onChange={(e) => setThemeSettings(prev => ({...prev, primaryColor: e.target.value}))}
                      className="flex-1"
                    />
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="sidebar-collapsed"
                    checked={themeSettings.sidebarCollapsed}
                    onCheckedChange={(checked) => setThemeSettings(prev => ({...prev, sidebarCollapsed: checked as boolean}))}
                  />
                  <Label htmlFor="sidebar-collapsed">Collapsed Sidebar</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="compact-mode"
                    checked={themeSettings.compactMode}
                    onCheckedChange={(checked) => setThemeSettings(prev => ({...prev, compactMode: checked as boolean}))}
                  />
                  <Label htmlFor="compact-mode">Compact Mode</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button>
              <Save className="h-4 w-4 mr-2" />
              Save General Settings
            </Button>
          </div>
        </TabsContent>

        {/* Users & Roles Tab */}
        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Manage users, roles, and permissions</CardDescription>
                </div>
                <Button onClick={() => setShowUserForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add User
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="user">User</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-muted-foreground">{user.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{user.role}</TableCell>
                      <TableCell>{user.department}</TableCell>
                      <TableCell>{formatTimestamp(user.lastLogin)}</TableCell>
                      <TableCell>{getStatusBadge(user.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Key className="h-3 w-3" />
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

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>System Integrations</CardTitle>
                  <CardDescription>Manage external system connections and API integrations</CardDescription>
                </div>
                <Button onClick={() => setShowIntegrationForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Integration
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {integrations.map((integration) => {
                  const Icon = getIntegrationIcon(integration.type);
                  
                  return (
                    <div key={integration.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 bg-muted rounded-lg">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{integration.name}</h4>
                            {getStatusBadge(integration.status)}
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{integration.description}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>Last sync: {formatTimestamp(integration.lastSync)}</span>
                            <span>•</span>
                            <span>{integration.syncFrequency}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Settings className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <RefreshCw className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Security Policies */}
            <Card>
              <CardHeader>
                <CardTitle>Security Policies</CardTitle>
                <CardDescription>Configure security and access control settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="two-factor">Two-Factor Authentication</Label>
                  <Switch id="two-factor" />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="password-policy">Strong Password Policy</Label>
                  <Switch id="password-policy" defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="session-timeout">Auto Session Timeout</Label>
                  <Switch id="session-timeout" defaultChecked />
                </div>
                
                <div className="space-y-2">
                  <Label>Session Timeout (minutes)</Label>
                  <Input 
                    type="number" 
                    value={systemSettings.sessionTimeout}
                    onChange={(e) => setSystemSettings(prev => ({...prev, sessionTimeout: parseInt(e.target.value)}))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="ip-whitelist">IP Address Restrictions</Label>
                  <Switch id="ip-whitelist" />
                </div>
              </CardContent>
            </Card>

            {/* Data Protection */}
            <Card>
              <CardHeader>
                <CardTitle>Data Protection</CardTitle>
                <CardDescription>Backup and data security settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="auto-backup">Automatic Backup</Label>
                  <Switch 
                    id="auto-backup" 
                    checked={systemSettings.autoBackup}
                    onCheckedChange={(checked) => setSystemSettings(prev => ({...prev, autoBackup: checked}))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="data-encryption">Data Encryption at Rest</Label>
                  <Switch id="data-encryption" defaultChecked />
                </div>
                
                <div className="space-y-2">
                  <Label>Backup Retention (days)</Label>
                  <Input type="number" defaultValue="90" />
                </div>
                
                <div className="space-y-2">
                  <Label>Max File Upload Size (MB)</Label>
                  <Input 
                    type="number" 
                    value={systemSettings.maxFileSize}
                    onChange={(e) => setSystemSettings(prev => ({...prev, maxFileSize: parseInt(e.target.value)}))}
                  />
                </div>
                
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download Security Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* System Configuration */}
            <Card>
              <CardHeader>
                <CardTitle>System Configuration</CardTitle>
                <CardDescription>Core system settings and maintenance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                  <Switch 
                    id="maintenance-mode"
                    checked={systemSettings.maintenance}
                    onCheckedChange={(checked) => setSystemSettings(prev => ({...prev, maintenance: checked}))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="debug-mode">Debug Mode</Label>
                  <Switch 
                    id="debug-mode"
                    checked={systemSettings.debugMode}
                    onCheckedChange={(checked) => setSystemSettings(prev => ({...prev, debugMode: checked}))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="audit-logging">Audit Logging</Label>
                  <Switch 
                    id="audit-logging"
                    checked={systemSettings.auditLogging}
                    onCheckedChange={(checked) => setSystemSettings(prev => ({...prev, auditLogging: checked}))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="email-notifications">Email Notifications</Label>
                  <Switch 
                    id="email-notifications"
                    checked={systemSettings.emailNotifications}
                    onCheckedChange={(checked) => setSystemSettings(prev => ({...prev, emailNotifications: checked}))}
                  />
                </div>
              </CardContent>
            </Card>

            {/* System Usage Analytics */}
            <Card>
              <CardHeader>
                <CardTitle>System Usage</CardTitle>
                <CardDescription>Monthly usage statistics and trends</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={systemUsageData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="users" stroke="hsl(var(--chart-1))" name="Active Users" />
                      <Line type="monotone" dataKey="transactions" stroke="hsl(var(--chart-2))" name="Transactions" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* System Actions */}
          <Card>
            <CardHeader>
              <CardTitle>System Maintenance</CardTitle>
              <CardDescription>System maintenance and administrative actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4">
                <Button variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Clear Cache
                </Button>
                <Button variant="outline">
                  <Database className="h-4 w-4 mr-2" />
                  Optimize Database
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Backup System
                </Button>
                <Button variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  Import Data
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Audit Logs Tab */}
        <TabsContent value="audit" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Audit Logs</CardTitle>
                  <CardDescription>System activity and user action tracking</CardDescription>
                </div>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Logs
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search audit logs..."
                    className="pl-10"
                  />
                </div>
                <Select>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by module" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Modules</SelectItem>
                    <SelectItem value="procurement">Procurement</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="contracts">Contracts</SelectItem>
                    <SelectItem value="users">Users</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Module</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>IP Address</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-mono text-sm">
                        {formatTimestamp(log.timestamp)}
                      </TableCell>
                      <TableCell>{log.user}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{log.action}</Badge>
                      </TableCell>
                      <TableCell>{log.module}</TableCell>
                      <TableCell className="max-w-xs truncate" title={log.details}>
                        {log.details}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {log.ipAddress}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* User Form Modal */}
      {showUserForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Add New User</CardTitle>
                <Button variant="outline" onClick={() => setShowUserForm(false)}>
                  ✕
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input placeholder="Enter full name" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="Enter email address" />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">System Administrator</SelectItem>
                      <SelectItem value="procurement-manager">Procurement Manager</SelectItem>
                      <SelectItem value="finance-director">Finance Director</SelectItem>
                      <SelectItem value="operations-manager">Operations Manager</SelectItem>
                      <SelectItem value="user">Regular User</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="procurement">Procurement</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="operations">Operations</SelectItem>
                      <SelectItem value="it">IT</SelectItem>
                      <SelectItem value="legal">Legal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
            <div className="border-t p-6">
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowUserForm(false)}>
                  Cancel
                </Button>
                <Button>
                  Create User
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}