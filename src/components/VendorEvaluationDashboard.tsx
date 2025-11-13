import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { 
  Eye, CheckCircle, XCircle, Clock, AlertTriangle, Download, Plus, X, Star, Award, TrendingUp, Users, Target,
  Search, Filter, Edit, FileText, Calendar, Building2, Phone, Mail, MapPin, Globe, ArrowUp, ArrowDown,
  ThumbsUp, ThumbsDown, Percent, DollarSign, Activity, BarChart3, TrendingDown, Zap, Shield, Scale
} from 'lucide-react';

interface VendorEvaluation {
  id: string;
  vendorName: string;
  companyType: string;
  registrationNumber: string;
  contactPerson: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  evaluationType: string;
  overallScore: number;
  status: 'completed' | 'in_progress' | 'overdue' | 'requires_improvement' | 'excellent' | 'poor';
  evaluationDate: string;
  dueDate?: string;
  evaluatedBy: string;
  reviewedBy?: string;
  approvedBy?: string;
  category: string;
  businessType: string;
  contractValue: number;
  evaluationPeriod: string;
  nextEvaluationDate: string;
  improvementAreas: string[];
  strengths: string[];
  recommendations: string[];
  criteriaScores: {
    quality: number;
    delivery: number;
    pricing: number;
    service: number;
    innovation: number;
    sustainability: number;
  };
  kpiMetrics: {
    onTimeDelivery: number;
    qualityRating: number;
    responsiveness: number;
    technicalCapability: number;
    costCompetitiveness: number;
    complianceRate: number;
  };
  historicalScores: Array<{
    date: string;
    score: number;
    period: string;
  }>;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  performanceTrend: 'improving' | 'stable' | 'declining';
  totalValue: number;
  lastUpdated: string;
}

