import React, { useState, useMemo } from 'react';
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
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Download,
  Bell,
  Clock,
  AlertTriangle,
  CheckCircle,
  Users,
  Building2,
  FileText,
  Package,
  DollarSign,
  Target,
  TrendingUp,
  Activity,
  X,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Calendar as CalendarSmall,
  User,
  Settings,
  Star,
  Flag,
  Zap,
  RefreshCw
} from 'lucide-react';

// Types for Calendar Events
interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  type: 'meeting' | 'deadline' | 'review' | 'evaluation' | 'negotiation' | 'delivery' | 'payment' | 'audit' | 'training' | 'contract_renewal';
  date: string;
  time?: string;
  endTime?: string;
  participants: string[];
  location?: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'overdue';
  relatedTo: {
    type: 'supplier' | 'contract' | 'po' | 'project' | 'evaluation';
    id: string;
    name: string;
  };
  reminders: number[]; // minutes before event
  notes?: string;
  attachments?: string[];
}

interface Alert {
  id: string;
  type: 'warning' | 'info' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionRequired: boolean;
  category: 'deadline' | 'approval' | 'document' | 'payment' | 'contract' | 'evaluation';
  relatedEventId?: string;
}

// July 2025 Sample Data
const july2025Events: CalendarEvent[] = [
  // Week 1: July 1-6, 2025
  {
    id: 'evt-001',
    title: 'Supplier Quarterly Review - PT Global Manufacturing',
    description: 'Comprehensive quarterly performance review including quality metrics, delivery performance, and cost analysis',
    type: 'review',
    date: '2025-07-02',
    time: '09:00',
    endTime: '11:00',
    participants: ['Jennifer Liu', 'Michael Chen', 'Sarah Martinez', 'Robert Johnson (Supplier)'],
    location: 'Conference Room A, Building 1',
    priority: 'high',
    status: 'scheduled',
    relatedTo: {
      type: 'supplier',
      id: 'SUP-2024-001',
      name: 'PT Global Manufacturing Solutions'
    },
    reminders: [60, 15],
    notes: 'Prepare Q2 performance dashboard and cost savings analysis',
    attachments: ['Q2_Performance_Report.pdf', 'Cost_Analysis_Q2.xlsx']
  },
  {
    id: 'evt-002',
    title: 'Contract Renewal Deadline - IT Services Agreement',
    description: 'Contract renewal deadline for annual IT services agreement with CV Teknologi Prima',
    type: 'deadline',
    date: '2025-07-03',
    time: '17:00',
    participants: ['Carlos Rivera', 'Legal Team'],
    priority: 'critical',
    status: 'scheduled',
    relatedTo: {
      type: 'contract',
      id: 'CNT-2024-015',
      name: 'IT Services Annual Agreement'
    },
    reminders: [1440, 120, 30],
    notes: 'Review renewal terms and negotiate service level improvements'
  },
  {
    id: 'evt-003',
    title: 'PO Delivery - Office Supplies Q3',
    description: 'Expected delivery of Q3 office supplies purchase order',
    type: 'delivery',
    date: '2025-07-04',
    time: '14:00',
    participants: ['Warehouse Team', 'Lisa Martinez'],
    location: 'Main Warehouse, Dock 3',
    priority: 'medium',
    status: 'scheduled',
    relatedTo: {
      type: 'po',
      id: 'PO-2025-0156',
      name: 'Office Supplies Q3 Order'
    },
    reminders: [60],
    notes: 'Coordinate with warehouse for quality inspection upon delivery'
  },

  // Week 2: July 7-13, 2025
  {
    id: 'evt-004',
    title: 'Vendor Evaluation Committee Meeting',
    description: 'Monthly vendor evaluation committee meeting to review performance and approve new suppliers',
    type: 'evaluation',
    date: '2025-07-08',
    time: '10:00',
    endTime: '12:00',
    participants: ['Jennifer Liu', 'Michael Chen', 'Dr. Elena Rodriguez', 'David Kim', 'Alex Wong'],
    location: 'Executive Conference Room',
    priority: 'high',
    status: 'scheduled',
    relatedTo: {
      type: 'evaluation',
      id: 'EVAL-2025-Q3',
      name: 'Q3 Vendor Evaluation Session'
    },
    reminders: [120, 30],
    notes: 'Review 5 new supplier applications and 3 performance improvement plans',
    attachments: ['Vendor_Evaluation_Agenda.pdf', 'New_Suppliers_Summary.xlsx']
  },
  {
    id: 'evt-005',
    title: 'Payment Due - Manufacturing Equipment Lease',
    description: 'Monthly payment due for CNC machine lease agreement',
    type: 'payment',
    date: '2025-07-10',
    time: '15:00',
    participants: ['Finance Team', 'Sarah Martinez'],
    priority: 'high',
    status: 'scheduled',
    relatedTo: {
      type: 'contract',
      id: 'LSE-2024-008',
      name: 'CNC Machine Lease Agreement'
    },
    reminders: [2880, 720, 60],
    notes: 'Verify equipment performance before payment authorization'
  },
  {
    id: 'evt-006',
    title: 'Negotiation Session - Raw Material Supply Contract',
    description: 'Price negotiation for annual raw material supply contract renewal',
    type: 'negotiation',
    date: '2025-07-11',
    time: '13:30',
    endTime: '16:00',
    participants: ['Michael Chen', 'Procurement Team', 'Dr. Lisa Rodriguez (Supplier)', 'Legal Support'],
    location: 'Negotiation Room B',
    priority: 'critical',
    status: 'scheduled',
    relatedTo: {
      type: 'contract',
      id: 'CNT-2024-022',
      name: 'Annual Raw Material Supply Agreement'
    },
    reminders: [1440, 240, 60],
    notes: 'Target 8-12% cost reduction while maintaining quality standards',
    attachments: ['Market_Analysis_Report.pdf', 'Negotiation_Strategy.docx']
  },

  // Week 3: July 14-20, 2025
  {
    id: 'evt-007',
    title: 'Supplier Audit - Environmental Compliance',
    description: 'On-site environmental compliance audit at chemical supplier facility',
    type: 'audit',
    date: '2025-07-15',
    time: '08:00',
    endTime: '17:00',
    participants: ['Dr. Elena Rodriguez', 'Environmental Team', 'Quality Assurance', 'Supplier Representatives'],
    location: 'PT Sumber Bahan Kimia Facility, Cikarang',
    priority: 'high',
    status: 'scheduled',
    relatedTo: {
      type: 'supplier',
      id: 'SUP-2024-003',
      name: 'PT Sumber Bahan Kimia'
    },
    reminders: [2880, 480, 120],
    notes: 'Focus on waste management processes and environmental certifications',
    attachments: ['Audit_Checklist.pdf', 'Previous_Audit_Report.pdf']
  },
  {
    id: 'evt-008',
    title: 'Procurement Training Session',
    description: 'Monthly procurement best practices training for department staff',
    type: 'training',
    date: '2025-07-16',
    time: '09:00',
    endTime: '12:00',
    participants: ['All Procurement Team', 'Jennifer Liu', 'External Trainer'],
    location: 'Training Center, Room 201',
    priority: 'medium',
    status: 'scheduled',
    relatedTo: {
      type: 'project',
      id: 'TRN-2025-Q3',
      name: 'Q3 Professional Development Program'
    },
    reminders: [1440, 60],
    notes: 'Topic: Advanced Negotiation Techniques and Contract Risk Management'
  },
  {
    id: 'evt-009',
    title: 'Cost Reduction Project Review',
    description: 'Mid-term review of ongoing cost reduction initiatives and PDCA progress',
    type: 'review',
    date: '2025-07-17',
    time: '14:00',
    endTime: '16:30',
    participants: ['Cost Reduction Team', 'Project Owners', 'Jennifer Liu', 'Finance Representatives'],
    location: 'Project Management Office',
    priority: 'high',
    status: 'scheduled',
    relatedTo: {
      type: 'project',
      id: 'CR-2025-MID',
      name: 'Mid-Year Cost Reduction Review'
    },
    reminders: [480, 120, 30],
    notes: 'Review 8 active projects, assess ROI realization, and approve next phase activities'
  },

  // Week 4: July 21-27, 2025
  {
    id: 'evt-010',
    title: 'Logistics Contract Renewal Meeting',
    description: 'Annual renewal discussion for transportation and logistics services contract',
    type: 'meeting',
    date: '2025-07-22',
    time: '10:30',
    endTime: '12:00',
    participants: ['David Kim', 'Logistics Team', 'Budi Santoso (CV Logistik Nusantara)', 'Legal Advisor'],
    location: 'Conference Room C',
    priority: 'high',
    status: 'scheduled',
    relatedTo: {
      type: 'contract',
      id: 'CNT-2024-031',
      name: 'Transportation Services Agreement'
    },
    reminders: [720, 180, 30],
    notes: 'Negotiate improved delivery performance KPIs and sustainability targets'
  },
  {
    id: 'evt-011',
    title: 'Supplier Performance Dashboard Review',
    description: 'Weekly review of supplier performance metrics and exception reports',
    type: 'review',
    date: '2025-07-23',
    time: '11:00',
    endTime: '12:00',
    participants: ['Jennifer Liu', 'Supplier Management Team', 'KPI Analysts'],
    location: 'Data Analytics Room',
    priority: 'medium',
    status: 'scheduled',
    relatedTo: {
      type: 'project',
      id: 'SPM-2025-W29',
      name: 'Week 29 Performance Review'
    },
    reminders: [60, 15],
    notes: 'Focus on delivery performance trends and quality metric variations'
  },
  {
    id: 'evt-012',
    title: 'New Supplier Onboarding Session',
    description: 'Orientation and system setup for newly approved suppliers',
    type: 'training',
    date: '2025-07-24',
    time: '13:00',
    endTime: '16:00',
    participants: ['Supplier Onboarding Team', 'IT Support', 'New Suppliers (3)', 'Process Trainers'],
    location: 'Supplier Training Center',
    priority: 'medium',
    status: 'scheduled',
    relatedTo: {
      type: 'project',
      id: 'SON-2025-Q3',
      name: 'Q3 Supplier Onboarding Program'
    },
    reminders: [1440, 120],
    notes: 'Cover procurement portal, document management, and quality requirements'
  },

  // Week 5: July 28-31, 2025
  {
    id: 'evt-013',
    title: 'Monthly Procurement Committee Meeting',
    description: 'Monthly strategic procurement committee meeting with senior management',
    type: 'meeting',
    date: '2025-07-29',
    time: '09:00',
    endTime: '11:30',
    participants: ['Board Members', 'Jennifer Liu', 'CFO', 'COO', 'Department Heads'],
    location: 'Executive Boardroom',
    priority: 'critical',
    status: 'scheduled',
    relatedTo: {
      type: 'project',
      id: 'PCM-2025-07',
      name: 'July Procurement Committee Meeting'
    },
    reminders: [2880, 480, 120],
    notes: 'Present Q2 results, approve Q3 strategic initiatives, budget review',
    attachments: ['Q2_Executive_Summary.pdf', 'Q3_Strategic_Plan.pptx', 'Budget_Proposal.xlsx']
  },
  {
    id: 'evt-014',
    title: 'End of Month Reporting Deadline',
    description: 'Final deadline for all monthly procurement reports and KPI submissions',
    type: 'deadline',
    date: '2025-07-31',
    time: '17:00',
    participants: ['All Procurement Staff', 'Reporting Team'],
    priority: 'high',
    status: 'scheduled',
    relatedTo: {
      type: 'project',
      id: 'RPT-2025-07',
      name: 'July Monthly Reporting'
    },
    reminders: [2880, 480, 120, 30],
    notes: 'Ensure all supplier evaluations, cost savings reports, and compliance documentation are submitted'
  }
];

