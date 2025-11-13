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
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from './ui/table';
import { 
  FileText,
  Plus,
  Trash2,
  User,
  CheckCircle,
  Clock,
  AlertTriangle,
  XCircle,
  Building,
  DollarSign,
  Download,
  Printer,
  Send
} from 'lucide-react';

interface PRItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  estimatedPrice: number;
  totalPrice: number;
  description: string;
}

interface ApprovalStep {
  step: number;
  role: string;
  person: string;
  status: 'pending' | 'approved' | 'rejected' | 'waiting';
  date?: string;
  notes?: string;
}

interface PurchaseRequestData {
  prCode: string;
  department: string;
  requester: string;
  requestDate: string;
  requiredDate: string;
  category: string;
  procurementMethod: string;
  items: PRItem[];
  totalAmount: number;
  businessJustification: string;
  status: 'draft' | 'submitted' | 'approved' | 'rejected';
  approvalWorkflow: ApprovalStep[];
}

const procurementMethods = [
  'e-Catalog - Elektronik katalog resmi',
  'Tender Terbuka - Open bidding',
  'e-Bidding - Electronic bidding',
  'Penunjukan Langsung - Direct appointment',
  'Pengadaan Langsung - Direct procurement',
  'Tender Terbatas - Limited tender'
];

const units = [
  'Pcs', 'Unit', 'Set', 'Paket', 'Bulan', 'Tahun', 'Kg', 'Liter', 'Meter', 'Jam'
];

interface PurchaseRequestFormProps {
  onClose: () => void;
  onSubmit: (data: PurchaseRequestData) => void;
  onSaveDraft: (data: PurchaseRequestData) => void;
  initialData?: Partial<PurchaseRequestData>;
}