// Comprehensive sample data - 15 detailed evaluations
const sampleEvaluations: VendorEvaluation[] = [
  // Excellent Performers - 3 examples
  {
    id: 'eval-001',
    vendorName: 'PT Global Manufacturing Solutions',
    companyType: 'PT',
    registrationNumber: 'REG-GMS-2024-001',
    contactPerson: 'Robert Wilson',
    email: 'robert.wilson@globalmanufacturing.co.id',
    phone: '+62 21 7778888',
    website: 'www.globalmanufacturing.co.id',
    address: 'Jl. Raya Cikarang KM 35, West Java',
    evaluationType: 'Annual Performance Review',
    overallScore: 92,
    status: 'excellent',
    evaluationDate: '2024-02-15',
    evaluatedBy: 'Jennifer Liu',
    reviewedBy: 'Michael Chen',
    approvedBy: 'Sarah Johnson',
    category: 'Manufacturing Equipment',
    businessType: 'Manufacturing Equipment Supplier',
    contractValue: 85000000000,
    evaluationPeriod: 'FY 2023-2024',
    nextEvaluationDate: '2025-02-15',
    improvementAreas: [],
    strengths: ['Exceptional Quality Management', 'Innovation Leadership', 'Sustainable Practices', 'Excellent Customer Service'],
    recommendations: ['Maintain current standards', 'Explore new technology partnerships', 'Expand service offerings'],
    criteriaScores: {
      quality: 95,
      delivery: 88,
      pricing: 85,
      service: 96,
      innovation: 92,
      sustainability: 90
    },
    kpiMetrics: {
      onTimeDelivery: 97,
      qualityRating: 95,
      responsiveness: 94,
      technicalCapability: 92,
      costCompetitiveness: 85,
      complianceRate: 100
    },
    historicalScores: [
      { date: '2023-02', score: 88, period: 'Q1 2023' },
      { date: '2023-05', score: 90, period: 'Q2 2023' },
      { date: '2023-08', score: 91, period: 'Q3 2023' },
      { date: '2023-11', score: 89, period: 'Q4 2023' },
      { date: '2024-02', score: 92, period: 'Q1 2024' }
    ],
    riskLevel: 'low',
    performanceTrend: 'improving',
    totalValue: 85000000000,
    lastUpdated: '2024-02-15'
  },
  {
    id: 'eval-002',
    vendorName: 'PT Technology Systems International',
    companyType: 'PT',
    registrationNumber: 'REG-TSI-2024-002',
    contactPerson: 'James Anderson',
    email: 'james.anderson@techsystems.co.id',
    phone: '+62 21 1112222',
    website: 'www.techsystems.co.id',
    address: 'Jl. International No. 300, Jakarta Pusat',
    evaluationType: 'Semi-Annual Review',
    overallScore: 89,
    status: 'excellent',
    evaluationDate: '2024-02-20',
    evaluatedBy: 'Carlos Rivera',
    reviewedBy: 'Alex Wong',
    approvedBy: 'Michael Chen',
    category: 'IT Solutions',
    businessType: 'Enterprise Technology Solutions',
    contractValue: 45000000000,
    evaluationPeriod: 'H2 2023',
    nextEvaluationDate: '2024-08-20',
    improvementAreas: ['Documentation Timeliness'],
    strengths: ['Technical Excellence', 'Scalable Solutions', 'Strong Support Team', 'Security Compliance'],
    recommendations: ['Enhance project documentation', 'Consider expanding service portfolio', 'Maintain security certifications'],
    criteriaScores: {
      quality: 92,
      delivery: 85,
      pricing: 88,
      service: 90,
      innovation: 94,
      sustainability: 82
    },
    kpiMetrics: {
      onTimeDelivery: 92,
      qualityRating: 94,
      responsiveness: 88,
      technicalCapability: 96,
      costCompetitiveness: 88,
      complianceRate: 95
    },
    historicalScores: [
      { date: '2023-02', score: 85, period: 'H1 2023' },
      { date: '2023-08', score: 87, period: 'H2 2023' },
      { date: '2024-02', score: 89, period: 'H1 2024' }
    ],
    riskLevel: 'low',
    performanceTrend: 'improving',
    totalValue: 45000000000,
    lastUpdated: '2024-02-20'
  },
  {
    id: 'eval-003',
    vendorName: 'CV Quality Assurance Partners',
    companyType: 'CV',
    registrationNumber: 'REG-QAP-2024-003',
    contactPerson: 'Dr. Rina Sari',
    email: 'rina.sari@qualitypartners.co.id',
    phone: '+62 31 4445555',
    website: 'www.qualitypartners.co.id',
    address: 'Jl. Quality No. 88, Surabaya',
    evaluationType: 'Quarterly Assessment',
    overallScore: 87,
    status: 'excellent',
    evaluationDate: '2024-02-25',
    evaluatedBy: 'Dr. Elena Rodriguez',
    reviewedBy: 'Lisa Wong',
    approvedBy: 'Jennifer Liu',
    category: 'Quality Control',
    businessType: 'Quality Control & Testing Services',
    contractValue: 28000000000,
    evaluationPeriod: 'Q1 2024',
    nextEvaluationDate: '2024-05-25',
    improvementAreas: ['Geographic Coverage'],
    strengths: ['ISO 17025 Accreditation', 'Expert Team', 'Advanced Equipment', 'Accurate Reporting'],
    recommendations: ['Expand testing capabilities', 'Consider additional locations', 'Maintain accreditation standards'],
    criteriaScores: {
      quality: 96,
      delivery: 82,
      pricing: 85,
      service: 88,
      innovation: 84,
      sustainability: 87
    },
    kpiMetrics: {
      onTimeDelivery: 89,
      qualityRating: 97,
      responsiveness: 85,
      technicalCapability: 94,
      costCompetitiveness: 84,
      complianceRate: 98
    },
    historicalScores: [
      { date: '2023-05', score: 82, period: 'Q2 2023' },
      { date: '2023-08', score: 84, period: 'Q3 2023' },
      { date: '2023-11', score: 85, period: 'Q4 2023' },
      { date: '2024-02', score: 87, period: 'Q1 2024' }
    ],
    riskLevel: 'low',
    performanceTrend: 'improving',
    totalValue: 28000000000,
    lastUpdated: '2024-02-25'
  },

  // Good Performers - 5 examples
  {
    id: 'eval-004',
    vendorName: 'PT Packaging Solutions Advanced',
    companyType: 'PT',
    registrationNumber: 'REG-PSA-2024-004',
    contactPerson: 'Hendra Gunawan',
    email: 'hendra.gunawan@packagingsolutions.co.id',
    phone: '+62 21 7778899',
    website: 'www.packagingsolutions.co.id',
    address: 'Jl. Kemasan Modern No. 45, Bekasi',
    evaluationType: 'Annual Performance Review',
    overallScore: 78,
    status: 'completed',
    evaluationDate: '2024-01-30',
    evaluatedBy: 'Michael Wong',
    reviewedBy: 'David Kim',
    approvedBy: 'Sarah Martinez',
    category: 'Packaging Materials',
    businessType: 'Packaging & Materials',
    contractValue: 32000000000,
    evaluationPeriod: 'FY 2023',
    nextEvaluationDate: '2025-01-30',
    improvementAreas: ['Innovation Speed', 'Cost Optimization'],
    strengths: ['Sustainable Materials', 'Reliable Delivery', 'Good Quality Control', 'Environmental Focus'],
    recommendations: ['Accelerate R&D initiatives', 'Explore cost reduction opportunities', 'Enhance digital capabilities'],
    criteriaScores: {
      quality: 82,
      delivery: 85,
      pricing: 75,
      service: 80,
      innovation: 70,
      sustainability: 88
    },
    kpiMetrics: {
      onTimeDelivery: 87,
      qualityRating: 84,
      responsiveness: 78,
      technicalCapability: 75,
      costCompetitiveness: 76,
      complianceRate: 92
    },
    historicalScores: [
      { date: '2022-01', score: 75, period: 'FY 2022' },
      { date: '2023-01', score: 76, period: 'FY 2023' },
      { date: '2024-01', score: 78, period: 'FY 2024' }
    ],
    riskLevel: 'low',
    performanceTrend: 'improving',
    totalValue: 32000000000,
    lastUpdated: '2024-01-30'
  },
  {
    id: 'eval-005',
    vendorName: 'CV Steel Works Prima',
    companyType: 'CV',
    registrationNumber: 'REG-SWP-2024-005',
    contactPerson: 'Agus Firmansyah',
    email: 'agus.firmansyah@steelworksprima.co.id',
    phone: '+62 31 9998888',
    website: 'www.steelworksprima.co.id',
    address: 'Jl. Besi Beton No. 67, Sidoarjo',
    evaluationType: 'Semi-Annual Review',
    overallScore: 76,
    status: 'completed',
    evaluationDate: '2024-02-10',
    evaluatedBy: 'David Kim',
    reviewedBy: 'Michael Chen',
    category: 'Raw Materials',
    businessType: 'Steel & Metal Processing',
    contractValue: 58000000000,
    evaluationPeriod: 'H2 2023',
    nextEvaluationDate: '2024-08-10',
    improvementAreas: ['Digital Integration', 'Response Time'],
    strengths: ['Material Quality', 'Production Capacity', 'Technical Expertise', 'Competitive Pricing'],
    recommendations: ['Implement digital tracking', 'Improve communication systems', 'Enhance customer portal'],
    criteriaScores: {
      quality: 85,
      delivery: 78,
      pricing: 82,
      service: 72,
      innovation: 68,
      sustainability: 71
    },
    kpiMetrics: {
      onTimeDelivery: 81,
      qualityRating: 86,
      responsiveness: 72,
      technicalCapability: 84,
      costCompetitiveness: 83,
      complianceRate: 88
    },
    historicalScores: [
      { date: '2023-02', score: 74, period: 'H1 2023' },
      { date: '2023-08', score: 75, period: 'H2 2023' },
      { date: '2024-02', score: 76, period: 'H1 2024' }
    ],
    riskLevel: 'medium',
    performanceTrend: 'stable',
    totalValue: 58000000000,
    lastUpdated: '2024-02-10'
  },
  {
    id: 'eval-006',
    vendorName: 'PT Laboratory Equipment Center',
    companyType: 'PT',
    registrationNumber: 'REG-LEC-2024-006',
    contactPerson: 'Dr. Maria Gonzalez',
    email: 'maria.gonzalez@labequipment.co.id',
    phone: '+62 22 4445555',
    website: 'www.labequipment.co.id',
    address: 'Jl. Sains No. 150, Bandung',
    evaluationType: 'Quarterly Assessment',
    overallScore: 74,
    status: 'completed',
    evaluationDate: '2024-02-12',
    evaluatedBy: 'Dr. Elena Rodriguez',
    category: 'Scientific Equipment',
    businessType: 'Scientific Equipment Supplier',
    contractValue: 22000000000,
    evaluationPeriod: 'Q4 2023',
    nextEvaluationDate: '2024-05-12',
    improvementAreas: ['Installation Timeline', 'Documentation Quality'],
    strengths: ['Technical Expertise', 'Equipment Quality', 'Calibration Services', 'Training Programs'],
    recommendations: ['Streamline installation process', 'Improve technical documentation', 'Expand service coverage'],
    criteriaScores: {
      quality: 88,
      delivery: 70,
      pricing: 72,
      service: 78,
      innovation: 76,
      sustainability: 60
    },
    kpiMetrics: {
      onTimeDelivery: 75,
      qualityRating: 89,
      responsiveness: 76,
      technicalCapability: 88,
      costCompetitiveness: 71,
      complianceRate: 85
    },
    historicalScores: [
      { date: '2023-05', score: 72, period: 'Q2 2023' },
      { date: '2023-08', score: 73, period: 'Q3 2023' },
      { date: '2023-11', score: 74, period: 'Q4 2023' }
    ],
    riskLevel: 'medium',
    performanceTrend: 'stable',
    totalValue: 22000000000,
    lastUpdated: '2024-02-12'
  },
  {
    id: 'eval-007',
    vendorName: 'CV Maintenance Pro Services',
    companyType: 'CV',
    registrationNumber: 'REG-MPS-2024-007',
    contactPerson: 'Indra Kusuma',
    email: 'indra.kusuma@maintenancepro.co.id',
    phone: '+62 21 6667777',
    website: 'www.maintenancepro.co.id',
    address: 'Jl. Workshop No. 89, Tangerang',
    evaluationType: 'Performance Review',
    overallScore: 72,
    status: 'completed',
    evaluationDate: '2024-02-08',
    evaluatedBy: 'Michael Wong',
    category: 'Maintenance Services',
    businessType: 'Industrial Maintenance Services',
    contractValue: 18000000000,
    evaluationPeriod: 'Q4 2023',
    nextEvaluationDate: '2024-05-08',
    improvementAreas: ['Spare Parts Availability', 'Emergency Response'],
    strengths: ['Skilled Technicians', 'Safety Compliance', 'Cost Effectiveness', 'Local Presence'],
    recommendations: ['Improve inventory management', 'Enhance emergency procedures', 'Upgrade equipment'],
    criteriaScores: {
      quality: 75,
      delivery: 78,
      pricing: 80,
      service: 70,
      innovation: 65,
      sustainability: 64
    },
    kpiMetrics: {
      onTimeDelivery: 82,
      qualityRating: 76,
      responsiveness: 68,
      technicalCapability: 72,
      costCompetitiveness: 81,
      complianceRate: 90
    },
    historicalScores: [
      { date: '2023-05', score: 70, period: 'Q2 2023' },
      { date: '2023-08', score: 71, period: 'Q3 2023' },
      { date: '2023-11', score: 72, period: 'Q4 2023' }
    ],
    riskLevel: 'medium',
    performanceTrend: 'stable',
    totalValue: 18000000000,
    lastUpdated: '2024-02-08'
  },
  {
    id: 'eval-008',
    vendorName: 'PT Office Solutions Modern',
    companyType: 'PT',
    registrationNumber: 'REG-OSM-2024-008',
    contactPerson: 'Siti Nurhasanah',
    email: 'siti.nurhasanah@officesolutions.co.id',
    phone: '+62 21 2223333',
    website: 'www.officesolutions.co.id',
    address: 'Jl. Perkantoran No. 25, Jakarta Barat',
    evaluationType: 'Quarterly Assessment',
    overallScore: 70,
    status: 'completed',
    evaluationDate: '2024-02-05',
    evaluatedBy: 'Carlos Rivera',
    category: 'Office Supplies',
    businessType: 'Office Equipment & Supplies',
    contractValue: 16000000000,
    evaluationPeriod: 'Q4 2023',
    nextEvaluationDate: '2024-05-05',
    improvementAreas: ['Product Innovation', 'Digital Services'],
    strengths: ['Wide Product Range', 'Good Distribution', 'Competitive Pricing', 'Reliable Service'],
    recommendations: ['Develop digital solutions', 'Enhance product innovation', 'Improve online platform'],
    criteriaScores: {
      quality: 72,
      delivery: 75,
      pricing: 78,
      service: 68,
      innovation: 62,
      sustainability: 65
    },
    kpiMetrics: {
      onTimeDelivery: 78,
      qualityRating: 73,
      responsiveness: 70,
      technicalCapability: 65,
      costCompetitiveness: 79,
      complianceRate: 82
    },
    historicalScores: [
      { date: '2023-05', score: 69, period: 'Q2 2023' },
      { date: '2023-08', score: 68, period: 'Q3 2023' },
      { date: '2023-11', score: 70, period: 'Q4 2023' }
    ],
    riskLevel: 'medium',
    performanceTrend: 'stable',
    totalValue: 16000000000,
    lastUpdated: '2024-02-05'
  },

  // Requires Improvement - 4 examples
  {
    id: 'eval-009',
    vendorName: 'CV Digital Solutions Express',
    companyType: 'CV',
    registrationNumber: 'REG-DSE-2024-009',
    contactPerson: 'Kevin Pratama',
    email: 'kevin.pratama@digitalsolutions.co.id',
    phone: '+62 22 8889999',
    website: 'www.digitalsolutions.co.id',
    address: 'Jl. Technology Park No. 12, Bandung',
    evaluationType: 'Performance Review',
    overallScore: 65,
    status: 'requires_improvement',
    evaluationDate: '2024-02-18',
    evaluatedBy: 'Sarah Martinez',
    category: 'IT Services',
    businessType: 'Software Development & IT Services',
    contractValue: 24000000000,
    evaluationPeriod: 'Q4 2023',
    nextEvaluationDate: '2024-05-18',
    improvementAreas: ['Project Management', 'Quality Control', 'Communication', 'Documentation'],
    strengths: ['Technical Skills', 'Flexibility', 'Cost Competitive'],
    recommendations: ['Implement formal project management', 'Enhance QA processes', 'Improve client communication', 'Standardize documentation'],
    criteriaScores: {
      quality: 60,
      delivery: 65,
      pricing: 75,
      service: 62,
      innovation: 70,
      sustainability: 58
    },
    kpiMetrics: {
      onTimeDelivery: 68,
      qualityRating: 62,
      responsiveness: 64,
      technicalCapability: 75,
      costCompetitiveness: 78,
      complianceRate: 65
    },
    historicalScores: [
      { date: '2023-05', score: 68, period: 'Q2 2023' },
      { date: '2023-08', score: 66, period: 'Q3 2023' },
      { date: '2023-11', score: 65, period: 'Q4 2023' }
    ],
    riskLevel: 'medium',
    performanceTrend: 'declining',
    totalValue: 24000000000,
    lastUpdated: '2024-02-18'
  },
  {
    id: 'eval-010',
    vendorName: 'UD Konstruksi Mandiri',
    companyType: 'UD',
    registrationNumber: 'REG-KM-2024-010',
    contactPerson: 'Bambang Sutrisno',
    email: 'bambang.sutrisno@konstruksimandiri.co.id',
    phone: '+62 274 333444',
    website: 'www.konstruksimandiri.co.id',
    address: 'Jl. Pembangunan No. 34, Yogyakarta',
    evaluationType: 'Semi-Annual Review',
    overallScore: 62,
    status: 'requires_improvement',
    evaluationDate: '2024-01-25',
    evaluatedBy: 'David Kim',
    category: 'Construction Services',
    businessType: 'Small Construction Services',
    contractValue: 8500000000,
    evaluationPeriod: 'H2 2023',
    nextEvaluationDate: '2024-07-25',
    improvementAreas: ['Safety Management', 'Equipment Modernization', 'Project Planning', 'Quality Standards'],
    strengths: ['Local Knowledge', 'Cost Competitive', 'Flexible'],
    recommendations: ['Implement safety management system', 'Upgrade equipment', 'Enhance project planning capabilities', 'Improve quality control'],
    criteriaScores: {
      quality: 58,
      delivery: 60,
      pricing: 72,
      service: 65,
      innovation: 50,
      sustainability: 55
    },
    kpiMetrics: {
      onTimeDelivery: 65,
      qualityRating: 59,
      responsiveness: 70,
      technicalCapability: 55,
      costCompetitiveness: 75,
      complianceRate: 62
    },
    historicalScores: [
      { date: '2023-01', score: 65, period: 'H1 2023' },
      { date: '2023-07', score: 63, period: 'H2 2023' },
      { date: '2024-01', score: 62, period: 'H1 2024' }
    ],
    riskLevel: 'high',
    performanceTrend: 'declining',
    totalValue: 8500000000,
    lastUpdated: '2024-01-25'
  },
  {
    id: 'eval-011',
    vendorName: 'CV Parts Automotive',
    companyType: 'CV',
    registrationNumber: 'REG-PA-2024-011',
    contactPerson: 'Rudi Hermawan',
    email: 'rudi.hermawan@partsautomotive.co.id',
    phone: '+62 21 4447777',
    website: 'www.partsautomotive.co.id',
    address: 'Jl. Otomotif No. 56, Bekasi',
    evaluationType: 'Quarterly Assessment',
    overallScore: 58,
    status: 'requires_improvement',
    evaluationDate: '2024-02-22',
    evaluatedBy: 'Jennifer Liu',
    category: 'Automotive Parts',
    businessType: 'Automotive Parts Supplier',
    contractValue: 9500000000,
    evaluationPeriod: 'Q1 2024',
    nextEvaluationDate: '2024-05-22',
    improvementAreas: ['Quality Certification', 'Delivery Performance', 'Documentation', 'Customer Service'],
    strengths: ['Product Availability', 'Competitive Pricing'],
    recommendations: ['Obtain quality certifications', 'Improve delivery systems', 'Enhance documentation processes', 'Training for customer service'],
    criteriaScores: {
      quality: 55,
      delivery: 52,
      pricing: 68,
      service: 50,
      innovation: 48,
      sustainability: 45
    },
    kpiMetrics: {
      onTimeDelivery: 58,
      qualityRating: 56,
      responsiveness: 52,
      technicalCapability: 60,
      costCompetitiveness: 72,
      complianceRate: 55
    },
    historicalScores: [
      { date: '2023-05', score: 62, period: 'Q2 2023' },
      { date: '2023-08', score: 60, period: 'Q3 2023' },
      { date: '2023-11', score: 59, period: 'Q4 2023' },
      { date: '2024-02', score: 58, period: 'Q1 2024' }
    ],
    riskLevel: 'high',
    performanceTrend: 'declining',
    totalValue: 9500000000,
    lastUpdated: '2024-02-22'
  },
  {
    id: 'eval-012',
    vendorName: 'PT Energy Solutions Green',
    companyType: 'PT',
    registrationNumber: 'REG-ESG-2024-012',
    contactPerson: 'Made Wijaya',
    email: 'made.wijaya@energysolutions.co.id',
    phone: '+62 361 555666',
    website: 'www.energysolutions.co.id',
    address: 'Jl. Renewable No. 77, Denpasar',
    evaluationType: 'Performance Review',
    overallScore: 64,
    status: 'requires_improvement',
    evaluationDate: '2024-02-14',
    evaluatedBy: 'Sarah Martinez',
    category: 'Energy Solutions',
    businessType: 'Renewable Energy Solutions',
    contractValue: 14000000000,
    evaluationPeriod: 'Q4 2023',
    nextEvaluationDate: '2024-05-14',
    improvementAreas: ['Technical Support', 'System Integration', 'Documentation'],
    strengths: ['Environmental Focus', 'Innovation', 'Long-term Vision'],
    recommendations: ['Strengthen technical support team', 'Improve system integration capabilities', 'Enhance technical documentation'],
    criteriaScores: {
      quality: 70,
      delivery: 62,
      pricing: 65,
      service: 58,
      innovation: 75,
      sustainability: 85
    },
    kpiMetrics: {
      onTimeDelivery: 68,
      qualityRating: 72,
      responsiveness: 60,
      technicalCapability: 68,
      costCompetitiveness: 66,
      complianceRate: 88
    },
    historicalScores: [
      { date: '2023-05', score: 66, period: 'Q2 2023' },
      { date: '2023-08', score: 65, period: 'Q3 2023' },
      { date: '2023-11', score: 64, period: 'Q4 2023' }
    ],
    riskLevel: 'medium',
    performanceTrend: 'declining',
    totalValue: 14000000000,
    lastUpdated: '2024-02-14'
  },

  // Poor Performers - 3 examples
  {
    id: 'eval-013',
    vendorName: 'CV Mitra Sukses Bersama',
    companyType: 'CV',
    registrationNumber: 'REG-MSB-2024-013',
    contactPerson: 'Ahmad Wijaya',
    email: 'ahmad.wijaya@mitrasukses.co.id',
    phone: '+62 31 8889999',
    website: 'www.mitrasukses.co.id',
    address: 'Jl. Perdagangan No. 78, Surabaya',
    evaluationType: 'Performance Review',
    overallScore: 45,
    status: 'poor',
    evaluationDate: '2024-02-20',
    evaluatedBy: 'Michael Chen',
    category: 'Trading & Distribution',
    businessType: 'Trading & Distribution',
    contractValue: 8000000000,
    evaluationPeriod: 'Q4 2023',
    nextEvaluationDate: '2024-05-20',
    improvementAreas: ['Financial Stability', 'Quality Control', 'Delivery Performance', 'Communication', 'Compliance'],
    strengths: ['Local Network'],
    recommendations: ['Financial restructuring required', 'Implement quality management system', 'Upgrade logistics capabilities', 'Improve communication protocols'],
    criteriaScores: {
      quality: 42,
      delivery: 38,
      pricing: 55,
      service: 40,
      innovation: 35,
      sustainability: 35
    },
    kpiMetrics: {
      onTimeDelivery: 45,
      qualityRating: 44,
      responsiveness: 42,
      technicalCapability: 40,
      costCompetitiveness: 58,
      complianceRate: 48
    },
    historicalScores: [
      { date: '2023-05', score: 52, period: 'Q2 2023' },
      { date: '2023-08', score: 48, period: 'Q3 2023' },
      { date: '2023-11', score: 45, period: 'Q4 2023' }
    ],
    riskLevel: 'critical',
    performanceTrend: 'declining',
    totalValue: 8000000000,
    lastUpdated: '2024-02-20'
  },
  {
    id: 'eval-014',
    vendorName: 'UD Furniture Berkah Jaya',
    companyType: 'UD',
    registrationNumber: 'REG-FBJ-2024-014',
    contactPerson: 'Pak Harto Wijaya',
    email: 'harto.wijaya@furnitureberkahjaya.co.id',
    phone: '+62 291 556677',
    website: 'www.furnitureberkahjaya.co.id',
    address: 'Jl. Kayu Manis No. 123, Jepara',
    evaluationType: 'Annual Performance Review',
    overallScore: 48,
    status: 'poor',
    evaluationDate: '2024-01-28',
    evaluatedBy: 'Lisa Martinez',
    category: 'Furniture',
    businessType: 'Furniture Manufacturing',
    contractValue: 12000000000,
    evaluationPeriod: 'FY 2023',
    nextEvaluationDate: '2025-01-28',
    improvementAreas: ['Modern Equipment', 'Quality Standards', 'Design Capabilities', 'Production Planning'],
    strengths: ['Craftsmanship', 'Traditional Skills', 'Cost Competitive'],
    recommendations: ['Modernize production equipment', 'Implement quality standards', 'Enhance design capabilities', 'Improve production planning'],
    criteriaScores: {
      quality: 52,
      delivery: 45,
      pricing: 62,
      service: 44,
      innovation: 38,
      sustainability: 40
    },
    kpiMetrics: {
      onTimeDelivery: 52,
      qualityRating: 54,
      responsiveness: 48,
      technicalCapability: 42,
      costCompetitiveness: 65,
      complianceRate: 50
    },
    historicalScores: [
      { date: '2022-01', score: 51, period: 'FY 2022' },
      { date: '2023-01', score: 49, period: 'FY 2023' },
      { date: '2024-01', score: 48, period: 'FY 2024' }
    ],
    riskLevel: 'high',
    performanceTrend: 'declining',
    totalValue: 12000000000,
    lastUpdated: '2024-01-28'
  },
  {
    id: 'eval-015',
    vendorName: 'CV Logistics Express Basic',
    companyType: 'CV',
    registrationNumber: 'REG-LEB-2024-015',
    contactPerson: 'Dewi Sartika',
    email: 'dewi.sartika@logisticsbasic.co.id',
    phone: '+62 31 7779999',
    website: 'www.logisticsbasic.co.id',
    address: 'Jl. Pelabuhan No. 45, Surabaya',
    evaluationType: 'Semi-Annual Review',
    overallScore: 42,
    status: 'poor',
    evaluationDate: '2024-02-16',
    evaluatedBy: 'Michael Chen',
    category: 'Logistics',
    businessType: 'Logistics & Transportation',
    contractValue: 15000000000,
    evaluationPeriod: 'H2 2023',
    nextEvaluationDate: '2024-08-16',
    improvementAreas: ['Technology Integration', 'Fleet Management', 'Tracking Systems', 'Customer Service', 'Safety Standards'],
    strengths: ['Local Coverage', 'Cost Competitive'],
    recommendations: ['Implement GPS tracking', 'Upgrade fleet management', 'Enhance customer service training', 'Improve safety protocols'],
    criteriaScores: {
      quality: 40,
      delivery: 35,
      pricing: 58,
      service: 38,
      innovation: 32,
      sustainability: 30
    },
    kpiMetrics: {
      onTimeDelivery: 42,
      qualityRating: 41,
      responsiveness: 40,
      technicalCapability: 35,
      costCompetitiveness: 62,
      complianceRate: 45
    },
    historicalScores: [
      { date: '2023-02', score: 48, period: 'H1 2023' },
      { date: '2023-08', score: 45, period: 'H2 2023' },
      { date: '2024-02', score: 42, period: 'H1 2024' }
    ],
    riskLevel: 'critical',
    performanceTrend: 'declining',
    totalValue: 15000000000,
    lastUpdated: '2024-02-16'
  }
];

