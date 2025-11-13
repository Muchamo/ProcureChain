import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { 
  Search,
  Plus,
  Minus,
  X,
  FileText,
  Building2,
  User,
  Calendar,
  DollarSign,
  Package,
  Truck,
  CheckCircle,
  AlertCircle,
  Calculator,
  Save,
  Send,
  Eye,
  Edit,
  Trash2,
  Upload,
  Download,
  Mail,
  Phone,
  MapPin,
  Globe,
  Clock,
  Info,
  AlertTriangle,
  Star,
  ThumbsUp,
  Target,
  Award,
  Zap,
  Shield,
  Activity,
  BarChart3,
  TrendingUp,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { toast } from 'sonner';

// Types for Purchase Order Form
interface POItem {
  id: string;
  itemCode: string;
  itemName: string;
  description: string;
  specification: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  deliveryDate: string;
  notes?: string;
}

interface POVendor {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  paymentTerms: string;
  deliveryTerms: string;
  rating: number;
}

interface POFormData {
  poNumber: string;
  title: string;
  description: string;
  department: string;
  requestedBy: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  category: string;
  budgetCode: string;
  expectedDelivery: string;
  deliveryLocation: string;
  paymentTerms: string;
  specialInstructions: string;
  selectedVendor: POVendor | null;
  items: POItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  shippingCost: number;
  totalAmount: number;
}

// Sample vendor data
const sampleVendors: POVendor[] = [
  {
    id: 'vendor-1',
    name: 'PT Steel Indonesia',
    contactPerson: 'John Doe',
    email: 'john@steel-indonesia.com',
    phone: '+62-21-1234567',
    address: 'Jakarta Industrial Estate, Jakarta',
    paymentTerms: '30 days',
    deliveryTerms: 'FOB Destination',
    rating: 4.8
  },
  {
    id: 'vendor-2',
    name: 'CV Office Plus',
    contactPerson: 'Jane Smith',
    email: 'jane@officeplus.com',
    phone: '+62-21-7654321',
    address: 'Surabaya Business District, Surabaya',
    paymentTerms: '45 days',
    deliveryTerms: 'CIF',
    rating: 4.5
  },
  {
    id: 'vendor-3',
    name: 'PT Tech Solutions',
    contactPerson: 'Mike Johnson',
    email: 'mike@techsolutions.com',
    phone: '+62-21-9876543',
    address: 'Bandung Tech Park, Bandung',
    paymentTerms: '60 days',
    deliveryTerms: 'EXW',
    rating: 4.7
  }
];

// Sample PO scenarios
const poScenarios = {
  'steel-plates': {
    title: 'Steel Plate Procurement for Automotive Parts',
    description: 'High-grade steel plates for automotive component manufacturing',
    category: 'Raw Materials',
    items: [
      {
        id: 'item-1',
        itemCode: 'STEEL-5MM-001',
        itemName: 'Steel Plate 5mm',
        description: 'High-grade steel plate for automotive applications',
        specification: '5mm thickness, Grade AISI 1020, Hot Rolled',
        quantity: 100,
        unit: 'Sheet',
        unitPrice: 850000,
        totalPrice: 85000000,
        deliveryDate: '2025-02-15',
        notes: 'Material certification required'
      },
      {
        id: 'item-2',
        itemCode: 'STEEL-3MM-002',
        itemName: 'Steel Plate 3mm',
        description: 'Medium-grade steel plate for secondary components',
        specification: '3mm thickness, Grade AISI 1018, Cold Rolled',
        quantity: 150,
        unit: 'Sheet',
        unitPrice: 520000,
        totalPrice: 78000000,
        deliveryDate: '2025-02-15',
        notes: 'Quality inspection on delivery'
      }
    ],
    vendorId: 'vendor-1'
  },
  'hse-training': {
    title: 'HSE Training Services Contract',
    description: 'Comprehensive health, safety, and environment training program',
    category: 'Services',
    items: [
      {
        id: 'item-1',
        itemCode: 'HSE-BASIC-001',
        itemName: 'Basic HSE Training',
        description: 'Fundamental health and safety training for all employees',
        specification: '8 hours training, certification included, max 25 participants',
        quantity: 4,
        unit: 'Session',
        unitPrice: 12500000,
        totalPrice: 50000000,
        deliveryDate: '2025-02-28',
        notes: 'Training materials in Bahasa Indonesia and English'
      },
      {
        id: 'item-2',
        itemCode: 'HSE-ADV-002',
        itemName: 'Advanced HSE Training',
        description: 'Advanced safety protocols for supervisors and managers',
        specification: '16 hours training, advanced certification, max 15 participants',
        quantity: 2,
        unit: 'Session',
        unitPrice: 18750000,
        totalPrice: 37500000,
        deliveryDate: '2025-03-15',
        notes: 'Include practical safety demonstrations'
      }
    ],
    vendorId: 'vendor-2'
  },
  'office-stationery': {
    title: 'Office Stationery Bulk Procurement',
    description: 'Annual office supplies for administrative operations',
    category: 'Office Supplies',
    items: [
      {
        id: 'item-1',
        itemCode: 'PAPER-A4-001',
        itemName: 'A4 Copy Paper',
        description: 'Premium quality A4 copy paper for office use',
        specification: '80gsm, white, 500 sheets per ream',
        quantity: 100,
        unit: 'Ream',
        unitPrice: 65000,
        totalPrice: 6500000,
        deliveryDate: '2025-02-05',
        notes: 'Eco-friendly paper preferred'
      },
      {
        id: 'item-2',
        itemCode: 'PEN-BALL-002',
        itemName: 'Ballpoint Pens',
        description: 'Blue ink ballpoint pens for general office use',
        specification: 'Medium tip, blue ink, retractable',
        quantity: 500,
        unit: 'Piece',
        unitPrice: 8500,
        totalPrice: 4250000,
        deliveryDate: '2025-02-05',
        notes: 'Bulk packaging preferred'
      },
      {
        id: 'item-3',
        itemCode: 'FOLDER-001',
        itemName: 'File Folders',
        description: 'Manila folders for document organization',
        specification: 'Legal size, manila color, reinforced tabs',
        quantity: 200,
        unit: 'Piece',
        unitPrice: 12500,
        totalPrice: 2500000,
        deliveryDate: '2025-02-05',
        notes: 'Logo printing available'
      }
    ],
    vendorId: 'vendor-2'
  }
};

interface PurchaseOrderFormProps {
  onClose: () => void;
  onSubmit: (data: POFormData) => void;
  onSaveDraft: (data: POFormData) => void;
  scenario?: 'steel-plates' | 'hse-training' | 'office-stationery';
}

export function PurchaseOrderForm({ 
  onClose, 
  onSubmit, 
  onSaveDraft, 
  scenario 
}: PurchaseOrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [showVendorSelection, setShowVendorSelection] = useState(false);
  const [showItemDetails, setShowItemDetails] = useState(false);
  const [selectedItemIndex, setSelectedItemIndex] = useState<number>(-1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSavingDraft, setIsSavingDraft] = useState(false);

  // Initialize form with scenario data if provided
  const initializeFormData = (): POFormData => {
    const baseData: POFormData = {
      poNumber: `PO-2025-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`,
      title: '',
      description: '',
      department: '',
      requestedBy: '',
      priority: 'Medium',
      category: '',
      budgetCode: '',
      expectedDelivery: '',
      deliveryLocation: '',
      paymentTerms: '30 days',
      specialInstructions: '',
      selectedVendor: null,
      items: [],
      subtotal: 0,
      taxRate: 11, // PPN 11%
      taxAmount: 0,
      shippingCost: 0,
      totalAmount: 0
    };

    if (scenario && poScenarios[scenario]) {
      const scenarioData = poScenarios[scenario];
      const vendor = sampleVendors.find(v => v.id === scenarioData.vendorId) || null;
      
      return {
        ...baseData,
        title: scenarioData.title,
        description: scenarioData.description,
        category: scenarioData.category,
        selectedVendor: vendor,
        items: scenarioData.items,
        paymentTerms: vendor?.paymentTerms || '30 days'
      };
    }

    return baseData;
  };

  const [formData, setFormData] = useState<POFormData>(initializeFormData());

  // Calculate totals when items change
  React.useEffect(() => {
    const subtotal = formData.items.reduce((sum, item) => sum + item.totalPrice, 0);
    const taxAmount = (subtotal * formData.taxRate) / 100;
    const totalAmount = subtotal + taxAmount + formData.shippingCost;

    setFormData(prev => ({
      ...prev,
      subtotal,
      taxAmount,
      totalAmount
    }));
  }, [formData.items, formData.taxRate, formData.shippingCost]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleInputChange = (field: keyof POFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleVendorSelect = (vendor: POVendor) => {
    setFormData(prev => ({
      ...prev,
      selectedVendor: vendor,
      paymentTerms: vendor.paymentTerms
    }));
    setShowVendorSelection(false);
  };

  const handleAddItem = () => {
    const newItem: POItem = {
      id: `item-${Date.now()}`,
      itemCode: '',
      itemName: '',
      description: '',
      specification: '',
      quantity: 1,
      unit: 'Piece',
      unitPrice: 0,
      totalPrice: 0,
      deliveryDate: '',
      notes: ''
    };

    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  const handleRemoveItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleItemChange = (index: number, field: keyof POItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => {
        if (i === index) {
          const updatedItem = { ...item, [field]: value };
          if (field === 'quantity' || field === 'unitPrice') {
            updatedItem.totalPrice = updatedItem.quantity * updatedItem.unitPrice;
          }
          return updatedItem;
        }
        return item;
      })
    }));
  };

  const handleItemDetails = (index: number) => {
    setSelectedItemIndex(index);
    setShowItemDetails(true);
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    toast.loading('Creating Purchase Order...', {
      id: 'submit-po-loading'
    });

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      toast.success('✅ Purchase Order created successfully!', {
        id: 'submit-po-loading',
        duration: 4000,
        description: `${formData.poNumber}: ${formData.title} has been created and sent for approval.`,
        action: {
          label: 'View PO',
          onClick: () => console.log('Navigate to PO details')
        }
      });

      onSubmit(formData);
      
    } catch (error) {
      toast.error('Failed to create Purchase Order. Please try again.', {
        id: 'submit-po-loading',
        duration: 4000
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDraft = async () => {
    setIsSavingDraft(true);
    
    toast.loading('Saving draft...', {
      id: 'save-draft-loading'
    });

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('📄 Draft saved successfully!', {
        id: 'save-draft-loading',
        duration: 3000,
        description: `${formData.poNumber} has been saved as draft.`
      });

      onSaveDraft(formData);
      
    } catch (error) {
      toast.error('Failed to save draft. Please try again.', {
        id: 'save-draft-loading',
        duration: 4000
      });
    } finally {
      setIsSavingDraft(false);
    }
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.title && formData.department && formData.requestedBy;
      case 2:
        return formData.selectedVendor !== null;
      case 3:
        return formData.items.length > 0 && formData.items.every(item => 
          item.itemName && item.quantity > 0 && item.unitPrice > 0
        );
      case 4:
        return formData.expectedDelivery && formData.deliveryLocation;
      default:
        return false;
    }
  };

  const getStepIcon = (step: number) => {
    if (currentStep > step) {
      return <CheckCircle className="h-5 w-5 text-green-600" />;
    } else if (currentStep === step) {
      return <div className="h-5 w-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs">{step}</div>;
    } else {
      return <div className="h-5 w-5 bg-gray-300 rounded-full flex items-center justify-center text-white text-xs">{step}</div>;
    }
  };

  const stepTitles = [
    'Basic Information',
    'Vendor Selection',
    'Items & Pricing',
    'Delivery & Terms'
  ];

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Create Purchase Order
            {scenario && (
              <Badge className="ml-2 bg-blue-100 text-blue-800">
                {scenario.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Badge>
            )}
          </DialogTitle>
          <DialogDescription>
            Create a comprehensive purchase order with vendor integration and financial calculations
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center justify-between py-4 border-b">
          {stepTitles.map((title, index) => (
            <div key={index} className="flex items-center">
              <div className="flex items-center gap-2">
                {getStepIcon(index + 1)}
                <span className={`text-sm ${currentStep === index + 1 ? 'font-medium' : 'text-muted-foreground'}`}>
                  {title}
                </span>
              </div>
              {index < stepTitles.length - 1 && (
                <ChevronRight className="h-4 w-4 text-muted-foreground mx-4" />
              )}
            </div>
          ))}
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6 p-1">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">PO Number</label>
                  <Input
                    value={formData.poNumber}
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Priority</label>
                  <Select 
                    value={formData.priority} 
                    onValueChange={(value) => handleInputChange('priority', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">PO Title *</label>
                <Input
                  placeholder="Enter purchase order title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea
                  placeholder="Detailed description of the purchase order"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Department *</label>
                  <Select 
                    value={formData.department} 
                    onValueChange={(value) => handleInputChange('department', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Production">Production</SelectItem>
                      <SelectItem value="Administration">Administration</SelectItem>
                      <SelectItem value="IT">IT</SelectItem>
                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                      <SelectItem value="HR">HR</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <Select 
                    value={formData.category} 
                    onValueChange={(value) => handleInputChange('category', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Raw Materials">Raw Materials</SelectItem>
                      <SelectItem value="Office Supplies">Office Supplies</SelectItem>
                      <SelectItem value="IT Equipment">IT Equipment</SelectItem>
                      <SelectItem value="Services">Services</SelectItem>
                      <SelectItem value="Maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Requested By *</label>
                  <Input
                    placeholder="Enter requestor name"
                    value={formData.requestedBy}
                    onChange={(e) => handleInputChange('requestedBy', e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Budget Code</label>
                  <Input
                    placeholder="Enter budget code"
                    value={formData.budgetCode}
                    onChange={(e) => handleInputChange('budgetCode', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Vendor Selection */}
          {currentStep === 2 && (
            <div className="space-y-6 p-1">
              {formData.selectedVendor ? (
                <Card className="border-green-200 bg-green-50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-green-900">{formData.selectedVendor.name}</h4>
                        <p className="text-sm text-green-700">
                          {formData.selectedVendor.contactPerson} • {formData.selectedVendor.email}
                        </p>
                        <p className="text-sm text-green-700">
                          Payment Terms: {formData.selectedVendor.paymentTerms} • Rating: {formData.selectedVendor.rating}/5
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">{formData.selectedVendor.rating}</span>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => setShowVendorSelection(true)}>
                          Change Vendor
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="text-center py-8">
                  <Building2 className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg mb-2">No vendor selected</p>
                  <p className="text-muted-foreground mb-4">Please select a vendor to continue</p>
                  <Button onClick={() => setShowVendorSelection(true)}>
                    <Building2 className="h-4 w-4 mr-2" />
                    Select Vendor
                  </Button>
                </div>
              )}

              {/* Vendor Selection Modal */}
              {showVendorSelection && (
                <Dialog open={showVendorSelection} onOpenChange={setShowVendorSelection}>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Select Vendor</DialogTitle>
                      <DialogDescription>
                        Choose a vendor from your approved vendor database
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4">
                      <Input placeholder="Search vendors..." />
                      <div className="max-h-80 overflow-y-auto space-y-3">
                        {sampleVendors.map((vendor) => (
                          <Card key={vendor.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleVendorSelect(vendor)}>
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-medium">{vendor.name}</h4>
                                  <p className="text-sm text-muted-foreground">
                                    {vendor.contactPerson} • {vendor.email}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    {vendor.address}
                                  </p>
                                  <div className="flex items-center gap-4 mt-2">
                                    <span className="text-sm">Payment: {vendor.paymentTerms}</span>
                                    <span className="text-sm">Delivery: {vendor.deliveryTerms}</span>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="flex items-center gap-1 mb-2">
                                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                    <span className="font-medium">{vendor.rating}</span>
                                  </div>
                                  <Badge className="bg-green-100 text-green-800">Approved</Badge>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          )}

          {/* Step 3: Items & Pricing */}
          {currentStep === 3 && (
            <div className="space-y-6 p-1">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Purchase Order Items</h3>
                <Button onClick={handleAddItem}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </div>

              {formData.items.length === 0 ? (
                <div className="text-center py-8 border-2 border-dashed rounded-lg">
                  <Package className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg mb-2">No items added</p>
                  <p className="text-muted-foreground mb-4">Add items to continue with the purchase order</p>
                  <Button onClick={handleAddItem}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Item
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {formData.items.map((item, index) => (
                    <Card key={item.id} className="border">
                      <CardContent className="p-4">
                        <div className="grid grid-cols-12 gap-4 items-start">
                          <div className="col-span-3">
                            <label className="text-xs text-muted-foreground">Item Code</label>
                            <Input
                              placeholder="Item code"
                              value={item.itemCode}
                              onChange={(e) => handleItemChange(index, 'itemCode', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div className="col-span-3">
                            <label className="text-xs text-muted-foreground">Item Name *</label>
                            <Input
                              placeholder="Item name"
                              value={item.itemName}
                              onChange={(e) => handleItemChange(index, 'itemName', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="text-xs text-muted-foreground">Quantity *</label>
                            <Input
                              type="number"
                              placeholder="0"
                              value={item.quantity}
                              onChange={(e) => handleItemChange(index, 'quantity', Number(e.target.value))}
                              className="mt-1"
                            />
                          </div>
                          <div className="col-span-1">
                            <label className="text-xs text-muted-foreground">Unit</label>
                            <Select 
                              value={item.unit} 
                              onValueChange={(value) => handleItemChange(index, 'unit', value)}
                            >
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Piece">Piece</SelectItem>
                                <SelectItem value="Set">Set</SelectItem>
                                <SelectItem value="Sheet">Sheet</SelectItem>
                                <SelectItem value="Kg">Kg</SelectItem>
                                <SelectItem value="Meter">Meter</SelectItem>
                                <SelectItem value="Session">Session</SelectItem>
                                <SelectItem value="Ream">Ream</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="col-span-2">
                            <label className="text-xs text-muted-foreground">Unit Price *</label>
                            <Input
                              type="number"
                              placeholder="0"
                              value={item.unitPrice}
                              onChange={(e) => handleItemChange(index, 'unitPrice', Number(e.target.value))}
                              className="mt-1"
                            />
                          </div>
                          <div className="col-span-1 flex items-end gap-1">
                            <Button variant="outline" size="sm" onClick={() => handleItemDetails(index)}>
                              <Eye className="h-3 w-3" />
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleRemoveItem(index)}>
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="text-sm text-muted-foreground">
                            {item.description && (
                              <span>Description: {item.description}</span>
                            )}
                          </div>
                          <div className="text-sm font-medium">
                            Total: {formatCurrency(item.totalPrice)}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}

                  {/* Financial Summary */}
                  <Card className="border-t-4 border-t-blue-500">
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Subtotal:</span>
                          <span className="font-medium">{formatCurrency(formData.subtotal)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Tax (PPN {formData.taxRate}%):</span>
                          <span className="font-medium">{formatCurrency(formData.taxAmount)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Shipping Cost:</span>
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              placeholder="0"
                              value={formData.shippingCost}
                              onChange={(e) => handleInputChange('shippingCost', Number(e.target.value))}
                              className="w-32 h-8"
                            />
                          </div>
                        </div>
                        <div className="border-t pt-2 flex justify-between text-lg font-semibold">
                          <span>Total Amount:</span>
                          <span className="text-green-600">{formatCurrency(formData.totalAmount)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Item Details Modal */}
              {showItemDetails && selectedItemIndex >= 0 && (
                <Dialog open={showItemDetails} onOpenChange={setShowItemDetails}>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Item Details</DialogTitle>
                      <DialogDescription>
                        Configure detailed specifications and requirements
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Description</label>
                        <Textarea
                          placeholder="Detailed item description"
                          value={formData.items[selectedItemIndex]?.description || ''}
                          onChange={(e) => handleItemChange(selectedItemIndex, 'description', e.target.value)}
                          rows={3}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Specification</label>
                        <Textarea
                          placeholder="Technical specifications and requirements"
                          value={formData.items[selectedItemIndex]?.specification || ''}
                          onChange={(e) => handleItemChange(selectedItemIndex, 'specification', e.target.value)}
                          rows={3}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Required Delivery Date</label>
                          <Input
                            type="date"
                            value={formData.items[selectedItemIndex]?.deliveryDate || ''}
                            onChange={(e) => handleItemChange(selectedItemIndex, 'deliveryDate', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Notes</label>
                          <Input
                            placeholder="Additional notes"
                            value={formData.items[selectedItemIndex]?.notes || ''}
                            onChange={(e) => handleItemChange(selectedItemIndex, 'notes', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button onClick={() => setShowItemDetails(false)}>
                        Save Details
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          )}

          {/* Step 4: Delivery & Terms */}
          {currentStep === 4 && (
            <div className="space-y-6 p-1">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Expected Delivery Date *</label>
                  <Input
                    type="date"
                    value={formData.expectedDelivery}
                    onChange={(e) => handleInputChange('expectedDelivery', e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Payment Terms</label>
                  <Select 
                    value={formData.paymentTerms} 
                    onValueChange={(value) => handleInputChange('paymentTerms', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash on Delivery">Cash on Delivery</SelectItem>
                      <SelectItem value="15 days">15 days</SelectItem>
                      <SelectItem value="30 days">30 days</SelectItem>
                      <SelectItem value="45 days">45 days</SelectItem>
                      <SelectItem value="60 days">60 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Delivery Location *</label>
                <Textarea
                  placeholder="Complete delivery address and instructions"
                  value={formData.deliveryLocation}
                  onChange={(e) => handleInputChange('deliveryLocation', e.target.value)}
                  rows={3}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Special Instructions</label>
                <Textarea
                  placeholder="Any special handling, packaging, or delivery instructions"
                  value={formData.specialInstructions}
                  onChange={(e) => handleInputChange('specialInstructions', e.target.value)}
                  rows={3}
                />
              </div>

              {/* PO Summary */}
              <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-lg">Purchase Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div><strong>PO Number:</strong> {formData.poNumber}</div>
                      <div><strong>Title:</strong> {formData.title}</div>
                      <div><strong>Department:</strong> {formData.department}</div>
                      <div><strong>Requested By:</strong> {formData.requestedBy}</div>
                      <div><strong>Priority:</strong> {formData.priority}</div>
                    </div>
                    <div className="space-y-2">
                      <div><strong>Vendor:</strong> {formData.selectedVendor?.name}</div>
                      <div><strong>Items:</strong> {formData.items.length}</div>
                      <div><strong>Total Amount:</strong> {formatCurrency(formData.totalAmount)}</div>
                      <div><strong>Expected Delivery:</strong> {formData.expectedDelivery}</div>
                      <div><strong>Payment Terms:</strong> {formData.paymentTerms}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Navigation and Actions */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-2">
            {currentStep > 1 && (
              <Button variant="outline" onClick={handlePrevious}>
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              variant="outline" 
              onClick={handleSaveDraft}
              disabled={isSavingDraft}
            >
              {isSavingDraft ? (
                <>
                  <Save className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </>
              )}
            </Button>
            {currentStep < 4 ? (
              <Button 
                onClick={handleNext} 
                disabled={!isStepValid(currentStep)}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button 
                onClick={handleSubmit}
                disabled={!isStepValid(currentStep) || isSubmitting}
                className="bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? (
                  <>
                    <Send className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Create Purchase Order
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}