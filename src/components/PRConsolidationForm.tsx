import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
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
  Combine,
  Calculator,
  Check,
  ArrowRight,
  Package,
  DollarSign,
  Calendar,
  Building2,
  User,
  FileText,
  Truck,
  Target,
  AlertTriangle,
  Info,
  CheckCircle
} from 'lucide-react';
import { toast } from 'sonner';

interface ConsolidationFormData {
  consolidationName: string;
  itemCode: string;
  itemName: string;
  category: string;
  totalQuantity: number;
  unit: string;
  estimatedUnitPrice: number;
  currentUnitPrice: number;
  selectedVendor: string;
  paymentTerms: string;
  deliveryTerms: string;
  expectedDeliveryDate: string;
  consolidationReason: string;
  businessJustification: string;
  riskAssessment: string;
  selectedPRs: string[];
  approverComments: string;
  specialInstructions: string;
}

interface ConsolidationPRData {
  id: string;
  prNumber: string;
  department: string;
  requestedBy: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
  requiredDate: string;
  deliveryLocation: string;
  costCenter: string;
  budgetCode: string;
  selected: boolean;
}

interface PRConsolidationFormProps {
  onClose: () => void;
  onSubmit: (data: ConsolidationFormData) => void;
  onSaveDraft: (data: ConsolidationFormData) => void;
  initialData?: Partial<ConsolidationFormData>;
  consolidationGroup?: any;
}