// Analytics data
const performanceByCategory = [
  { category: 'IT Solutions', avgScore: 77, count: 2, trend: 'up' },
  { category: 'Manufacturing Equipment', avgScore: 92, count: 1, trend: 'up' },
  { category: 'Quality Control', avgScore: 87, count: 1, trend: 'up' },
  { category: 'Raw Materials', avgScore: 76, count: 1, trend: 'stable' },
  { category: 'Office Supplies', avgScore: 70, count: 1, trend: 'stable' },
  { category: 'Construction Services', avgScore: 62, count: 1, trend: 'down' },
  { category: 'Logistics', avgScore: 42, count: 1, trend: 'down' }
];

const monthlyTrends = [
  { month: 'Aug 2023', avgScore: 72, evaluations: 12 },
  { month: 'Sep 2023', avgScore: 74, evaluations: 15 },
  { month: 'Oct 2023', avgScore: 73, evaluations: 18 },
  { month: 'Nov 2023', avgScore: 75, evaluations: 14 },
  { month: 'Dec 2023', avgScore: 76, evaluations: 16 },
  { month: 'Jan 2024', avgScore: 77, evaluations: 13 },
  { month: 'Feb 2024', avgScore: 78, evaluations: 15 }
];

const criteriaAnalysis = [
  { criteria: 'Quality', score: 75 },
  { criteria: 'Delivery', score: 68 },
  { criteria: 'Pricing', score: 72 },
  { criteria: 'Service', score: 69 },
  { criteria: 'Innovation', score: 65 },
  { criteria: 'Sustainability', score: 64 }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export function VendorEvaluationDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showKPIDetails, setShowKPIDetails] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVendor, setSelectedVendor] = useState<string>('');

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
      excellent: { label: 'Excellent', className: 'bg-emerald-100 text-emerald-800', icon: Award },
      completed: { label: 'Good', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      in_progress: { label: 'In Progress', className: 'bg-blue-100 text-blue-800', icon: Clock },
      overdue: { label: 'Overdue', className: 'bg-red-100 text-red-800', icon: AlertTriangle },
      requires_improvement: { label: 'Needs Improvement', className: 'bg-orange-100 text-orange-800', icon: XCircle },
      poor: { label: 'Poor Performance', className: 'bg-red-100 text-red-800', icon: ThumbsDown }
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config] || config.completed;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getPerformanceTrendBadge = (trend: string) => {
    const config = {
      improving: { label: 'Improving', className: 'bg-green-100 text-green-800', icon: TrendingUp },
      stable: { label: 'Stable', className: 'bg-yellow-100 text-yellow-800', icon: Activity },
      declining: { label: 'Declining', className: 'bg-red-100 text-red-800', icon: TrendingDown }
    };
    
    const { label, className, icon: Icon } = config[trend as keyof typeof config] || config.stable;
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getRiskBadge = (risk: string) => {
    const config = {
      low: { label: 'Low Risk', className: 'bg-green-100 text-green-800' },
      medium: { label: 'Medium Risk', className: 'bg-yellow-100 text-yellow-800' },
      high: { label: 'High Risk', className: 'bg-orange-100 text-orange-800' },
      critical: { label: 'Critical Risk', className: 'bg-red-100 text-red-800' }
    };
    
    const { label, className } = config[risk as keyof typeof config] || config.medium;
    return <Badge className={className}>{label}</Badge>;
  };

  // Calculate KPI data
  const completedEvaluations = sampleEvaluations.filter(e => e.status === 'completed' || e.status === 'excellent');
  const averageScore = Math.round(sampleEvaluations.reduce((sum, e) => sum + e.overallScore, 0) / sampleEvaluations.length);
  const overdueEvaluations = sampleEvaluations.filter(e => e.status === 'overdue');
  const needImprovement = sampleEvaluations.filter(e => e.status === 'requires_improvement' || e.status === 'poor');
  const excellentPerformers = sampleEvaluations.filter(e => e.status === 'excellent');

  const getDataByKPI = (type: string) => {
    switch (type) {
      case 'completed': return completedEvaluations;
      case 'average_score': return sampleEvaluations;
      case 'excellent': return excellentPerformers;
      case 'need_improvement': return needImprovement;
      default: return [];
    }
  };

  const renderKPIDetailsModal = () => {
    if (!showKPIDetails) return null;
    const data = getDataByKPI(showKPIDetails);
    const titles = {
      completed: 'All Completed Evaluations',
      average_score: 'All Evaluation Scores',
      excellent: 'Excellent Performing Vendors',
      need_improvement: 'Vendors Needing Improvement'
    };

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-7xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{titles[showKPIDetails as keyof typeof titles]}</CardTitle>
                <CardDescription>{data.length} evaluation{data.length !== 1 ? 's' : ''} found</CardDescription>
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
                  <TableHead>Vendor/Supplier</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Risk Level</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((evaluation) => (
                  <TableRow key={evaluation.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{evaluation.vendorName}</div>
                        <div className="text-sm text-muted-foreground">{evaluation.category}</div>
                      </div>
                    </TableCell>
                    <TableCell>{evaluation.evaluationType}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{evaluation.overallScore}/100</span>
                        <Progress value={evaluation.overallScore} className="h-2 w-16" />
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(evaluation.status)}</TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {new Date(evaluation.evaluationDate).toLocaleDateString('id-ID')}
                      </div>
                    </TableCell>
                    <TableCell>{getRiskBadge(evaluation.riskLevel)}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" onClick={() => setSelectedVendor(evaluation.id)}>
                        <Eye className="h-3 w-3" />
                      </Button>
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

  const renderVendorDetailsModal = () => {
    if (!selectedVendor) return null;
    const vendor = sampleEvaluations.find(v => v.id === selectedVendor);
    if (!vendor) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{vendor.vendorName} - Evaluation Details</CardTitle>
                <CardDescription>
                  {vendor.evaluationType} • {vendor.evaluationPeriod} • Score: {vendor.overallScore}/100
                </CardDescription>
              </div>
              <Button variant="outline" onClick={() => setSelectedVendor('')}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Vendor Information */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Vendor/Supplier Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Company Type:</span>
                    <span className="font-medium">{vendor.companyType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Registration:</span>
                    <span className="font-medium">{vendor.registrationNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Contact Person:</span>
                    <span className="font-medium">{vendor.contactPerson}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Email:</span>
                    <span className="font-medium">{vendor.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Phone:</span>
                    <span className="font-medium">{vendor.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Contract Value:</span>
                    <span className="font-medium text-green-600">{formatCurrency(vendor.contractValue)}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Performance Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Overall Score:</span>
                    <span className="font-medium text-2xl">{vendor.overallScore}/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Status:</span>
                    {getStatusBadge(vendor.status)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Risk Level:</span>
                    {getRiskBadge(vendor.riskLevel)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Performance Trend:</span>
                    {getPerformanceTrendBadge(vendor.performanceTrend)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Next Evaluation:</span>
                    <span className="font-medium">{new Date(vendor.nextEvaluationDate).toLocaleDateString('id-ID')}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Criteria Scores */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Evaluation Criteria Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(vendor.criteriaScores).map(([criteria, score]) => (
                    <div key={criteria} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium capitalize">{criteria}:</span>
                        <span className="font-medium">{score}/100</span>
                      </div>
                      <Progress value={score} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Improvement Areas & Strengths */}
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Improvement Areas</CardTitle>
                </CardHeader>
                <CardContent>
                  {vendor.improvementAreas.length > 0 ? (
                    <ul className="space-y-2">
                      {vendor.improvementAreas.map((area, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <AlertTriangle className="h-4 w-4 text-orange-600" />
                          {area}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="text-green-600 text-sm">No improvement areas identified</div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Key Strengths</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {vendor.strengths.map((strength, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Historical Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Historical Performance Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={vendor.historicalScores}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="#8884d8" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-medium">Vendor/Supplier Evaluation Dashboard</h2>
          <p className="text-muted-foreground">Comprehensive vendor/supplier performance evaluation with analytics and insights</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export Report</Button>
          <Button><Plus className="h-4 w-4 mr-2" />New Evaluation</Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowKPIDetails('completed')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <div className="text-2xl font-medium">{completedEvaluations.length}</div>
                <div className="text-sm text-muted-foreground">Completed Evaluations</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowKPIDetails('average_score')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Star className="h-8 w-8 text-yellow-600" />
              <div>
                <div className="text-2xl font-medium">{averageScore}</div>
                <div className="text-sm text-muted-foreground">Average Score</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowKPIDetails('excellent')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Award className="h-8 w-8 text-emerald-600" />
              <div>
                <div className="text-2xl font-medium">{excellentPerformers.length}</div>
                <div className="text-sm text-muted-foreground">Excellent Performers</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowKPIDetails('need_improvement')}>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-8 w-8 text-orange-600" />
              <div>
                <div className="text-2xl font-medium">{needImprovement.length}</div>
                <div className="text-sm text-muted-foreground">Need Improvement</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="evaluations">All Evaluations</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Vendor/Supplier Evaluations</CardTitle>
              <CardDescription>Latest performance evaluations and overall summary</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search evaluations..."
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
                      <TableHead>Vendor/Supplier</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Overall Score</TableHead>
                      <TableHead>Performance Trend</TableHead>
                      <TableHead>Risk Level</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sampleEvaluations.slice(0, 8).map((evaluation) => (
                      <TableRow key={evaluation.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{evaluation.vendorName}</div>
                            <div className="text-sm text-muted-foreground">{evaluation.contactPerson}</div>
                          </div>
                        </TableCell>
                        <TableCell>{evaluation.category}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{evaluation.overallScore}/100</span>
                            <Progress value={evaluation.overallScore} className="h-2 w-16" />
                          </div>
                        </TableCell>
                        <TableCell>{getPerformanceTrendBadge(evaluation.performanceTrend)}</TableCell>
                        <TableCell>{getRiskBadge(evaluation.riskLevel)}</TableCell>
                        <TableCell>{getStatusBadge(evaluation.status)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm" onClick={() => setSelectedVendor(evaluation.id)}>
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

          {/* Quick Performance Overview */}
          <div className="grid grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Performers</CardTitle>
                <CardDescription>Vendors/suppliers with excellent ratings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sampleEvaluations.filter(v => v.status === 'excellent').slice(0, 3).map((vendor) => (
                    <div key={vendor.id} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <div className="font-medium text-sm">{vendor.vendorName}</div>
                        <div className="text-xs text-muted-foreground">{vendor.category}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-green-600">{vendor.overallScore}/100</div>
                        <div className="text-xs text-muted-foreground">{vendor.evaluationType}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Needs Attention</CardTitle>
                <CardDescription>Vendors/suppliers requiring improvement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sampleEvaluations.filter(v => v.status === 'requires_improvement' || v.status === 'poor').slice(0, 3).map((vendor) => (
                    <div key={vendor.id} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <div className="font-medium text-sm">{vendor.vendorName}</div>
                        <div className="text-xs text-muted-foreground">{vendor.category}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-orange-600">{vendor.overallScore}/100</div>
                        <div className="text-xs text-muted-foreground">{vendor.improvementAreas.length} issues</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Category Performance</CardTitle>
                <CardDescription>Average scores by business category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {performanceByCategory.slice(0, 3).map((cat) => (
                    <div key={cat.category} className="flex items-center justify-between p-2 border rounded">
                      <div>
                        <div className="font-medium text-sm">{cat.category}</div>
                        <div className="text-xs text-muted-foreground">{cat.count} vendor{cat.count !== 1 ? 's' : ''}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{cat.avgScore}/100</div>
                        <div className="flex items-center text-xs">
                          {cat.trend === 'up' ? <ArrowUp className="h-3 w-3 text-green-600" /> : 
                           cat.trend === 'down' ? <ArrowDown className="h-3 w-3 text-red-600" /> : 
                           <Activity className="h-3 w-3 text-yellow-600" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="evaluations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>All Vendor/Supplier Evaluations</CardTitle>
              <CardDescription>Comprehensive list of all performance evaluations with detailed tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search all evaluations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Evaluation
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Vendor/Supplier Details</TableHead>
                      <TableHead>Evaluation Information</TableHead>
                      <TableHead>Performance Metrics</TableHead>
                      <TableHead>Financial Impact</TableHead>
                      <TableHead>Status & Risk</TableHead>
                      <TableHead>Timeline</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sampleEvaluations.map((evaluation) => (
                      <TableRow key={evaluation.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{evaluation.vendorName}</div>
                            <div className="text-sm text-muted-foreground">{evaluation.companyType} • {evaluation.businessType}</div>
                            <div className="text-xs text-muted-foreground">{evaluation.contactPerson}</div>
                            <div className="flex items-center gap-1 mt-1">
                              <Phone className="h-3 w-3" />
                              <span className="text-xs">{evaluation.phone}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{evaluation.evaluationType}</div>
                            <div className="text-sm text-muted-foreground">{evaluation.category}</div>
                            <div className="text-xs text-muted-foreground">Period: {evaluation.evaluationPeriod}</div>
                            <div className="text-xs text-blue-600">By: {evaluation.evaluatedBy}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-lg">{evaluation.overallScore}/100</span>
                              <Progress value={evaluation.overallScore} className="h-2 w-16" />
                            </div>
                            <div className="text-xs space-y-1">
                              <div>Quality: {evaluation.criteriaScores.quality}/100</div>
                              <div>Delivery: {evaluation.criteriaScores.delivery}/100</div>
                              <div>Service: {evaluation.criteriaScores.service}/100</div>
                            </div>
                            {getPerformanceTrendBadge(evaluation.performanceTrend)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium text-green-600">{formatCurrency(evaluation.contractValue)}</div>
                            <div className="text-xs text-muted-foreground">Contract Value</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              Cost Rating: {evaluation.criteriaScores.pricing}/100
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            {getStatusBadge(evaluation.status)}
                            {getRiskBadge(evaluation.riskLevel)}
                            <div className="text-xs text-muted-foreground">
                              {evaluation.improvementAreas.length > 0 ? 
                                `${evaluation.improvementAreas.length} improvement area${evaluation.improvementAreas.length !== 1 ? 's' : ''}` :
                                'No issues identified'
                              }
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>Evaluated: {new Date(evaluation.evaluationDate).toLocaleDateString('id-ID')}</div>
                            <div className="text-muted-foreground">
                              Next: {new Date(evaluation.nextEvaluationDate).toLocaleDateString('id-ID')}
                            </div>
                            <div className="text-xs text-blue-600">
                              Updated: {new Date(evaluation.lastUpdated).toLocaleDateString('id-ID')}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Button variant="outline" size="sm" onClick={() => setSelectedVendor(evaluation.id)}>
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <FileText className="h-3 w-3" />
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

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Vendor/Supplier Performance Analysis</CardTitle>
              <CardDescription>Comprehensive performance tracking and trend analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Performance Categories */}
                <Card>
                  <CardHeader>
                    <CardTitle>Performance by Category</CardTitle>
                    <CardDescription>Average performance scores across different business categories</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={performanceByCategory}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="avgScore" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Monthly Performance Trends */}
                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Performance Trends</CardTitle>
                    <CardDescription>Average evaluation scores and evaluation count over time</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={monthlyTrends}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Line yAxisId="left" type="monotone" dataKey="avgScore" stroke="#8884d8" strokeWidth={2} name="Average Score" />
                        <Line yAxisId="right" type="monotone" dataKey="evaluations" stroke="#82ca9d" strokeWidth={2} name="Evaluations Count" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Top and Bottom Performers */}
                <div className="grid grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Top Performing Vendors/Suppliers</CardTitle>
                      <CardDescription>Highest scoring vendors by overall performance</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {sampleEvaluations
                          .sort((a, b) => b.overallScore - a.overallScore)
                          .slice(0, 5)
                          .map((vendor, index) => (
                            <div key={vendor.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                                  index === 0 ? 'bg-yellow-100 text-yellow-800' :
                                  index === 1 ? 'bg-gray-100 text-gray-800' :
                                  index === 2 ? 'bg-orange-100 text-orange-800' :
                                  'bg-blue-100 text-blue-800'
                                }`}>
                                  {index + 1}
                                </div>
                                <div>
                                  <div className="font-medium">{vendor.vendorName}</div>
                                  <div className="text-sm text-muted-foreground">{vendor.category}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-green-600">{vendor.overallScore}/100</div>
                                <div className="text-xs text-muted-foreground">{formatCurrency(vendor.contractValue).slice(0, -3)}M</div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Vendors/Suppliers Needing Attention</CardTitle>
                      <CardDescription>Lowest scoring vendors requiring improvement</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {sampleEvaluations
                          .sort((a, b) => a.overallScore - b.overallScore)
                          .slice(0, 5)
                          .map((vendor, index) => (
                            <div key={vendor.id} className="flex items-center justify-between p-3 border rounded-lg border-orange-200">
                              <div className="flex items-center gap-3">
                                <AlertTriangle className="h-6 w-6 text-orange-600" />
                                <div>
                                  <div className="font-medium">{vendor.vendorName}</div>
                                  <div className="text-sm text-muted-foreground">{vendor.category}</div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="font-medium text-orange-600">{vendor.overallScore}/100</div>
                                <div className="text-xs text-muted-foreground">{vendor.improvementAreas.length} issues</div>
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Performance Distribution */}
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Score Distribution</CardTitle>
                    <CardDescription>Distribution of vendor/supplier performance across score ranges</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-5 gap-4 text-center">
                      <div className="p-4 border rounded-lg bg-emerald-50">
                        <div className="text-2xl font-medium text-emerald-600">
                          {sampleEvaluations.filter(v => v.overallScore >= 90).length}
                        </div>
                        <div className="text-sm text-muted-foreground">Excellent (90-100)</div>
                      </div>
                      <div className="p-4 border rounded-lg bg-green-50">
                        <div className="text-2xl font-medium text-green-600">
                          {sampleEvaluations.filter(v => v.overallScore >= 80 && v.overallScore < 90).length}
                        </div>
                        <div className="text-sm text-muted-foreground">Good (80-89)</div>
                      </div>
                      <div className="p-4 border rounded-lg bg-yellow-50">
                        <div className="text-2xl font-medium text-yellow-600">
                          {sampleEvaluations.filter(v => v.overallScore >= 70 && v.overallScore < 80).length}
                        </div>
                        <div className="text-sm text-muted-foreground">Satisfactory (70-79)</div>
                      </div>
                      <div className="p-4 border rounded-lg bg-orange-50">
                        <div className="text-2xl font-medium text-orange-600">
                          {sampleEvaluations.filter(v => v.overallScore >= 60 && v.overallScore < 70).length}
                        </div>
                        <div className="text-sm text-muted-foreground">Needs Improvement (60-69)</div>
                      </div>
                      <div className="p-4 border rounded-lg bg-red-50">
                        <div className="text-2xl font-medium text-red-600">
                          {sampleEvaluations.filter(v => v.overallScore < 60).length}
                        </div>
                        <div className="text-sm text-muted-foreground">Poor (&lt;60)</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Advanced Vendor/Supplier Analytics</CardTitle>
              <CardDescription>Comprehensive analytics, insights, and performance intelligence</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Analytics KPI Cards */}
                <div className="grid grid-cols-5 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <BarChart3 className="h-6 w-6 text-blue-600" />
                        <div>
                          <div className="font-medium">{sampleEvaluations.length}</div>
                          <div className="text-xs text-muted-foreground">Total Evaluations</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Percent className="h-6 w-6 text-green-600" />
                        <div>
                          <div className="font-medium">{averageScore}%</div>
                          <div className="text-xs text-muted-foreground">Overall Average</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-6 w-6 text-purple-600" />
                        <div>
                          <div className="font-medium">
                            {formatCurrency(sampleEvaluations.reduce((sum, v) => sum + v.contractValue, 0)).slice(0, -3)}M
                          </div>
                          <div className="text-xs text-muted-foreground">Total Contract Value</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-6 w-6 text-emerald-600" />
                        <div>
                          <div className="font-medium">
                            {sampleEvaluations.filter(v => v.performanceTrend === 'improving').length}
                          </div>
                          <div className="text-xs text-muted-foreground">Improving Trend</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Shield className="h-6 w-6 text-red-600" />
                        <div>
                          <div className="font-medium">
                            {sampleEvaluations.filter(v => v.riskLevel === 'high' || v.riskLevel === 'critical').length}
                          </div>
                          <div className="text-xs text-muted-foreground">High Risk</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Criteria Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle>Evaluation Criteria Analysis</CardTitle>
                    <CardDescription>Average performance across different evaluation criteria</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <RadarChart data={criteriaAnalysis}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="criteria" />
                        <PolarRadiusAxis domain={[0, 100]} />
                        <Radar name="Score" dataKey="score" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Risk vs Performance Analysis */}
                <div className="grid grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Risk Level Distribution</CardTitle>
                      <CardDescription>Vendor/supplier distribution by risk levels</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Low Risk', value: sampleEvaluations.filter(v => v.riskLevel === 'low').length, fill: '#22C55E' },
                              { name: 'Medium Risk', value: sampleEvaluations.filter(v => v.riskLevel === 'medium').length, fill: '#EAB308' },
                              { name: 'High Risk', value: sampleEvaluations.filter(v => v.riskLevel === 'high').length, fill: '#F97316' },
                              { name: 'Critical Risk', value: sampleEvaluations.filter(v => v.riskLevel === 'critical').length, fill: '#EF4444' }
                            ]}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({name, value}) => `${name}: ${value}`}
                            outerRadius={80}
                            dataKey="value"
                          >
                            {[0,1,2,3].map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={['#22C55E', '#EAB308', '#F97316', '#EF4444'][index]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Performance Status Distribution</CardTitle>
                      <CardDescription>Vendor/supplier distribution by performance status</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Excellent', value: sampleEvaluations.filter(v => v.status === 'excellent').length, fill: '#10B981' },
                              { name: 'Good', value: sampleEvaluations.filter(v => v.status === 'completed').length, fill: '#22C55E' },
                              { name: 'Needs Improvement', value: sampleEvaluations.filter(v => v.status === 'requires_improvement').length, fill: '#F59E0B' },
                              { name: 'Poor', value: sampleEvaluations.filter(v => v.status === 'poor').length, fill: '#EF4444' }
                            ]}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({name, value}) => `${name}: ${value}`}
                            outerRadius={80}
                            dataKey="value"
                          >
                            {[0,1,2,3].map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={['#10B981', '#22C55E', '#F59E0B', '#EF4444'][index]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Contract Value vs Performance */}
                <Card>
                  <CardHeader>
                    <CardTitle>Contract Value vs Performance Analysis</CardTitle>
                    <CardDescription>Relationship between contract value and vendor/supplier performance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Contract Value Range</TableHead>
                            <TableHead>Vendor Count</TableHead>
                            <TableHead>Average Score</TableHead>
                            <TableHead>Best Performer</TableHead>
                            <TableHead>Total Value</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell>Above 50B IDR</TableCell>
                            <TableCell>3</TableCell>
                            <TableCell>85.7</TableCell>
                            <TableCell>PT Global Manufacturing Solutions (92)</TableCell>
                            <TableCell>{formatCurrency(188000000000)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>20-50B IDR</TableCell>
                            <TableCell>6</TableCell>
                            <TableCell>74.2</TableCell>
                            <TableCell>PT Packaging Solutions Advanced (78)</TableCell>
                            <TableCell>{formatCurrency(164000000000)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>10-20B IDR</TableCell>
                            <TableCell>4</TableCell>
                            <TableCell>66.5</TableCell>
                            <TableCell>PT Office Solutions Modern (70)</TableCell>
                            <TableCell>{formatCurrency(59000000000)}</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Below 10B IDR</TableCell>
                            <TableCell>2</TableCell>
                            <TableCell>53.5</TableCell>
                            <TableCell>CV Parts Automotive (58)</TableCell>
                            <TableCell>{formatCurrency(17500000000)}</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>

                {/* Improvement Opportunities */}
                <Card>
                  <CardHeader>
                    <CardTitle>Most Common Improvement Areas</CardTitle>
                    <CardDescription>Frequently identified improvement areas across vendor/supplier evaluations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { area: 'Quality Control', frequency: 8, percentage: 53 },
                        { area: 'Delivery Performance', frequency: 7, percentage: 47 },
                        { area: 'Communication', frequency: 6, percentage: 40 },
                        { area: 'Documentation', frequency: 5, percentage: 33 },
                        { area: 'Technical Support', frequency: 4, percentage: 27 },
                        { area: 'Innovation', frequency: 3, percentage: 20 }
                      ].map((item) => (
                        <div key={item.area} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <div className="font-medium">{item.area}</div>
                            <div className="text-sm text-muted-foreground">{item.frequency} vendors affected</div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-orange-600">{item.percentage}%</div>
                            <Progress value={item.percentage} className="h-2 w-16" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      {renderKPIDetailsModal()}
      {renderVendorDetailsModal()}
    </div>
  );
}