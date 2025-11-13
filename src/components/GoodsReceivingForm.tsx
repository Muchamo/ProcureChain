import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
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
  X,
  Package,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Camera,
  Upload,
  Shield,
  User,
  Calendar,
  MapPin,
  FileText,
  Save,
  Send,
  Clock,
  Scale,
  Star,
  Plus,
  Minus,
  Eye,
  Download,
  Truck,
  Building2,
  Phone,
  Mail
} from 'lucide-react';
import { toast } from 'sonner';

interface GoodsReceivingFormProps {
  grId?: string;
  onClose: () => void;
  onSubmit: (data: any) => void;
  onSaveDraft: (data: any) => void;
}

export function GoodsReceivingForm({ grId, onClose, onSubmit, onSaveDraft }: GoodsReceivingFormProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic Information
    grNumber: 'GR-2024-' + String(Date.now()).slice(-3),
    poNumber: '',
    deliveryNote: '',
    invoice: '',
    vendor: '',
    receivedBy: '',
    receivedDate: new Date().toISOString().split('T')[0],
    deliveryLocation: '',
    warehouse: '',
    
    // Item Details
    items: [{
      id: '1',
      itemCode: '',
      itemName: '',
      description: '',
      specification: '',
      category: '',
      unit: '',
      poQuantity: 0,
      deliveredQuantity: 0,
      acceptedQuantity: 0,
      rejectedQuantity: 0,
      unitPrice: 0,
      totalValue: 0,
      qcRequired: true,
      qcStatus: 'pending',
      qualityChecks: []
    }],
    
    // Quality Control
    qcPerformedBy: '',
    qcDate: '',
    qcNotes: '',
    qcPhotos: [],
    
    // Rejection Details
    rejections: [],
    
    // Documentation
    certificationRequired: false,
    certificationReceived: false,
    certificationDocuments: [],
    
    // Status
    status: 'pending_receiving',
    paymentImpact: 'no_impact'
  });

  const [qualityParameters] = useState([
    { id: 'physical', name: 'Physical Condition', required: 'No damage or defects' },
    { id: 'specifications', name: 'Technical Specifications', required: 'Match PO requirements' },
    { id: 'quantity', name: 'Quantity Accuracy', required: 'Correct count and measurement' },
    { id: 'packaging', name: 'Packaging Integrity', required: 'Proper and intact packaging' },
    { id: 'labeling', name: 'Labeling & Marking', required: 'Correct labels and marks' },
    { id: 'documentation', name: 'Documentation', required: 'Complete certificates and manuals' },
    { id: 'safety', name: 'Safety Compliance', required: 'HSE standards compliance' },
    { id: 'functionality', name: 'Functionality Test', required: 'Basic operation test' }
  ]);

  const [qcResults, setQcResults] = useState(
    qualityParameters.reduce((acc, param) => ({
      ...acc,
      [param.id]: { status: '', actual: '', notes: '' }
    }), {})
  );

  const handleStepChange = (step: number) => {
    setActiveStep(step);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleItemChange = (index: number, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const handleQCResultChange = (parameterId: string, field: string, value: any) => {
    setQcResults(prev => ({
      ...prev,
      [parameterId]: {
        ...prev[parameterId],
        [field]: value
      }
    }));
  };

  const addRejection = () => {
    const newRejection = {
      id: Date.now().toString(),
      type: 'minor',
      category: 'quality',
      description: '',
      quantity: 0,
      unitPrice: 0,
      totalValue: 0,
      action: 'return',
      evidence: [],
      reportedBy: formData.qcPerformedBy,
      reportedAt: new Date().toISOString()
    };
    
    setFormData(prev => ({
      ...prev,
      rejections: [...prev.rejections, newRejection]
    }));
  };

  const removeRejection = (rejectionId: string) => {
    setFormData(prev => ({
      ...prev,
      rejections: prev.rejections.filter(r => r.id !== rejectionId)
    }));
  };

  const calculateTotals = () => {
    const item = formData.items[0];
    if (!item) return { deliveredValue: 0, acceptedValue: 0, rejectedValue: 0 };
    
    const deliveredValue = item.deliveredQuantity * item.unitPrice;
    const acceptedValue = item.acceptedQuantity * item.unitPrice;
    const rejectedValue = item.rejectedQuantity * item.unitPrice;
    
    return { deliveredValue, acceptedValue, rejectedValue };
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleSubmit = () => {
    // Calculate payment impact
    const { rejectedValue } = calculateTotals();
    const paymentImpact = rejectedValue > 0 ? 'payment_hold' : 'cleared';
    
    // Determine final status
    const hasRejections = formData.rejections.length > 0;
    const finalStatus = hasRejections ? 'disputed' : 'completed';
    
    const submissionData = {
      ...formData,
      qcResults,
      paymentImpact,
      status: finalStatus,
      submittedAt: new Date().toISOString()
    };
    
    onSubmit(submissionData);
    toast.success('Goods receiving completed successfully');
  };

  const handleSaveDraft = () => {
    const draftData = {
      ...formData,
      qcResults,
      status: 'draft',
      savedAt: new Date().toISOString()
    };
    
    onSaveDraft(draftData);
    toast.info('Draft saved successfully');
  };

  const renderStepContent = () => {
    switch (activeStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Receiving Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">GR Number</label>
                    <Input 
                      value={formData.grNumber} 
                      onChange={(e) => handleInputChange('grNumber', e.target.value)}
                      className="font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">PO Number</label>
                    <Input 
                      value={formData.poNumber} 
                      onChange={(e) => handleInputChange('poNumber', e.target.value)}
                      placeholder="PO-2024-XXX"
                      className="font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Delivery Note</label>
                    <Input 
                      value={formData.deliveryNote} 
                      onChange={(e) => handleInputChange('deliveryNote', e.target.value)}
                      placeholder="DN-2024-XXX"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Invoice Number</label>
                    <Input 
                      value={formData.invoice} 
                      onChange={(e) => handleInputChange('invoice', e.target.value)}
                      placeholder="INV-2024-XXX"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Delivery Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Vendor</label>
                    <Select value={formData.vendor} onValueChange={(value) => handleInputChange('vendor', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select vendor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vendor-tech-001">PT Tech Solutions Indonesia</SelectItem>
                        <SelectItem value="vendor-furn-001">PT Furniture Nusantara</SelectItem>
                        <SelectItem value="vendor-supp-001">PT Office Supplies Central</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Received By</label>
                    <Input 
                      value={formData.receivedBy} 
                      onChange={(e) => handleInputChange('receivedBy', e.target.value)}
                      placeholder="Name and position"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Received Date</label>
                    <Input 
                      type="date"
                      value={formData.receivedDate} 
                      onChange={(e) => handleInputChange('receivedDate', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Delivery Location</label>
                    <Select value={formData.deliveryLocation} onValueChange={(value) => handleInputChange('deliveryLocation', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="jakarta-ho">Jakarta Head Office</SelectItem>
                        <SelectItem value="jakarta-ops">Jakarta Operations Center</SelectItem>
                        <SelectItem value="surabaya-branch">Surabaya Branch</SelectItem>
                        <SelectItem value="medan-branch">Medan Branch</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Item Verification</CardTitle>
                <CardDescription>Verify quantities and condition of received items</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item Details</TableHead>
                      <TableHead>PO Quantity</TableHead>
                      <TableHead>Delivered Quantity</TableHead>
                      <TableHead>Accepted Quantity</TableHead>
                      <TableHead>Rejected Quantity</TableHead>
                      <TableHead>Unit Price</TableHead>
                      <TableHead>Total Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {formData.items.map((item, index) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="space-y-2">
                            <Input 
                              placeholder="Item Code"
                              value={item.itemCode}
                              onChange={(e) => handleItemChange(index, 'itemCode', e.target.value)}
                              className="font-mono text-sm"
                            />
                            <Input 
                              placeholder="Item Name"
                              value={item.itemName}
                              onChange={(e) => handleItemChange(index, 'itemName', e.target.value)}
                            />
                            <Textarea
                              placeholder="Description"
                              value={item.description}
                              onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                              rows={2}
                            />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Input 
                            type="number"
                            value={item.poQuantity}
                            onChange={(e) => handleItemChange(index, 'poQuantity', parseInt(e.target.value) || 0)}
                          />
                        </TableCell>
                        <TableCell>
                          <Input 
                            type="number"
                            value={item.deliveredQuantity}
                            onChange={(e) => handleItemChange(index, 'deliveredQuantity', parseInt(e.target.value) || 0)}
                          />
                        </TableCell>
                        <TableCell>
                          <Input 
                            type="number"
                            value={item.acceptedQuantity}
                            onChange={(e) => handleItemChange(index, 'acceptedQuantity', parseInt(e.target.value) || 0)}
                          />
                        </TableCell>
                        <TableCell>
                          <Input 
                            type="number"
                            value={item.rejectedQuantity}
                            onChange={(e) => handleItemChange(index, 'rejectedQuantity', parseInt(e.target.value) || 0)}
                          />
                        </TableCell>
                        <TableCell>
                          <Input 
                            type="number"
                            value={item.unitPrice}
                            onChange={(e) => handleItemChange(index, 'unitPrice', parseInt(e.target.value) || 0)}
                          />
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>Delivered: {formatCurrency(item.deliveredQuantity * item.unitPrice)}</div>
                            <div className="text-green-600">Accepted: {formatCurrency(item.acceptedQuantity * item.unitPrice)}</div>
                            {item.rejectedQuantity > 0 && (
                              <div className="text-red-600">Rejected: {formatCurrency(item.rejectedQuantity * item.unitPrice)}</div>
                            )}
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

      case 3:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quality Control Inspection</CardTitle>
                <CardDescription>Perform comprehensive quality checks for received items</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">QC Performed By</label>
                    <Input 
                      value={formData.qcPerformedBy} 
                      onChange={(e) => handleInputChange('qcPerformedBy', e.target.value)}
                      placeholder="QC Inspector name and ID"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">QC Date</label>
                    <Input 
                      type="date"
                      value={formData.qcDate} 
                      onChange={(e) => handleInputChange('qcDate', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Quality Parameters</h4>
                  {qualityParameters.map((param) => (
                    <div key={param.id} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{param.name}</div>
                          <div className="text-sm text-muted-foreground">{param.required}</div>
                        </div>
                        <Select 
                          value={qcResults[param.id]?.status || ''} 
                          onValueChange={(value) => handleQCResultChange(param.id, 'status', value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pass">Pass</SelectItem>
                            <SelectItem value="fail">Fail</SelectItem>
                            <SelectItem value="warning">Warning</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-muted-foreground">Actual Condition</label>
                          <Input 
                            value={qcResults[param.id]?.actual || ''} 
                            onChange={(e) => handleQCResultChange(param.id, 'actual', e.target.value)}
                            placeholder="Describe actual condition"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground">Notes</label>
                          <Input 
                            value={qcResults[param.id]?.notes || ''} 
                            onChange={(e) => handleQCResultChange(param.id, 'notes', e.target.value)}
                            placeholder="Additional notes"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="text-sm font-medium">QC Summary Notes</label>
                  <Textarea
                    value={formData.qcNotes}
                    onChange={(e) => handleInputChange('qcNotes', e.target.value)}
                    placeholder="Overall quality control summary and recommendations"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Rejection Management</CardTitle>
                <CardDescription>Document any rejected items and required actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Rejection Records</h4>
                  <Button onClick={addRejection} variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Rejection
                  </Button>
                </div>

                {formData.rejections.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="h-12 w-12 mx-auto mb-2 text-green-500" />
                    <p>No rejections recorded. All items passed quality control.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {formData.rejections.map((rejection, index) => (
                      <div key={rejection.id} className="p-4 border rounded-lg space-y-4">
                        <div className="flex justify-between items-start">
                          <h5 className="font-medium">Rejection #{index + 1}</h5>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => removeRejection(rejection.id)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="text-sm font-medium">Rejection Type</label>
                            <Select defaultValue="minor">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="minor">Minor</SelectItem>
                                <SelectItem value="major">Major</SelectItem>
                                <SelectItem value="critical">Critical</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Category</label>
                            <Select defaultValue="quality">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="quality">Quality</SelectItem>
                                <SelectItem value="quantity">Quantity</SelectItem>
                                <SelectItem value="specification">Specification</SelectItem>
                                <SelectItem value="packaging">Packaging</SelectItem>
                                <SelectItem value="documentation">Documentation</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="text-sm font-medium">Required Action</label>
                            <Select defaultValue="return">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="return">Return to Vendor</SelectItem>
                                <SelectItem value="replace">Replace Items</SelectItem>
                                <SelectItem value="credit_note">Credit Note</SelectItem>
                                <SelectItem value="discount">Price Discount</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium">Description</label>
                          <Textarea
                            placeholder="Detailed description of the rejection reason"
                            rows={2}
                          />
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="text-sm font-medium">Rejected Quantity</label>
                            <Input type="number" placeholder="0" />
                          </div>
                          <div>
                            <label className="text-sm font-medium">Unit Price</label>
                            <Input type="number" placeholder="0" />
                          </div>
                          <div>
                            <label className="text-sm font-medium">Total Value</label>
                            <Input type="number" placeholder="0" disabled />
                          </div>
                        </div>

                        <div>
                          <label className="text-sm font-medium">Evidence (Photos/Documents)</label>
                          <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                            <Camera className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground mb-2">Upload photos or documents</p>
                            <Button variant="outline" size="sm">
                              <Upload className="h-4 w-4 mr-2" />
                              Upload Files
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );

      case 5:
        const { deliveredValue, acceptedValue, rejectedValue } = calculateTotals();
        
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Summary & Final Review</CardTitle>
                <CardDescription>Review all information before submitting</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Receiving Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>GR Number:</span>
                        <span className="font-mono">{formData.grNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>PO Number:</span>
                        <span className="font-mono">{formData.poNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Vendor:</span>
                        <span>{formData.vendor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Received By:</span>
                        <span>{formData.receivedBy}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Received Date:</span>
                        <span>{formData.receivedDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Financial Impact</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Delivered Value:</span>
                        <span>{formatCurrency(deliveredValue)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-600">Accepted Value:</span>
                        <span className="text-green-600 font-medium">{formatCurrency(acceptedValue)}</span>
                      </div>
                      {rejectedValue > 0 && (
                        <div className="flex justify-between">
                          <span className="text-red-600">Rejected Value:</span>
                          <span className="text-red-600 font-medium">{formatCurrency(rejectedValue)}</span>
                        </div>
                      )}
                      <div className="flex justify-between pt-2 border-t">
                        <span>Payment Status:</span>
                        <Badge className={rejectedValue > 0 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}>
                          {rejectedValue > 0 ? 'On Hold' : 'Cleared'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Quality Control Results</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(qcResults).map(([paramId, result]) => {
                      const param = qualityParameters.find(p => p.id === paramId);
                      if (!param || !result.status) return null;
                      
                      return (
                        <div key={paramId} className="flex justify-between items-center p-2 border rounded">
                          <span className="text-sm">{param.name}</span>
                          <Badge className={
                            result.status === 'pass' ? 'bg-green-100 text-green-800' :
                            result.status === 'fail' ? 'bg-red-100 text-red-800' :
                            'bg-yellow-100 text-yellow-800'
                          }>
                            {result.status}
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {formData.rejections.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="font-medium">Rejection Summary</h4>
                    <div className="space-y-2">
                      {formData.rejections.map((rejection, index) => (
                        <div key={rejection.id} className="p-3 border rounded-lg text-sm">
                          <div className="flex justify-between items-start">
                            <span>Rejection #{index + 1}</span>
                            <Badge className="bg-red-100 text-red-800">
                              {rejection.type}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mt-1">{rejection.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <h4 className="font-medium">Next Actions</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Goods receiving record will be created</span>
                    </div>
                    {rejectedValue > 0 && (
                      <>
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-orange-600" />
                          <span>Payment will be placed on hold for rejected items</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Send className="h-4 w-4 text-blue-600" />
                          <span>Vendor will be automatically notified of rejections</span>
                        </div>
                      </>
                    )}
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-purple-600" />
                      <span>Audit trail will be updated with all activities</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const steps = [
    { number: 1, title: 'Basic Information', description: 'Delivery and receiving details' },
    { number: 2, title: 'Item Verification', description: 'Quantity and condition check' },
    { number: 3, title: 'Quality Control', description: 'Comprehensive QC inspection' },
    { number: 4, title: 'Rejection Management', description: 'Document any rejections' },
    { number: 5, title: 'Review & Submit', description: 'Final review and submission' }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-6xl max-h-[95vh] overflow-y-auto">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <PackageCheck className="h-5 w-5 text-blue-600" />
                Goods Receiving & Quality Control
              </CardTitle>
              <CardDescription>
                Complete goods receiving process with quality control and rejection management
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {/* Step Navigation */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.number} className="flex flex-col items-center">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium cursor-pointer transition-colors ${
                      activeStep === step.number 
                        ? 'bg-blue-600 text-white' 
                        : activeStep > step.number 
                        ? 'bg-green-600 text-white' 
                        : 'bg-muted text-muted-foreground'
                    }`}
                    onClick={() => handleStepChange(step.number)}
                  >
                    {activeStep > step.number ? <CheckCircle className="h-5 w-5" /> : step.number}
                  </div>
                  <div className="text-center mt-2">
                    <div className="text-sm font-medium">{step.title}</div>
                    <div className="text-xs text-muted-foreground">{step.description}</div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`absolute h-0.5 w-24 mt-5 ${activeStep > step.number ? 'bg-green-600' : 'bg-muted'}`} 
                         style={{ left: '50%', transform: 'translateX(-50%)', zIndex: -1 }} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          {renderStepContent()}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t">
            <div className="flex gap-2">
              {activeStep > 1 && (
                <Button variant="outline" onClick={() => handleStepChange(activeStep - 1)}>
                  Previous
                </Button>
              )}
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleSaveDraft}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              
              {activeStep < steps.length ? (
                <Button onClick={() => handleStepChange(activeStep + 1)}>
                  Next
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700">
                  <Send className="h-4 w-4 mr-2" />
                  Complete Receiving
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}