import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import { Progress } from './ui/progress';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Badge } from './ui/badge';
import { 
  Upload, 
  Building2, 
  FileText, 
  Users, 
  CreditCard, 
  History,
  Calendar,
  Globe,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Shield,
  Award,
  Briefcase,
  Settings,
  FileCheck,
  DollarSign,
  UserCheck,
  Wrench,
  Target,
  Package
} from 'lucide-react';

interface ValidationStatus {
  status: 'valid' | 'warning' | 'invalid' | 'empty';
  message?: string;
}

interface FormSection {
  id: string;
  title: string;
  icon: React.ReactNode;
  validation: ValidationStatus;
  required: boolean;
  completionPercentage: number;
}

interface ComprehensiveSupplierData {
  // 1. Persetujuan
  agreements: {
    regulationCompliance: boolean;
    dataAccuracy: boolean;
    digitalSignature: string;
    signatureDate: string;
  };
  
  // 2. Administrasi
  administration: {
    companyName: string;
    npwp: string;
    businessType: string; // PT, CV, Firma, dll
    headOfficeAddress: string;
    contactNumber: string;
    email: string;
    website: string;
  };
  
  // 3. Izin Usaha
  businessLicense: {
    nib: string;
    nibExpiry: string;
    siup: string;
    siupExpiry: string;
    documents: File[];
  };
  
  // 4. Legalitas
  legal: {
    foundingAct: File | null;
    latestAmendment: File | null;
    ministryApproval: string;
    legalStatus: string;
    legalDocuments: File[];
  };
  
  // 5. Dokumen Keuangan
  financial: {
    financialReports: File[]; // 2 tahun terakhir
    taxCertificate: File | null;
    auditOpinion: File | null;
    auditOpinionType: string;
  };
  
  // 6. Pengurus Perusahaan
  management: {
    directors: Array<{
      name: string;
      position: string;
      idNumber: string;
      personalNpwp: string;
      appointmentDate: string;
      appointmentLetter: File | null;
    }>;
  };
  
  // 7. Tenaga Ahli
  expertPersonnel: {
    permanentExperts: Array<{
      name: string;
      specialization: string;
      experience: string;
      education: string;
      certifications: string[];
      cv: File | null;
      certificates: File[];
    }>;
    contractExperts: Array<{
      name: string;
      specialization: string;
      contractDuration: string;
      certifications: string[];
    }>;
  };
  
  // 8. Perlengkapan
  equipment: {
    inventory: Array<{
      equipmentName: string;
      type: string;
      location: string;
      purchaseYear: string;
      ownershipProof: File | null;
      condition: string;
    }>;
  };
  
  // 9. Pengalaman
  experience: {
    projects: Array<{
      projectName: string;
      client: string;
      projectValue: number;
      duration: string;
      completionYear: string;
      contractDocument: File | null;
      performanceCertificate: File | null;
    }>;
  };
  
  // 10. Lain-Lain
  others: {
    certifications: {
      iso: { hasISO: boolean; type: string; validUntil: string; document: File | null };
      tkdn: { hasTKDN: boolean; percentage: string; document: File | null };
      hse: { hasHSE: boolean; type: string; document: File | null };
      smk3: { hasSMK3: boolean; level: string; document: File | null };
    };
    ethicsPolicy: File | null;
    nonViolationStatement: File | null;
    otherDocuments: File[];
  };
  
  // 11. Bank Detail
  bankDetails: {
    bankName: string;
    accountHolder: string;
    accountNumber: string;
    currency: string;
    accountValidityLetter: File | null;
    swiftCode: string;
  };
  
  // 12. Verifikasi
  verification: {
    status: 'not_verified' | 'in_process' | 'verified' | 'rejected';
    verifierNotes: string;
    lastVerificationDate: string;
    verifiedBy: string;
  };
}

const businessTypes = [
  'PT (Perseroan Terbatas)',
  'CV (Commanditaire Vennootschap)', 
  'Firma',
  'UD (Usaha Dagang)',
  'PD (Perusahaan Daerah)',
  'Koperasi',
  'Yayasan',
  'Perkumpulan'
];