const alerts: Alert[] = [
  {
    id: 'alert-001',
    type: 'warning',
    title: 'Contract Renewal Due Soon',
    message: 'IT Services Agreement with CV Teknologi Prima expires in 2 days',
    timestamp: '2025-07-01T09:00:00Z',
    isRead: false,
    actionRequired: true,
    category: 'contract',
    relatedEventId: 'evt-002'
  },
  {
    id: 'alert-002',
    type: 'info',
    title: 'Supplier Review Scheduled',
    message: 'Quarterly review with PT Global Manufacturing scheduled for tomorrow',
    timestamp: '2025-07-01T10:30:00Z',
    isRead: false,
    actionRequired: false,
    category: 'evaluation',
    relatedEventId: 'evt-001'
  },
  {
    id: 'alert-003',
    type: 'error',
    title: 'Payment Overdue',
    message: 'Manufacturing Equipment Lease payment was due 2 days ago',
    timestamp: '2025-07-01T11:15:00Z',
    isRead: false,
    actionRequired: true,
    category: 'payment'
  },
  {
    id: 'alert-004',
    type: 'success',
    title: 'Supplier Audit Completed',
    message: 'Environmental compliance audit for PT Sumber Bahan Kimia completed successfully',
    timestamp: '2025-07-01T14:20:00Z',
    isRead: true,
    actionRequired: false,
    category: 'document',
    relatedEventId: 'evt-007'
  },
  {
    id: 'alert-005',
    type: 'warning',
    title: 'Delivery Delay Risk',
    message: 'Office Supplies Q3 delivery may be delayed due to supplier capacity issues',
    timestamp: '2025-07-01T15:45:00Z',
    isRead: false,
    actionRequired: true,
    category: 'deadline',
    relatedEventId: 'evt-003'
  }
];

