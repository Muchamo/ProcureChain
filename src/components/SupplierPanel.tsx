import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from './ui/table';
import { 
  Star, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  ExternalLink,
  Eye,
  FileText
} from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  rating: number;
  slaStatus: 'good' | 'warning' | 'critical';
  contractsActive: number;
  documentsExpiring: number;
  lastEvaluation: string;
  category: string;
  riskLevel: 'low' | 'medium' | 'high';
}

const supplierData: Supplier[] = [
  {
    id: 'SUP001',
    name: 'TechCorp Solutions',
    rating: 4.8,
    slaStatus: 'good',
    contractsActive: 3,
    documentsExpiring: 0,
    lastEvaluation: '2024-01-15',
    category: 'IT Equipment',
    riskLevel: 'low'
  },
  {
    id: 'SUP002',
    name: 'Office Plus Ltd',
    rating: 4.2,
    slaStatus: 'warning',
    contractsActive: 2,
    documentsExpiring: 1,
    lastEvaluation: '2023-12-20',
    category: 'Office Supplies',
    riskLevel: 'medium'
  },
  {
    id: 'SUP003',
    name: 'ProServices Inc',
    rating: 3.9,
    slaStatus: 'critical',
    contractsActive: 1,
    documentsExpiring: 2,
    lastEvaluation: '2023-11-10',
    category: 'Professional Services',
    riskLevel: 'high'
  },
  {
    id: 'SUP004',
    name: 'FacilityMaster Co',
    rating: 4.5,
    slaStatus: 'good',
    contractsActive: 4,
    documentsExpiring: 0,
    lastEvaluation: '2024-01-08',
    category: 'Facilities',
    riskLevel: 'low'
  },
  {
    id: 'SUP005',
    name: 'Creative Marketing Hub',
    rating: 4.1,
    slaStatus: 'warning',
    contractsActive: 2,
    documentsExpiring: 1,
    lastEvaluation: '2023-12-25',
    category: 'Marketing',
    riskLevel: 'medium'
  },
];

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < Math.floor(rating) 
              ? 'fill-yellow-400 text-yellow-400' 
              : 'text-gray-300'
          }`}
        />
      ))}
      <span className="ml-1 text-sm text-muted-foreground">{rating}</span>
    </div>
  );
}

function SLAStatusBadge({ status }: { status: 'good' | 'warning' | 'critical' }) {
  const config = {
    good: { 
      icon: CheckCircle, 
      label: 'Good', 
      className: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
    },
    warning: { 
      icon: AlertTriangle, 
      label: 'Warning', 
      className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' 
    },
    critical: { 
      icon: AlertTriangle, 
      label: 'Critical', 
      className: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' 
    },
  };

  const { icon: Icon, label, className } = config[status];

  return (
    <Badge className={className}>
      <Icon className="h-3 w-3 mr-1" />
      {label}
    </Badge>
  );
}

function RiskLevelBadge({ level }: { level: 'low' | 'medium' | 'high' }) {
  const config = {
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  return (
    <Badge className={config[level]}>
      {level.charAt(0).toUpperCase() + level.slice(1)} Risk
    </Badge>
  );
}

export function SupplierPanel() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Supplier Management</CardTitle>
            <CardDescription>
              Monitor supplier performance, contracts, and compliance status
            </CardDescription>
          </div>
          <Button>
            Add New Supplier
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Supplier</TableHead>
              <TableHead>Rating</TableHead>
              <TableHead>SLA Status</TableHead>
              <TableHead>Active Contracts</TableHead>
              <TableHead>Documents</TableHead>
              <TableHead>Risk Level</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {supplierData.map((supplier) => (
              <TableRow key={supplier.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>
                        {supplier.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{supplier.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {supplier.category} • {supplier.id}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <RatingStars rating={supplier.rating} />
                </TableCell>
                <TableCell>
                  <SLAStatusBadge status={supplier.slaStatus} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span>{supplier.contractsActive}</span>
                    <Badge variant="outline">Active</Badge>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {supplier.documentsExpiring > 0 ? (
                      <div className="flex items-center gap-1 text-orange-600">
                        <Clock className="h-4 w-4" />
                        <span>{supplier.documentsExpiring} expiring</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-green-600">
                        <CheckCircle className="h-4 w-4" />
                        <span>Up to date</span>
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <RiskLevelBadge level={supplier.riskLevel} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-1" />
                      Evaluate
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}