const currencies = [
  'IDR - Indonesian Rupiah',
  'USD - US Dollar',
  'EUR - Euro',
  'SGD - Singapore Dollar'
];

interface SupplierRegistrationFormProps {
  onClose: () => void;
  onSubmit: (data: ComprehensiveSupplierData) => void;
  initialData?: Partial<ComprehensiveSupplierData>;
}

export function SupplierRegistrationForm({ onClose, onSubmit, initialData }: SupplierRegistrationFormProps) {
  const [formData, setFormData] = useState<ComprehensiveSupplierData>({
    agreements: {
      regulationCompliance: false,
      dataAccuracy: false,
      digitalSignature: '',
      signatureDate: '',
    },
    administration: {
      companyName: '',
      npwp: '',
      businessType: '',
      headOfficeAddress: '',
      contactNumber: '',
      email: '',
      website: '',
    },
    businessLicense: {
      nib: '',
      nibExpiry: '',
      siup: '',
      siupExpiry: '',
      documents: [],
    },
    legal: {
      foundingAct: null,
      latestAmendment: null,
      ministryApproval: '',
      legalStatus: '',
      legalDocuments: [],
    },
    financial: {
      financialReports: [],
      taxCertificate: null,
      auditOpinion: null,
      auditOpinionType: '',
    },
    management: {
      directors: [{
        name: '',
        position: '',
        idNumber: '',
        personalNpwp: '',
        appointmentDate: '',
        appointmentLetter: null,
      }],
    },
    expertPersonnel: {
      permanentExperts: [],
      contractExperts: [],
    },
    equipment: {
      inventory: [],
    },
    experience: {
      projects: [],
    },
    others: {
      certifications: {
        iso: { hasISO: false, type: '', validUntil: '', document: null },
        tkdn: { hasTKDN: false, percentage: '', document: null },
        hse: { hasHSE: false, type: '', document: null },
        smk3: { hasSMK3: false, level: '', document: null },
      },
      ethicsPolicy: null,
      nonViolationStatement: null,
      otherDocuments: [],
    },
    bankDetails: {
      bankName: '',
      accountHolder: '',
      accountNumber: '',
      currency: '',
      accountValidityLetter: null,
      swiftCode: '',
    },
    verification: {
      status: 'not_verified',
      verifierNotes: '',
      lastVerificationDate: '',
      verifiedBy: '',
    },
    ...initialData,
  });

  const [activeSection, setActiveSection] = useState<string>('agreements');

  // Validation logic for each section
  const validateSection = (sectionId: string): ValidationStatus => {
    switch (sectionId) {
      case 'agreements':
        const agreementsComplete = formData.agreements.regulationCompliance && 
                                 formData.agreements.dataAccuracy && 
                                 formData.agreements.digitalSignature;
        return {
          status: agreementsComplete ? 'valid' : 'warning',
          message: agreementsComplete ? 'Lengkap' : 'Perlu persetujuan lengkap'
        };
      
      case 'administration':
        const adminFields = Object.values(formData.administration);
        const adminComplete = adminFields.filter(field => field.length > 0).length;
        return {
          status: adminComplete >= 6 ? 'valid' : adminComplete >= 4 ? 'warning' : 'invalid',
          message: `${adminComplete}/7 field terisi`
        };
      
      case 'businessLicense':
        const licenseComplete = formData.businessLicense.nib && formData.businessLicense.siup;
        return {
          status: licenseComplete ? 'valid' : 'warning',
          message: licenseComplete ? 'Lengkap' : 'NIB/SIUP diperlukan'
        };
      
      default:
        return { status: 'empty', message: 'Belum diisi' };
    }
  };

  const getCompletionPercentage = (sectionId: string): number => {
    switch (sectionId) {
      case 'agreements':
        const agreements = [
          formData.agreements.regulationCompliance,
          formData.agreements.dataAccuracy,
          formData.agreements.digitalSignature.length > 0
        ];
        return (agreements.filter(Boolean).length / agreements.length) * 100;
      
      case 'administration':
        const adminFields = Object.values(formData.administration);
        return (adminFields.filter(field => field.length > 0).length / adminFields.length) * 100;
      
      default:
        return 0;
    }
  };

  const formSections: FormSection[] = [
    {
      id: 'agreements',
      title: 'Persetujuan',
      icon: <Shield className="h-4 w-4" />,
      validation: validateSection('agreements'),
      required: true,
      completionPercentage: getCompletionPercentage('agreements'),
    },
    {
      id: 'administration',
      title: 'Administrasi',
      icon: <Building2 className="h-4 w-4" />,
      validation: validateSection('administration'),
      required: true,
      completionPercentage: getCompletionPercentage('administration'),
    },
    {
      id: 'businessLicense',
      title: 'Izin Usaha',
      icon: <FileCheck className="h-4 w-4" />,
      validation: validateSection('businessLicense'),
      required: true,
      completionPercentage: getCompletionPercentage('businessLicense'),
    },
    {
      id: 'legal',
      title: 'Legalitas',
      icon: <FileText className="h-4 w-4" />,
      validation: validateSection('legal'),
      required: true,
      completionPercentage: 0,
    },
    {
      id: 'financial',
      title: 'Dokumen Keuangan',
      icon: <DollarSign className="h-4 w-4" />,
      validation: validateSection('financial'),
      required: true,
      completionPercentage: 0,
    },
    {
      id: 'management',
      title: 'Pengurus Perusahaan',
      icon: <UserCheck className="h-4 w-4" />,
      validation: validateSection('management'),
      required: true,
      completionPercentage: 0,
    },
    {
      id: 'expertPersonnel',
      title: 'Tenaga Ahli',
      icon: <Users className="h-4 w-4" />,
      validation: validateSection('expertPersonnel'),
      required: false,
      completionPercentage: 0,
    },
    {
      id: 'equipment',
      title: 'Perlengkapan',
      icon: <Wrench className="h-4 w-4" />,
      validation: validateSection('equipment'),
      required: false,
      completionPercentage: 0,
    },
    {
      id: 'experience',
      title: 'Pengalaman',
      icon: <Target className="h-4 w-4" />,
      validation: validateSection('experience'),
      required: true,
      completionPercentage: 0,
    },
    {
      id: 'others',
      title: 'Lain-Lain',
      icon: <Award className="h-4 w-4" />,
      validation: validateSection('others'),
      required: false,
      completionPercentage: 0,
    },
    {
      id: 'bankDetails',
      title: 'Bank Detail',
      icon: <CreditCard className="h-4 w-4" />,
      validation: validateSection('bankDetails'),
      required: true,
      completionPercentage: 0,
    },
    {
      id: 'verification',
      title: 'Verifikasi',
      icon: <CheckCircle className="h-4 w-4" />,
      validation: validateSection('verification'),
      required: false,
      completionPercentage: 0,
    },
  ];

  const getValidationIcon = (status: ValidationStatus['status']) => {
    switch (status) {
      case 'valid': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case 'invalid': return <XCircle className="h-4 w-4 text-red-600" />;
      default: return <div className="h-4 w-4 rounded-full border-2 border-gray-300" />;
    }
  };

  const addDirector = () => {
    setFormData(prev => ({
      ...prev,
      management: {
        directors: [...prev.management.directors, {
          name: '',
          position: '',
          idNumber: '',
          personalNpwp: '',
          appointmentDate: '',
          appointmentLetter: null,
        }]
      }
    }));
  };

  const removeDirector = (index: number) => {
    setFormData(prev => ({
      ...prev,
      management: {
        directors: prev.management.directors.filter((_, i) => i !== index)
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const overallCompletion = formSections.reduce((acc, section) => acc + section.completionPercentage, 0) / formSections.length;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Formulir Registrasi & Profil Supplier/Vendor Komprehensif
              </CardTitle>
              <CardDescription>
                Lengkapi semua informasi untuk proses verifikasi dan approval supplier
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onClose}>
              ✕
            </Button>
          </div>
          
          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Kelengkapan Data</span>
              <span className="text-sm font-medium">{Math.round(overallCompletion)}%</span>
            </div>
            <Progress value={overallCompletion} className="h-2" />
          </div>
        </CardHeader>
        
        <div className="flex h-[calc(90vh-200px)]">
          {/* Sidebar Navigation */}
          <div className="w-80 border-r bg-muted/20 overflow-y-auto">
            <div className="p-4">
              <Accordion type="single" value={activeSection} onValueChange={setActiveSection}>
                {formSections.map((section) => (
                  <AccordionItem key={section.id} value={section.id}>
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center gap-3 w-full">
                        <div className="flex items-center gap-2">
                          {section.icon}
                          <span>{section.title}</span>
                          {section.required && <span className="text-red-500">*</span>}
                        </div>
                        <div className="flex items-center gap-2 ml-auto mr-2">
                          {getValidationIcon(section.validation.status)}
                          <div className="w-12 h-1 bg-gray-200 rounded">
                            <div 
                              className="h-full bg-primary rounded"
                              style={{ width: `${section.completionPercentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            <form onSubmit={handleSubmit}>
              <CardContent className="p-6">
                {/* Agreements Section */}
                {activeSection === 'agreements' && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Shield className="h-5 w-5" />
                      <h3 className="text-lg font-medium">Persetujuan</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="regulationCompliance"
                          checked={formData.agreements.regulationCompliance}
                          onCheckedChange={(checked) => 
                            setFormData(prev => ({
                              ...prev,
                              agreements: { ...prev.agreements, regulationCompliance: checked as boolean }
                            }))
                          }
                        />
                        <Label htmlFor="regulationCompliance" className="text-sm">
                          Saya menyatakan kesediaan untuk tunduk pada seluruh peraturan dan ketentuan yang berlaku dalam proses pengadaan
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="dataAccuracy"
                          checked={formData.agreements.dataAccuracy}
                          onCheckedChange={(checked) => 
                            setFormData(prev => ({
                              ...prev,
                              agreements: { ...prev.agreements, dataAccuracy: checked as boolean }
                            }))
                          }
                        />
                        <Label htmlFor="dataAccuracy" className="text-sm">
                          Saya menyatakan bahwa semua data dan informasi yang disampaikan adalah benar dan akurat
                        </Label>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="digitalSignature">Tanda Tangan Digital *</Label>
                        <Input
                          id="digitalSignature"
                          value={formData.agreements.digitalSignature}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            agreements: { ...prev.agreements, digitalSignature: e.target.value }
                          }))}
                          placeholder="Ketik nama lengkap sebagai tanda tangan digital"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="signatureDate">Tanggal Persetujuan</Label>
                        <Input
                          id="signatureDate"
                          type="date"
                          value={formData.agreements.signatureDate}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            agreements: { ...prev.agreements, signatureDate: e.target.value }
                          }))}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Administration Section */}
                {activeSection === 'administration' && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Building2 className="h-5 w-5" />
                      <h3 className="text-lg font-medium">Administrasi</h3>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="companyName">Nama Perusahaan *</Label>
                        <Input
                          id="companyName"
                          value={formData.administration.companyName}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            administration: { ...prev.administration, companyName: e.target.value }
                          }))}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="npwp">NPWP / TIN *</Label>
                        <Input
                          id="npwp"
                          value={formData.administration.npwp}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            administration: { ...prev.administration, npwp: e.target.value }
                          }))}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Bentuk Usaha *</Label>
                        <Select 
                          value={formData.administration.businessType} 
                          onValueChange={(value) => setFormData(prev => ({
                            ...prev,
                            administration: { ...prev.administration, businessType: value }
                          }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih bentuk usaha" />
                          </SelectTrigger>
                          <SelectContent>
                            {businessTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="contactNumber">Nomor Kontak *</Label>
                        <Input
                          id="contactNumber"
                          value={formData.administration.contactNumber}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            administration: { ...prev.administration, contactNumber: e.target.value }
                          }))}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.administration.email}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            administration: { ...prev.administration, email: e.target.value }
                          }))}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="website">Website</Label>
                        <Input
                          id="website"
                          value={formData.administration.website}
                          onChange={(e) => setFormData(prev => ({
                            ...prev,
                            administration: { ...prev.administration, website: e.target.value }
                          }))}
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="address">Alamat Kantor Pusat *</Label>
                      <Textarea
                        id="address"
                        value={formData.administration.headOfficeAddress}
                        onChange={(e) => setFormData(prev => ({
                          ...prev,
                          administration: { ...prev.administration, headOfficeAddress: e.target.value }
                        }))}
                        rows={3}
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Management Section */}
                {activeSection === 'management' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <UserCheck className="h-5 w-5" />
                        <h3 className="text-lg font-medium">Pengurus Perusahaan</h3>
                      </div>
                      <Button type="button" onClick={addDirector} size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        Tambah Pengurus
                      </Button>
                    </div>
                    
                    <div className="space-y-6">
                      {formData.management.directors.map((director, index) => (
                        <Card key={index}>
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <CardTitle className="text-base">Pengurus {index + 1}</CardTitle>
                              {formData.management.directors.length > 1 && (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => removeDirector(index)}
                                >
                                  Hapus
                                </Button>
                              )}
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label>Nama Direktur/Pengurus *</Label>
                                <Input
                                  value={director.name}
                                  onChange={(e) => {
                                    const updatedDirectors = [...formData.management.directors];
                                    updatedDirectors[index].name = e.target.value;
                                    setFormData(prev => ({
                                      ...prev,
                                      management: { directors: updatedDirectors }
                                    }));
                                  }}
                                  required
                                />
                              </div>
                              
                              <div className="space-y-2">
                                <Label>Jabatan *</Label>
                                <Input
                                  value={director.position}
                                  onChange={(e) => {
                                    const updatedDirectors = [...formData.management.directors];
                                    updatedDirectors[index].position = e.target.value;
                                    setFormData(prev => ({
                                      ...prev,
                                      management: { directors: updatedDirectors }
                                    }));
                                  }}
                                  required
                                />
                              </div>
                              
                              <div className="space-y-2">
                                <Label>Nomor KTP *</Label>
                                <Input
                                  value={director.idNumber}
                                  onChange={(e) => {
                                    const updatedDirectors = [...formData.management.directors];
                                    updatedDirectors[index].idNumber = e.target.value;
                                    setFormData(prev => ({
                                      ...prev,
                                      management: { directors: updatedDirectors }
                                    }));
                                  }}
                                  required
                                />
                              </div>
                              
                              <div className="space-y-2">
                                <Label>NPWP Personal *</Label>
                                <Input
                                  value={director.personalNpwp}
                                  onChange={(e) => {
                                    const updatedDirectors = [...formData.management.directors];
                                    updatedDirectors[index].personalNpwp = e.target.value;
                                    setFormData(prev => ({
                                      ...prev,
                                      management: { directors: updatedDirectors }
                                    }));
                                  }}
                                  required
                                />
                              </div>
                              
                              <div className="space-y-2">
                                <Label>Tanggal SK Pengangkatan</Label>
                                <Input
                                  type="date"
                                  value={director.appointmentDate}
                                  onChange={(e) => {
                                    const updatedDirectors = [...formData.management.directors];
                                    updatedDirectors[index].appointmentDate = e.target.value;
                                    setFormData(prev => ({
                                      ...prev,
                                      management: { directors: updatedDirectors }
                                    }));
                                  }}
                                />
                              </div>
                              
                              <div className="space-y-2">
                                <Label>Upload SK Pengangkatan</Label>
                                <div className="border-2 border-dashed border-border rounded-lg p-3 text-center">
                                  <Upload className="h-6 w-6 mx-auto mb-1 text-muted-foreground" />
                                  <p className="text-xs text-muted-foreground">
                                    Upload SK Pengangkatan
                                  </p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Placeholder for other sections */}
                {!['agreements', 'administration', 'management'].includes(activeSection) && (
                  <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                      <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">Section: {formSections.find(s => s.id === activeSection)?.title}</h3>
                      <p className="text-muted-foreground">
                        Form section akan diimplementasikan dengan struktur yang sesuai
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>

              {/* Form Actions */}
              <div className="border-t p-6">
                <div className="flex justify-between">
                  <Button type="button" variant="outline" onClick={onClose}>
                    Batal
                  </Button>
                  <div className="flex gap-3">
                    <Button type="button" variant="outline">
                      Simpan Draft
                    </Button>
                    <Button type="submit">
                      Submit untuk Verifikasi
                    </Button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </Card>
    </div>
  );
}