export function ProcurementCalendarDashboard() {
  const [activeTab, setActiveTab] = useState('month');
  const [selectedDate, setSelectedDate] = useState(new Date('2025-07-01'));
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [showEventDetails, setShowEventDetails] = useState(false);
  const [viewType, setViewType] = useState<'month' | 'week' | 'day'>('month');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getEventTypeBadge = (type: string) => {
    const config = {
      meeting: { label: 'Meeting', className: 'bg-blue-100 text-blue-800', icon: Users },
      deadline: { label: 'Deadline', className: 'bg-red-100 text-red-800', icon: AlertTriangle },
      review: { label: 'Review', className: 'bg-purple-100 text-purple-800', icon: Eye },
      evaluation: { label: 'Evaluation', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      negotiation: { label: 'Negotiation', className: 'bg-orange-100 text-orange-800', icon: Target },
      delivery: { label: 'Delivery', className: 'bg-yellow-100 text-yellow-800', icon: Package },
      payment: { label: 'Payment', className: 'bg-emerald-100 text-emerald-800', icon: DollarSign },
      audit: { label: 'Audit', className: 'bg-pink-100 text-pink-800', icon: FileText },
      training: { label: 'Training', className: 'bg-indigo-100 text-indigo-800', icon: Users },
      contract_renewal: { label: 'Contract Renewal', className: 'bg-cyan-100 text-cyan-800', icon: RefreshCw }
    };
    
    const { label, className, icon: Icon } = config[type as keyof typeof config] || config.meeting;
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

  const getStatusBadge = (status: string) => {
    const config = {
      scheduled: { label: 'Scheduled', className: 'bg-blue-100 text-blue-800', icon: CalendarSmall },
      in_progress: { label: 'In Progress', className: 'bg-yellow-100 text-yellow-800', icon: Activity },
      completed: { label: 'Completed', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      cancelled: { label: 'Cancelled', className: 'bg-red-100 text-red-800', icon: X },
      overdue: { label: 'Overdue', className: 'bg-red-100 text-red-800', icon: AlertTriangle }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.scheduled;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getAlertIcon = (type: string) => {
    const icons = {
      warning: AlertTriangle,
      info: Bell,
      success: CheckCircle,
      error: X
    };
    return icons[type as keyof typeof icons] || Bell;
  };

  // Calendar navigation
  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    if (direction === 'prev') {
      newDate.setMonth(selectedDate.getMonth() - 1);
    } else {
      newDate.setMonth(selectedDate.getMonth() + 1);
    }
    setSelectedDate(newDate);
  };

  // Get events for selected date
  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return july2025Events.filter(event => event.date === dateStr);
  };

  // Generate calendar days for July 2025
  const generateCalendarDays = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const currentDate = new Date(startDate);
    
    for (let i = 0; i < 42; i++) {
      days.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();
  const todayEvents = getEventsForDate(new Date());
  const upcomingEvents = july2025Events.filter(event => {
    const eventDate = new Date(event.date);
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    return eventDate >= today && eventDate <= nextWeek;
  }).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Procurement Calendar</h2>
          <p className="text-muted-foreground">Schedule and track procurement activities, meetings, and deadlines</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Calendar
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Event
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-6 w-6 text-blue-600" />
              <div>
                <div className="font-medium">{todayEvents.length}</div>
                <div className="text-xs text-muted-foreground">Today's Events</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-6 w-6 text-orange-600" />
              <div>
                <div className="font-medium">{upcomingEvents.length}</div>
                <div className="text-xs text-muted-foreground">This Week</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-red-600" />
              <div>
                <div className="font-medium">{alerts.filter(a => !a.isRead && a.actionRequired).length}</div>
                <div className="text-xs text-muted-foreground">Urgent Alerts</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-6 w-6 text-purple-600" />
              <div>
                <div className="font-medium">{july2025Events.filter(e => e.type === 'deadline').length}</div>
                <div className="text-xs text-muted-foreground">Deadlines</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-6 w-6 text-green-600" />
              <div>
                <div className="font-medium">{july2025Events.filter(e => e.type === 'meeting').length}</div>
                <div className="text-xs text-muted-foreground">Meetings</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Calendar */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="month">Month View</TabsTrigger>
          <TabsTrigger value="week">Week View</TabsTrigger>
          <TabsTrigger value="day">Day View</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        </TabsList>

        <TabsContent value="month" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <div className="font-medium text-xl">
                    {selectedDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                  </div>
                  <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                    {day}
                  </div>
                ))}
                
                {calendarDays.map((day, index) => {
                  const dayEvents = getEventsForDate(day);
                  const isCurrentMonth = day.getMonth() === selectedDate.getMonth();
                  const isToday = day.toDateString() === new Date().toDateString();
                  
                  return (
                    <div
                      key={index}
                      className={`min-h-[120px] p-2 border border-border ${
                        isCurrentMonth ? 'bg-background' : 'bg-muted/30'
                      } ${isToday ? 'bg-blue-50 border-blue-200' : ''}`}
                    >
                      <div className={`text-sm ${
                        isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'
                      } ${isToday ? 'font-bold text-blue-600' : ''}`}>
                        {day.getDate()}
                      </div>
                      
                      <div className="space-y-1 mt-1">
                        {dayEvents.slice(0, 3).map((event) => (
                          <div
                            key={event.id}
                            className="text-xs p-1 rounded cursor-pointer hover:shadow-sm transition-all"
                            onClick={() => {
                              setSelectedEvent(event.id);
                              setShowEventDetails(true);
                            }}
                          >
                            <div className={`truncate font-medium ${
                              event.priority === 'critical' ? 'text-red-700' :
                              event.priority === 'high' ? 'text-orange-700' :
                              event.priority === 'medium' ? 'text-yellow-700' :
                              'text-blue-700'
                            }`}>
                              {event.time && `${event.time} `}{event.title}
                            </div>
                          </div>
                        ))}
                        {dayEvents.length > 3 && (
                          <div className="text-xs text-muted-foreground">
                            +{dayEvents.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="week" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Week View - July 1-7, 2025</CardTitle>
              <CardDescription>Weekly schedule with detailed time slots</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-8 gap-4">
                <div className="font-medium text-sm">Time</div>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                  <div key={day} className="font-medium text-sm text-center">{day}</div>
                ))}
                
                {Array.from({ length: 12 }, (_, hour) => hour + 8).map((hour) => (
                  <React.Fragment key={hour}>
                    <div className="text-xs text-muted-foreground py-2">
                      {hour.toString().padStart(2, '0')}:00
                    </div>
                    {Array.from({ length: 7 }, (_, day) => {
                      const dayEvents = july2025Events.filter(event => {
                        const eventDate = new Date(event.date);
                        const eventHour = event.time ? parseInt(event.time.split(':')[0]) : null;
                        return day < 5 && eventHour === hour; // Only show weekday events for demo
                      });
                      
                      return (
                        <div key={day} className="min-h-[40px] border-l border-border/50 pl-1">
                          {dayEvents.map((event) => (
                            <div
                              key={event.id}
                              className={`text-xs p-1 rounded mb-1 cursor-pointer ${
                                event.priority === 'critical' ? 'bg-red-100 text-red-800' :
                                event.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                                event.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-blue-100 text-blue-800'
                              }`}
                              onClick={() => {
                                setSelectedEvent(event.id);
                                setShowEventDetails(true);
                              }}
                            >
                              <div className="font-medium truncate">{event.title}</div>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="day" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Day View - July 2, 2025</CardTitle>
              <CardDescription>Detailed daily schedule with event details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {july2025Events
                  .filter(event => event.date === '2025-07-02')
                  .sort((a, b) => (a.time || '00:00').localeCompare(b.time || '00:00'))
                  .map((event) => (
                    <div key={event.id} className="flex items-start gap-4 p-4 border rounded-lg hover:shadow-sm transition-all">
                      <div className="flex flex-col items-center gap-1">
                        <div className="text-sm font-medium">{event.time || 'All Day'}</div>
                        {event.endTime && (
                          <div className="text-xs text-muted-foreground">to {event.endTime}</div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="font-medium">{event.title}</div>
                          {getEventTypeBadge(event.type)}
                          {getPriorityBadge(event.priority)}
                        </div>
                        
                        <div className="text-sm text-muted-foreground mb-2">
                          {event.description}
                        </div>
                        
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          {event.location && (
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {event.location}
                            </div>
                          )}
                          
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {event.participants.length} participants
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm" onClick={() => {
                          setSelectedEvent(event.id);
                          setShowEventDetails(true);
                        }}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events (Next 7 Days)</CardTitle>
                <CardDescription>Important events and deadlines coming up</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="flex flex-col items-center">
                        <div className="text-xs text-muted-foreground">
                          {new Date(event.date).toLocaleDateString('id-ID', { month: 'short' })}
                        </div>
                        <div className="text-lg font-medium">
                          {new Date(event.date).getDate()}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="font-medium text-sm">{event.title}</div>
                          {getPriorityBadge(event.priority)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {event.time} • {event.type}
                        </div>
                      </div>
                      
                      <Button variant="outline" size="sm" onClick={() => {
                        setSelectedEvent(event.id);
                        setShowEventDetails(true);
                      }}>
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Alerts & Notifications */}
            <Card>
              <CardHeader>
                <CardTitle>Alerts & Notifications</CardTitle>
                <CardDescription>Important alerts requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => {
                    const Icon = getAlertIcon(alert.type);
                    
                    return (
                      <div key={alert.id} className={`flex items-start gap-3 p-3 border rounded-lg ${
                        !alert.isRead ? 'bg-blue-50 border-blue-200' : ''
                      }`}>
                        <Icon className={`h-4 w-4 mt-0.5 ${
                          alert.type === 'error' ? 'text-red-600' :
                          alert.type === 'warning' ? 'text-orange-600' :
                          alert.type === 'success' ? 'text-green-600' :
                          'text-blue-600'
                        }`} />
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="font-medium text-sm">{alert.title}</div>
                            {alert.actionRequired && (
                              <Badge className="bg-red-100 text-red-800">Action Required</Badge>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground mb-1">
                            {alert.message}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(alert.timestamp).toLocaleString('id-ID')}
                          </div>
                        </div>
                        
                        {!alert.isRead && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-1"></div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Event Details Modal */}
      {showEventDetails && selectedEvent && (() => {
        const event = july2025Events.find(e => e.id === selectedEvent);
        if (!event) return null;

        return (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{event.title}</CardTitle>
                    <CardDescription>
                      {new Date(event.date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      {event.time && ` • ${event.time}`}
                      {event.endTime && ` - ${event.endTime}`}
                    </CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => setShowEventDetails(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="flex items-center gap-2">
                  {getEventTypeBadge(event.type)}
                  {getPriorityBadge(event.priority)}
                  {getStatusBadge(event.status)}
                </div>

                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground">{event.description}</p>
                </div>

                {event.location && (
                  <div>
                    <h4 className="font-medium mb-2">Location</h4>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-medium mb-2">Participants ({event.participants.length})</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {event.participants.map((participant, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <Avatar>
                          <AvatarFallback>
                            {participant.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        {participant}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Related To</h4>
                  <div className="flex items-center gap-2 text-sm">
                    <Building2 className="h-4 w-4" />
                    {event.relatedTo.type}: {event.relatedTo.name}
                  </div>
                </div>

                {event.notes && (
                  <div>
                    <h4 className="font-medium mb-2">Notes</h4>
                    <p className="text-sm text-muted-foreground">{event.notes}</p>
                  </div>
                )}

                {event.attachments && event.attachments.length > 0 && (
                  <div>
                    <h4 className="font-medium mb-2">Attachments</h4>
                    <div className="space-y-2">
                      {event.attachments.map((attachment, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-blue-600">
                          <FileText className="h-4 w-4" />
                          {attachment}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="font-medium mb-2">Reminders</h4>
                  <div className="flex gap-2">
                    {event.reminders.map((minutes, index) => (
                      <Badge key={index} variant="outline">
                        {minutes >= 1440 ? `${minutes / 1440} day${minutes / 1440 > 1 ? 's' : ''}` :
                         minutes >= 60 ? `${minutes / 60} hour${minutes / 60 > 1 ? 's' : ''}` :
                         `${minutes} minute${minutes > 1 ? 's' : ''}`} before
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>

              <div className="border-t p-6">
                <div className="flex justify-between">
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Event
                    </Button>
                    <Button variant="outline">
                      <Bell className="h-4 w-4 mr-2" />
                      Set Reminder
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                    {event.status === 'scheduled' && (
                      <Button>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark Complete
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        );
      })()}
    </div>
  );
}