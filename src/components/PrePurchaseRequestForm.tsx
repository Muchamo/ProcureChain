import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  ClipboardList,
  Upload,
  AlertTriangle,
  DollarSign,
  Building,
  Clock,
  CheckCircle,
  User,
  FileText,
  Package,
  Zap
} from 'lucide-react';

interface PrePurchaseRequestData {
  requestName: string;
  category: string;
  urgency: 'normal' | 'urgent' | 'critical';
  estimatedBudget: number;
  budgetType: 'COGS' | 'CAPEX' | 'OPEX';
  costCenter: string;
  businessJustification: string;
  stockAvailability: 'checked' | 'not_checked' | 'not_available';
  attachments: File[];
  supervisor: string;
  department: string;
  requester: string;
  requestDate: string;
}

const categories = [
  'IT Equipment & Software',
  'Office Supplies & Stationery',
  'Facilities & Maintenance',
  'Professional Services',
  'Marketing & Advertising',
  'Travel & Transportation',
  'Training & Development',
  'Raw Materials',
  'Machinery & Equipment',
  'Consulting Services'
];

const costCenters = [
  'IT Department - 1001',
  'Human Resources - 1002',
  'Finance & Accounting - 1003',
  'Operations - 1004',
  'Marketing - 1005',
  'Sales - 1006',
  'R&D - 1007',
  'Production - 1008',
  'Quality Assurance - 1009',
  'Procurement - 1010'
];

const supervisors = [
  'John Smith - IT Director',
  'Sarah Johnson - HR Manager',
  'Michael Chen - Finance Manager',
  'Linda Davis - Operations Manager',
  'Robert Wilson - Marketing Director'
];

interface PrePurchaseRequestFormProps {
  onClose: () => void;
  onSubmit: (data: PrePurchaseRequestData) => void;
  onSaveDraft: (data: PrePurchaseRequestData) => void;
}