export function PRConsolidationForm({ 
  onClose, 
  onSubmit, 
  onSaveDraft, 
  initialData,
  consolidationGroup 
}: PRConsolidationFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ConsolidationFormData>({
    consolidationName: initialData?.consolidationName || '',
    itemCode: initialData?.itemCode || 'LAP-BUS-001',
    itemName: initialData?.itemName || 'Business Laptop Standard',
    category: initialData?.category || 'IT Equipment',
    totalQuantity: initialData?.totalQuantity || 15,
    unit: initialData?.unit || 'Units',
    estimatedUnitPrice: initialData?.estimatedUnitPrice || 20000000,
    currentUnitPrice: initialData?.currentUnitPrice || 22000000,
    selectedVendor: initialData?.selectedVendor || '',
    paymentTerms: initialData?.paymentTerms || '30 days',
    deliveryTerms: initialData?.deliveryTerms || 'FOB Destination',
    expectedDeliveryDate: initialData?.expectedDeliveryDate || '2024-04-15',
    consolidationReason: initialData?.consolidationReason || '',
    businessJustification: initialData?.businessJustification || '',
    riskAssessment: initialData?.riskAssessment || '',
    selectedPRs: initialData?.selectedPRs || [],
    approverComments: initialData?.approverComments || '',
    specialInstructions: initialData?.specialInstructions || ''
  });

  // Sample PR data for consolidation
  const [prData, setPrData] = useState<ConsolidationPRData[]>([
    {
      id: 'pr-001',
      prNumber: 'PR-2024-045',
      department: 'Sales',
      requestedBy: 'Amanda Wilson',
      quantity: 5,
      unitPrice: 22000000,
      totalValue: 110000000,
      requiredDate: '2024-04-01',
      deliveryLocation: 'Jakarta Head Office',
      costCenter: 'CC-SALES-2024',
      budgetCode: 'CAPEX-SALES-2024',
      selected: true
    },
    {
      id: 'pr-002',
      prNumber: 'PR-2024-048',
      department: 'R&D',
      requestedBy: 'Dr. Kevin Park',
      quantity: 7,
      unitPrice: 22000000,
      totalValue: 154000000,
      requiredDate: '2024-04-05',
      deliveryLocation: 'Jakarta R&D Center',
      costCenter: 'CC-RND-2024',
      budgetCode: 'CAPEX-RND-2024',
      selected: true
    },
    {
      id: 'pr-003',
      prNumber: 'PR-2024-052',
      department: 'HR',
      requestedBy: 'Sarah Martinez',
      quantity: 3,
      unitPrice: 22000000,
      totalValue: 66000000,
      requiredDate: '2024-04-10',
      deliveryLocation: 'Jakarta Head Office',
      costCenter: 'CC-HRD-2024',
      budgetCode: 'CAPEX-HRD-2024',
      selected: true
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const calculateSavings = () => {
    const selectedPRs = prData.filter(pr => pr.selected);
    const totalCurrentValue = selectedPRs.reduce((sum, pr) => sum + pr.totalValue, 0);
    const totalQuantity = selectedPRs.reduce((sum, pr) => sum + pr.quantity, 0);
    const estimatedValue = totalQuantity * formData.estimatedUnitPrice;
    const savings = totalCurrentValue - estimatedValue;
    const savingsPercentage = (savings / totalCurrentValue) * 100;
    
    return {
      totalCurrentValue,
      estimatedValue,
      savings,
      savingsPercentage,
      totalQuantity
    };
  };

  const handlePRSelection = (prId: string, selected: boolean) => {
    setPrData(prevData => 
      prevData.map(pr => 
        pr.id === prId ? { ...pr, selected } : pr
      )
    );
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    const selectedPRNumbers = prData.filter(pr => pr.selected).map(pr => pr.prNumber);
    const finalData = {
      ...formData,
      selectedPRs: selectedPRNumbers,
      totalQuantity: calculateSavings().totalQuantity
    };
    
    onSubmit(finalData);
    toast.success('Consolidation submitted successfully! PO will be generated automatically.');
  };

  const handleSaveDraft = () => {
    const selectedPRNumbers = prData.filter(pr => pr.selected).map(pr => pr.prNumber);
    const draftData = {
      ...formData,
      selectedPRs: selectedPRNumbers,
      totalQuantity: calculateSavings().totalQuantity
    };
    
    onSaveDraft(draftData);
    toast.success('Draft saved successfully!');
  };

  const savings = calculateSavings();

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-medium mb-4">Select Purchase Requests for Consolidation</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Choose which purchase requests to include in this consolidation. All selected PRs must have compatible specifications and vendors.
        </p>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">Select</TableHead>
            <TableHead>PR Number</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Requested By</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Unit Price</TableHead>
            <TableHead>Total Value</TableHead>
            <TableHead>Required Date</TableHead>
            <TableHead>Delivery Location</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {prData.map((pr) => (
            <TableRow key={pr.id}>
              <TableCell>
                <Checkbox 
                  checked={pr.selected}
                  onCheckedChange={(checked) => handlePRSelection(pr.id, checked as boolean)}
                />
              </TableCell>
              <TableCell className="font-mono">{pr.prNumber}</TableCell>
              <TableCell>{pr.department}</TableCell>
              <TableCell>{pr.requestedBy}</TableCell>
              <TableCell>{pr.quantity} {formData.unit}</TableCell>
              <TableCell>{formatCurrency(pr.unitPrice)}</TableCell>
              <TableCell className="font-medium">{formatCurrency(pr.totalValue)}</TableCell>
              <TableCell>{new Date(pr.requiredDate).toLocaleDateString('id-ID')}</TableCell>
              <TableCell>{pr.deliveryLocation}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Consolidation Summary */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardContent className="p-4">
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-muted-foreground">Selected PRs</div>
              <div className="font-medium">{prData.filter(pr => pr.selected).length} of {prData.length}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Total Quantity</div>
              <div className="font-medium">{savings.totalQuantity} {formData.unit}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Current Total Value</div>
              <div className="font-medium">{formatCurrency(savings.totalCurrentValue)}</div>
            </div>
            <div>
              <div className="text-muted-foreground">Estimated Savings</div>
              <div className="font-medium text-green-600">{formatCurrency(savings.savings)} ({savings.savingsPercentage.toFixed(1)}%)</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-medium mb-4">Consolidation Details</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Configure the consolidation parameters and pricing information.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="consolidationName">Consolidation Name</Label>
            <Input
              id="consolidationName"
              value={formData.consolidationName}
              onChange={(e) => setFormData(prev => ({ ...prev, consolidationName: e.target.value }))}
              placeholder="Enter consolidation name"
            />
          </div>

          <div>
            <Label htmlFor="itemCode">Item Code</Label>
            <Input
              id="itemCode"
              value={formData.itemCode}
              onChange={(e) => setFormData(prev => ({ ...prev, itemCode: e.target.value }))}
              readOnly
            />
          </div>

          <div>
            <Label htmlFor="itemName">Item Name</Label>
            <Input
              id="itemName"
              value={formData.itemName}
              onChange={(e) => setFormData(prev => ({ ...prev, itemName: e.target.value }))}
              readOnly
            />
          </div>

          <div>
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              value={formData.category}
              readOnly
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="totalQuantity">Total Quantity</Label>
            <Input
              id="totalQuantity"
              value={`${savings.totalQuantity} ${formData.unit}`}
              readOnly
            />
          </div>

          <div>
            <Label htmlFor="currentUnitPrice">Current Unit Price</Label>
            <Input
              id="currentUnitPrice"
              value={formatCurrency(formData.currentUnitPrice)}
              readOnly
            />
          </div>

          <div>
            <Label htmlFor="estimatedUnitPrice">Estimated Unit Price (After Consolidation)</Label>
            <Input
              id="estimatedUnitPrice"
              type="number"
              value={formData.estimatedUnitPrice}
              onChange={(e) => setFormData(prev => ({ ...prev, estimatedUnitPrice: Number(e.target.value) }))}
            />
          </div>

          <div>
            <Label htmlFor="expectedDeliveryDate">Expected Delivery Date</Label>
            <Input
              id="expectedDeliveryDate"
              type="date"
              value={formData.expectedDeliveryDate}
              onChange={(e) => setFormData(prev => ({ ...prev, expectedDeliveryDate: e.target.value }))}
            />
          </div>
        </div>
      </div>

      {/* Savings Calculation */}
      <Card className="border-green-200 bg-green-50/50">
        <CardContent className="p-4">
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <Calculator className="h-4 w-4" />
            Consolidation Benefits
          </h4>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-muted-foreground">Current Total Cost</div>
              <div className="font-medium">{formatCurrency(savings.totalCurrentValue)}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Estimated Total Cost</div>
              <div className="font-medium">{formatCurrency(savings.estimatedValue)}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Total Savings</div>
              <div className="font-medium text-green-600">{formatCurrency(savings.savings)}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Savings Percentage</div>
              <div className="font-medium text-green-600">{savings.savingsPercentage.toFixed(1)}%</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-medium mb-4">Vendor & Terms Selection</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Select the vendor and define the terms for the consolidated purchase order.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="selectedVendor">Selected Vendor</Label>
            <Select value={formData.selectedVendor} onValueChange={(value) => setFormData(prev => ({ ...prev, selectedVendor: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select vendor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="vendor-1">PT Tech Solutions Indonesia</SelectItem>
                <SelectItem value="vendor-2">CV Digital World</SelectItem>
                <SelectItem value="vendor-3">PT Computer Central</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="paymentTerms">Payment Terms</Label>
            <Select value={formData.paymentTerms} onValueChange={(value) => setFormData(prev => ({ ...prev, paymentTerms: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select payment terms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cash">Cash on Delivery</SelectItem>
                <SelectItem value="15_days">15 days</SelectItem>
                <SelectItem value="30_days">30 days</SelectItem>
                <SelectItem value="45_days">45 days</SelectItem>
                <SelectItem value="60_days">60 days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="deliveryTerms">Delivery Terms</Label>
            <Select value={formData.deliveryTerms} onValueChange={(value) => setFormData(prev => ({ ...prev, deliveryTerms: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select delivery terms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fob_destination">FOB Destination</SelectItem>
                <SelectItem value="fob_origin">FOB Origin</SelectItem>
                <SelectItem value="cif">CIF (Cost, Insurance, Freight)</SelectItem>
                <SelectItem value="dap">DAP (Delivered at Place)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="consolidationReason">Consolidation Reason</Label>
            <Textarea
              id="consolidationReason"
              value={formData.consolidationReason}
              onChange={(e) => setFormData(prev => ({ ...prev, consolidationReason: e.target.value }))}
              placeholder="Explain the reason for consolidation"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="businessJustification">Business Justification</Label>
            <Textarea
              id="businessJustification"
              value={formData.businessJustification}
              onChange={(e) => setFormData(prev => ({ ...prev, businessJustification: e.target.value }))}
              placeholder="Provide business justification for the consolidation"
              rows={4}
            />
          </div>
        </div>
      </div>

      {/* Risk Assessment */}
      <Card className="border-yellow-200 bg-yellow-50/50">
        <CardContent className="p-4">
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Risk Assessment
          </h4>
          <Textarea
            value={formData.riskAssessment}
            onChange={(e) => setFormData(prev => ({ ...prev, riskAssessment: e.target.value }))}
            placeholder="Identify potential risks and mitigation strategies for this consolidation"
            rows={3}
          />
        </CardContent>
      </Card>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-medium mb-4">Review & Submit</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Review all consolidation details before submitting for approval and PO generation.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Package className="h-5 w-5 text-blue-600" />
              <span className="font-medium">Consolidation Overview</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span>{formData.consolidationName || 'Business Laptop Consolidation'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Item:</span>
                <span>{formData.itemName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Quantity:</span>
                <span>{savings.totalQuantity} {formData.unit}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Selected PRs:</span>
                <span>{prData.filter(pr => pr.selected).length}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              <span className="font-medium">Financial Impact</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Cost:</span>
                <span>{formatCurrency(savings.totalCurrentValue)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Cost:</span>
                <span>{formatCurrency(savings.estimatedValue)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Savings:</span>
                <span className="text-green-600 font-medium">{formatCurrency(savings.savings)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Savings %:</span>
                <span className="text-green-600 font-medium">{savings.savingsPercentage.toFixed(1)}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Truck className="h-5 w-5 text-purple-600" />
              <span className="font-medium">Delivery & Terms</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Vendor:</span>
                <span>{formData.selectedVendor === 'vendor-1' ? 'PT Tech Solutions' : formData.selectedVendor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment:</span>
                <span>{formData.paymentTerms}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery:</span>
                <span>{formData.deliveryTerms}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Expected:</span>
                <span>{new Date(formData.expectedDeliveryDate).toLocaleDateString('id-ID')}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Department Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Department Allocation</CardTitle>
          <CardDescription>Breakdown of quantities and budget allocation by department</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Department</TableHead>
                <TableHead>PR Number</TableHead>
                <TableHead>Requested By</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Budget Allocation</TableHead>
                <TableHead>Cost Center</TableHead>
                <TableHead>Delivery Location</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {prData.filter(pr => pr.selected).map((pr) => (
                <TableRow key={pr.id}>
                  <TableCell className="font-medium">{pr.department}</TableCell>
                  <TableCell className="font-mono">{pr.prNumber}</TableCell>
                  <TableCell>{pr.requestedBy}</TableCell>
                  <TableCell>{pr.quantity} {formData.unit}</TableCell>
                  <TableCell>{formatCurrency(pr.quantity * formData.estimatedUnitPrice)}</TableCell>
                  <TableCell>{pr.costCenter}</TableCell>
                  <TableCell>{pr.deliveryLocation}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Final Notes */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <Label htmlFor="approverComments">Approver Comments (Optional)</Label>
          <Textarea
            id="approverComments"
            value={formData.approverComments}
            onChange={(e) => setFormData(prev => ({ ...prev, approverComments: e.target.value }))}
            placeholder="Additional comments for approval process"
            rows={3}
          />
        </div>
        <div>
          <Label htmlFor="specialInstructions">Special Instructions (Optional)</Label>
          <Textarea
            id="specialInstructions"
            value={formData.specialInstructions}
            onChange={(e) => setFormData(prev => ({ ...prev, specialInstructions: e.target.value }))}
            placeholder="Special instructions for vendor or delivery"
            rows={3}
          />
        </div>
      </div>

      {/* Approval Notice */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900">Consolidation Process</h4>
              <p className="text-sm text-blue-700 mt-1">
                Upon submission, this consolidation will be reviewed by the procurement team. 
                If approved, a consolidated purchase order will be automatically generated with 
                department-specific delivery instructions and budget allocations.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-7xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>PR Consolidation Form</CardTitle>
              <CardDescription>
                Consolidate multiple purchase requests to achieve bulk pricing and streamline procurement
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-4 mt-6">
            {[1, 2, 3, 4].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step >= stepNumber 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step > stepNumber ? <Check className="h-4 w-4" /> : stepNumber}
                </div>
                <span className={`text-sm ${step >= stepNumber ? 'text-blue-600' : 'text-gray-600'}`}>
                  {stepNumber === 1 && 'Select PRs'}
                  {stepNumber === 2 && 'Details'}
                  {stepNumber === 3 && 'Terms'}
                  {stepNumber === 4 && 'Review'}
                </span>
                {stepNumber < 4 && <ArrowRight className="h-4 w-4 text-gray-400" />}
              </div>
            ))}
          </div>
        </CardHeader>

        <CardContent>
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
        </CardContent>

        <div className="border-t p-6">
          <div className="flex justify-between">
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleSaveDraft}>
                <FileText className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              {step > 1 && (
                <Button variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
              )}
            </div>
            <div className="flex gap-2">
              {step < 4 ? (
                <Button onClick={handleNext} disabled={step === 1 && prData.filter(pr => pr.selected).length < 2}>
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleSubmit}>
                  <Combine className="h-4 w-4 mr-2" />
                  Submit Consolidation
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}