export function PurchaseRequestForm({ onClose, onSubmit, onSaveDraft, initialData }: PurchaseRequestFormProps) {
  const [formData, setFormData] = useState<PurchaseRequestData>({
    prCode: `PR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`,
    department: initialData?.department || '',
    requester: 'Current User',
    requestDate: new Date().toISOString().split('T')[0],
    requiredDate: '',
    category: initialData?.category || '',
    procurementMethod: '',
    items: [{
      id: '1',
      name: '',
      quantity: 1,
      unit: 'Pcs',
      estimatedPrice: 0,
      totalPrice: 0,
      description: ''
    }],
    totalAmount: 0,
    businessJustification: initialData?.businessJustification || '',
    status: 'draft',
    approvalWorkflow: [
      {
        step: 1,
        role: 'Direct Manager',
        person: 'John Smith',
        status: 'waiting'
      },
      {
        step: 2,
        role: 'Finance Controller',
        person: 'Sarah Johnson',
        status: 'waiting'
      },
      {
        step: 3,
        role: 'Procurement Manager',
        person: 'Michael Chen',
        status: 'waiting'
      }
    ]
  });

  const addItem = () => {
    const newItem: PRItem = {
      id: String(formData.items.length + 1),
      name: '',
      quantity: 1,
      unit: 'Pcs',
      estimatedPrice: 0,
      totalPrice: 0,
      description: ''
    };
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  const removeItem = (id: string) => {
    if (formData.items.length === 1) return;
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
    calculateTotal();
  };

  const updateItem = (id: string, field: keyof PRItem, value: any) => {
    setFormData(prev => {
      const updatedItems = prev.items.map(item => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };
          if (field === 'quantity' || field === 'estimatedPrice') {
            updatedItem.totalPrice = updatedItem.quantity * updatedItem.estimatedPrice;
          }
          return updatedItem;
        }
        return item;
      });
      
      const totalAmount = updatedItems.reduce((sum, item) => sum + item.totalPrice, 0);
      
      return {
        ...prev,
        items: updatedItems,
        totalAmount
      };
    });
  };

  const calculateTotal = () => {
    const total = formData.items.reduce((sum, item) => sum + item.totalPrice, 0);
    setFormData(prev => ({ ...prev, totalAmount: total }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const config = {
      draft: { label: 'Draft', className: 'bg-gray-100 text-gray-800', icon: FileText },
      submitted: { label: 'Submitted', className: 'bg-blue-100 text-blue-800', icon: Send },
      approved: { label: 'Approved', className: 'bg-green-100 text-green-800', icon: CheckCircle },
      rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800', icon: XCircle },
    };
    
    const { label, className, icon: Icon } = config[status as keyof typeof config];
    return (
      <Badge className={className}>
        <Icon className="h-3 w-3 mr-1" />
        {label}
      </Badge>
    );
  };

  const getApprovalStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'rejected': return <XCircle className="h-4 w-4 text-red-600" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />;
      default: return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submittedData = {
      ...formData,
      status: 'submitted' as const,
      approvalWorkflow: formData.approvalWorkflow.map((step, index) => ({
        ...step,
        status: index === 0 ? 'pending' as const : 'waiting' as const
      }))
    };
    onSubmit(submittedData);
  };

  const handleSaveDraft = () => {
    onSaveDraft(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Purchase Request Form
              </CardTitle>
              <CardDescription>
                Create formal purchase request with approval workflow
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              {getStatusBadge(formData.status)}
              <Button variant="outline" onClick={onClose}>
                ✕
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label>Kode PR</Label>
                <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
                  <span className="font-mono font-medium">{formData.prCode}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="department">Departemen Pengusul *</Label>
                <Input
                  id="department"
                  value={formData.department}
                  onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label>Pengusul</Label>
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
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="requiredDate">Tanggal Dibutuhkan *</Label>
                <Input
                  id="requiredDate"
                  type="date"
                  value={formData.requiredDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, requiredDate: e.target.value }))}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label>Kategori Pengadaan *</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="direct">Direct Material</SelectItem>
                    <SelectItem value="indirect">Indirect Material</SelectItem>
                    <SelectItem value="capex">Capital Expenditure</SelectItem>
                    <SelectItem value="services">Services/Consultancy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Procurement Method */}
            <div className="space-y-2">
              <Label>Metode Pengadaan *</Label>
              <Select 
                value={formData.procurementMethod} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, procurementMethod: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih metode pengadaan" />
                </SelectTrigger>
                <SelectContent>
                  {procurementMethods.map((method) => (
                    <SelectItem key={method} value={method}>
                      {method}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Items Table */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Rincian Item</Label>
                <Button type="button" onClick={addItem} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Tambah Item
                </Button>
              </div>
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Item</TableHead>
                    <TableHead>Qty</TableHead>
                    <TableHead>Satuan</TableHead>
                    <TableHead>Harga Estimasi</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Deskripsi</TableHead>
                    <TableHead width="80">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {formData.items.map((item, index) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <Input
                          value={item.name}
                          onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                          placeholder="Nama item"
                          className="min-w-[200px]"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 0)}
                          className="w-20"
                          min="1"
                        />
                      </TableCell>
                      <TableCell>
                        <Select 
                          value={item.unit}
                          onValueChange={(value) => updateItem(item.id, 'unit', value)}
                        >
                          <SelectTrigger className="w-20">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {units.map((unit) => (
                              <SelectItem key={unit} value={unit}>
                                {unit}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.estimatedPrice}
                          onChange={(e) => updateItem(item.id, 'estimatedPrice', parseInt(e.target.value) || 0)}
                          className="min-w-[120px]"
                        />
                      </TableCell>
                      <TableCell>
                        <div className="font-medium min-w-[120px]">
                          {formatCurrency(item.totalPrice)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Input
                          value={item.description}
                          onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                          placeholder="Spesifikasi"
                          className="min-w-[150px]"
                        />
                      </TableCell>
                      <TableCell>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          disabled={formData.items.length === 1}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              {/* Total */}
              <div className="flex justify-end">
                <Card className="w-72">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">Total Amount:</span>
                      <span className="text-lg font-medium text-primary">
                        {formatCurrency(formData.totalAmount)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Business Justification */}
            <div className="space-y-2">
              <Label htmlFor="businessJustification">Justifikasi Bisnis *</Label>
              <Textarea
                id="businessJustification"
                value={formData.businessJustification}
                onChange={(e) => setFormData(prev => ({ ...prev, businessJustification: e.target.value }))}
                rows={3}
                placeholder="Jelaskan alasan bisnis dan dampak dari pengadaan ini..."
                required
              />
            </div>

            {/* Approval Workflow */}
            <div className="space-y-4">
              <Label>Workflow Approval</Label>
              <Card>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {formData.approvalWorkflow.map((step, index) => (
                      <div key={step.step} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                            step.status === 'approved' ? 'bg-green-600 text-white' :
                            step.status === 'rejected' ? 'bg-red-600 text-white' :
                            step.status === 'pending' ? 'bg-yellow-600 text-white' :
                            'bg-gray-300 text-gray-600'
                          }`}>
                            {step.step}
                          </div>
                          {getApprovalStatusIcon(step.status)}
                        </div>
                        
                        <div className="flex-1">
                          <div className="font-medium">{step.role}</div>
                          <div className="text-sm text-muted-foreground">{step.person}</div>
                        </div>
                        
                        <Badge variant={
                          step.status === 'approved' ? 'default' :
                          step.status === 'rejected' ? 'destructive' :
                          step.status === 'pending' ? 'secondary' :
                          'outline'
                        }>
                          {step.status === 'approved' ? 'Approved' :
                           step.status === 'rejected' ? 'Rejected' :
                           step.status === 'pending' ? 'Pending' :
                           'Waiting'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </form>
        </CardContent>

        {/* Form Actions */}
        <div className="border-t p-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              <Button type="button" variant="outline">
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button type="button" variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </div>
            
            <div className="flex gap-3">
              <Button 
                type="button" 
                variant="outline"
                onClick={handleSaveDraft}
              >
                Simpan Draft
              </Button>
              <Button 
                type="submit"
                onClick={handleSubmit}
                disabled={!formData.department || !formData.requiredDate || formData.items.some(item => !item.name)}
              >
                <Send className="h-4 w-4 mr-2" />
                Submit PR
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}