export function PrePurchaseRequestForm({ onClose, onSubmit, onSaveDraft }: PrePurchaseRequestFormProps) {
  const [formData, setFormData] = useState<PrePurchaseRequestData>({
    requestName: '',
    category: '',
    urgency: 'normal',
    estimatedBudget: 0,
    budgetType: 'OPEX',
    costCenter: '',
    businessJustification: '',
    stockAvailability: 'not_checked',
    attachments: [],
    supervisor: '',
    department: '',
    requester: 'Current User',
    requestDate: new Date().toISOString().split('T')[0],
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'urgent': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      default: return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    }
  };

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'critical': return <Zap className="h-4 w-4" />;
      case 'urgent': return <AlertTriangle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStockStatusColor = (status: string) => {
    switch (status) {
      case 'checked': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'not_available': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getCompletionPercentage = () => {
    const fields = [
      formData.requestName,
      formData.category,
      formData.costCenter,
      formData.businessJustification,
      formData.supervisor
    ];
    const filledFields = fields.filter(field => field.length > 0).length;
    return (filledFields / fields.length) * 100;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleSaveDraft = () => {
    onSaveDraft(formData);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="h-5 w-5" />
              <h3 className="text-lg font-medium">Informasi Dasar Kebutuhan</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="requestName">Nama Kebutuhan / Proyek *</Label>
                <Input
                  id="requestName"
                  value={formData.requestName}
                  onChange={(e) => setFormData(prev => ({ ...prev, requestName: e.target.value }))}
                  placeholder="Contoh: Laptop untuk tim development Q2 2024"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="department">Departemen Pengusul</Label>
                <Input
                  id="department"
                  value={formData.department}
                  onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                  placeholder="IT Department"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Kategori Barang/Jasa *</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Tingkat Urgensi *</Label>
                <Select 
                  value={formData.urgency} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, urgency: value as any }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normal">Normal - Standar procurement timeline</SelectItem>
                    <SelectItem value="urgent">Urgent - Diperlukan segera</SelectItem>
                    <SelectItem value="critical">Critical - Emergency procurement</SelectItem>
                  </SelectContent>
                </Select>
                {formData.urgency && (
                  <Badge className={getUrgencyColor(formData.urgency)}>
                    {getUrgencyIcon(formData.urgency)}
                    <span className="ml-1">
                      {formData.urgency === 'critical' ? 'Critical Priority' :
                       formData.urgency === 'urgent' ? 'Urgent Priority' :
                       'Normal Priority'}
                    </span>
                  </Badge>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="requester">Nama Pengusul</Label>
                <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
                  <User className="h-4 w-4" />
                  <span>{formData.requester}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="requestDate">Tanggal Pengajuan</Label>
                <Input
                  id="requestDate"
                  type="date"
                  value={formData.requestDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, requestDate: e.target.value }))}
                />
              </div>
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="h-5 w-5" />
              <h3 className="text-lg font-medium">Anggaran & Justifikasi</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="estimatedBudget">Estimasi Anggaran *</Label>
                <Input
                  id="estimatedBudget"
                  type="number"
                  value={formData.estimatedBudget}
                  onChange={(e) => setFormData(prev => ({ ...prev, estimatedBudget: parseInt(e.target.value) || 0 }))}
                  placeholder="0"
                />
                {formData.estimatedBudget > 0 && (
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(formData.estimatedBudget)}
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label>Jenis Anggaran</Label>
                <Select 
                  value={formData.budgetType} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, budgetType: value as any }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="COGS">COGS - Cost of Goods Sold</SelectItem>
                    <SelectItem value="CAPEX">CAPEX - Capital Expenditure</SelectItem>
                    <SelectItem value="OPEX">OPEX - Operational Expenditure</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2 col-span-2">
                <Label>Sumber Dana / Cost Center *</Label>
                <Select 
                  value={formData.costCenter} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, costCenter: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih cost center" />
                  </SelectTrigger>
                  <SelectContent>
                    {costCenters.map((center) => (
                      <SelectItem key={center} value={center}>
                        {center}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="businessJustification">Alasan Kebutuhan / Justifikasi Bisnis *</Label>
              <Textarea
                id="businessJustification"
                value={formData.businessJustification}
                onChange={(e) => setFormData(prev => ({ ...prev, businessJustification: e.target.value }))}
                rows={4}
                placeholder="Jelaskan alasan mengapa item ini diperlukan, dampak bisnis, ROI yang diharapkan, atau konsekuensi jika tidak dipenuhi..."
                required
              />
            </div>
            
            <div className="space-y-4">
              <Label>Status Ketersediaan Stok</Label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: 'not_checked', label: 'Belum Dicek', icon: Package },
                  { value: 'checked', label: 'Tersedia di Stok', icon: CheckCircle },
                  { value: 'not_available', label: 'Tidak Tersedia', icon: AlertTriangle },
                ].map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, stockAvailability: value as any }))}
                    className={`p-3 rounded-lg border-2 text-center transition-colors ${
                      formData.stockAvailability === value
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Icon className="h-6 w-6 mx-auto mb-2" />
                    <div className="text-sm font-medium">{label}</div>
                  </button>
                ))}
              </div>
              
              {formData.stockAvailability && (
                <Badge className={getStockStatusColor(formData.stockAvailability)}>
                  {formData.stockAvailability === 'checked' ? 'Item tersedia di inventory' :
                   formData.stockAvailability === 'not_available' ? 'Perlu procurement eksternal' :
                   'Status stok belum diverifikasi'}
                </Badge>
              )}
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Building className="h-5 w-5" />
              <h3 className="text-lg font-medium">Dokumen & Approval</h3>
            </div>
            
            <div className="space-y-2">
              <Label>Disposisi ke Atasan Langsung *</Label>
              <Select 
                value={formData.supervisor} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, supervisor: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih atasan untuk approval" />
                </SelectTrigger>
                <SelectContent>
                  {supervisors.map((supervisor) => (
                    <SelectItem key={supervisor} value={supervisor}>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs">
                            {supervisor.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        {supervisor}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Attachment Referensi</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">
                  Upload dokumen pendukung (PDF, gambar, spesifikasi)
                </p>
                <Button variant="outline" size="sm">
                  Pilih File
                </Button>
              </div>
            </div>
            
            {/* Summary Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Ringkasan Pengajuan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Nama Kebutuhan:</span>
                    <div className="font-medium">{formData.requestName || 'Belum diisi'}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Kategori:</span>
                    <div className="font-medium">{formData.category || 'Belum dipilih'}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Estimasi Budget:</span>
                    <div className="font-medium">
                      {formData.estimatedBudget > 0 ? formatCurrency(formData.estimatedBudget) : 'Belum diisi'}
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Cost Center:</span>
                    <div className="font-medium">{formData.costCenter || 'Belum dipilih'}</div>
                  </div>
                </div>
                
                {formData.urgency && (
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-sm">Priority:</span>
                    <Badge className={getUrgencyColor(formData.urgency)}>
                      {getUrgencyIcon(formData.urgency)}
                      <span className="ml-1">{formData.urgency.toUpperCase()}</span>
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5" />
                Pra-Purchase Request Form
              </CardTitle>
              <CardDescription>
                Inisiasi kebutuhan procurement - Step {currentStep} of {totalSteps}
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onClose}>
              ✕
            </Button>
          </div>
          
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Kelengkapan Form</span>
              <span className="text-sm font-medium">{Math.round(getCompletionPercentage())}%</span>
            </div>
            <Progress value={getCompletionPercentage()} className="h-2" />
          </div>
          
          {/* Step Progress */}
          <div className="flex items-center gap-4 mt-4">
            {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
              <div
                key={step}
                className={`flex items-center gap-2 ${step === currentStep ? 'text-primary' : 
                  step < currentStep ? 'text-green-600' : 'text-muted-foreground'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === currentStep ? 'bg-primary text-primary-foreground' :
                  step < currentStep ? 'bg-green-600 text-white' :
                  'bg-muted'
                }`}>
                  {step < currentStep ? <CheckCircle className="h-4 w-4" /> : step}
                </div>
                <span className="text-sm font-medium">
                  {step === 1 ? 'Info Dasar' :
                   step === 2 ? 'Anggaran' :
                   'Dokumen'}
                </span>
              </div>
            ))}
          </div>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit}>
            {renderStepContent()}
          </form>
        </CardContent>

        {/* Form Actions */}
        <div className="border-t p-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              {currentStep > 1 && (
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                >
                  Sebelumnya
                </Button>
              )}
            </div>
            
            <div className="flex gap-3">
              <Button 
                type="button" 
                variant="outline"
                onClick={handleSaveDraft}
              >
                Simpan Draft
              </Button>
              
              {currentStep < totalSteps ? (
                <Button 
                  type="button"
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  disabled={currentStep === 1 && (!formData.requestName || !formData.category)}
                >
                  Selanjutnya
                </Button>
              ) : (
                <Button 
                  type="submit"
                  onClick={handleSubmit}
                  disabled={!formData.supervisor}
                >
                  Submit Pra-PR
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}