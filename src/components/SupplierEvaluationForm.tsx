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
import { 
  Star, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  FileBarChart,
  Calendar,
  User
} from 'lucide-react';

interface EvaluationCriteria {
  name: string;
  score: number;
  weight: number;
  description: string;
}

interface SupplierEvaluationData {
  evaluationPeriod: string;
  evaluator: string;
  evaluationType: string;
  supplierName: string;
  criteria: EvaluationCriteria[];
  totalScore: number;
  weightedScore: number;
  recommendation: 'continue' | 'improve' | 'terminate';
  notes: string;
}

const evaluationCriteria: EvaluationCriteria[] = [
  {
    name: 'Kualitas Produk / Jasa',
    score: 0,
    weight: 25,
    description: 'Sesuai spesifikasi, standar kualitas, dan kebutuhan'
  },
  {
    name: 'Ketepatan Pengiriman',
    score: 0,
    weight: 20,
    description: 'On-time delivery sesuai jadwal yang disepakati'
  },
  {
    name: 'Responsif terhadap Komplain',
    score: 0,
    weight: 15,
    description: 'Kecepatan dan kualitas penanganan keluhan'
  },
  {
    name: 'Kepatuhan Kontrak & Dokumen',
    score: 0,
    weight: 20,
    description: 'Pemenuhan syarat kontrak dan kelengkapan dokumen'
  },
  {
    name: 'Inovasi & Value Added',
    score: 0,
    weight: 10,
    description: 'Saran perbaikan dan nilai tambah yang diberikan'
  },
  {
    name: 'Etika & Komitmen Bisnis',
    score: 0,
    weight: 10,
    description: 'Integritas, transparansi, dan komitmen profesional'
  },
];

const evaluationTypes = [
  { value: 'initial', label: 'Evaluasi Awal' },
  { value: 'mid-year', label: 'Tengah Tahun' },
  { value: 'year-end', label: 'Akhir Tahun' },
  { value: 'contract-end', label: 'Kontrak Berakhir' },
];

interface SupplierEvaluationFormProps {
  onClose: () => void;
  onSubmit: (data: SupplierEvaluationData) => void;
  supplierName?: string;
}

export function SupplierEvaluationForm({ onClose, onSubmit, supplierName = '' }: SupplierEvaluationFormProps) {
  const [formData, setFormData] = useState<SupplierEvaluationData>({
    evaluationPeriod: '',
    evaluator: '',
    evaluationType: '',
    supplierName: supplierName,
    criteria: evaluationCriteria.map(criteria => ({ ...criteria })),
    totalScore: 0,
    weightedScore: 0,
    recommendation: 'continue',
    notes: '',
  });

  const updateCriteriaScore = (index: number, score: number) => {
    const updatedCriteria = [...formData.criteria];
    updatedCriteria[index].score = score;
    
    // Calculate total and weighted scores
    const totalScore = updatedCriteria.reduce((sum, criteria) => sum + criteria.score, 0) / updatedCriteria.length;
    const weightedScore = updatedCriteria.reduce((sum, criteria) => 
      sum + (criteria.score * criteria.weight / 100), 0
    );
    
    setFormData(prev => ({
      ...prev,
      criteria: updatedCriteria,
      totalScore,
      weightedScore,
    }));
  };

  const getScoreColor = (score: number) => {
    if (score >= 4) return 'text-green-600';
    if (score >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'continue': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'improve': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'terminate': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const getRecommendationIcon = (recommendation: string) => {
    switch (recommendation) {
      case 'continue': return <CheckCircle className="h-4 w-4" />;
      case 'improve': return <AlertTriangle className="h-4 w-4" />;
      case 'terminate': return <XCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileBarChart className="h-5 w-5" />
                Form Evaluasi Supplier/Vendor
              </CardTitle>
              <CardDescription>
                Evaluasi kinerja supplier berdasarkan kriteria yang telah ditetapkan
              </CardDescription>
            </div>
            <Button variant="outline" onClick={onClose}>
              ✕
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="supplierName">Nama Supplier *</Label>
                <Input
                  id="supplierName"
                  value={formData.supplierName}
                  onChange={(e) => setFormData(prev => ({ ...prev, supplierName: e.target.value }))}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="evaluationPeriod">Periode Evaluasi *</Label>
                <Input
                  id="evaluationPeriod"
                  value={formData.evaluationPeriod}
                  onChange={(e) => setFormData(prev => ({ ...prev, evaluationPeriod: e.target.value }))}
                  placeholder="Q1 2024"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="evaluator">Reviewer / Evaluator *</Label>
                <Input
                  id="evaluator"
                  value={formData.evaluator}
                  onChange={(e) => setFormData(prev => ({ ...prev, evaluator: e.target.value }))}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label>Tipe Evaluasi *</Label>
                <Select 
                  value={formData.evaluationType} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, evaluationType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih tipe evaluasi" />
                  </SelectTrigger>
                  <SelectContent>
                    {evaluationTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Evaluation Matrix */}
            <div className="space-y-4">
              <h3 className="font-medium">Matriks Penilaian (Skala 0-5)</h3>
              
              <div className="space-y-4">
                {formData.criteria.map((criteria, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{criteria.name}</h4>
                            <Badge variant="outline">Bobot: {criteria.weight}%</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{criteria.description}</p>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-medium ${getScoreColor(criteria.score)}`}>
                            {criteria.score.toFixed(1)}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Kontribusi: {(criteria.score * criteria.weight / 100).toFixed(1)}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {[0, 1, 2, 3, 4, 5].map((score) => (
                          <button
                            key={score}
                            type="button"
                            onClick={() => updateCriteriaScore(index, score)}
                            className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-medium transition-colors ${
                              criteria.score === score
                                ? 'bg-primary text-primary-foreground border-primary'
                                : 'border-border hover:border-primary/50'
                            }`}
                          >
                            {score}
                          </button>
                        ))}
                      </div>
                      
                      <div className="mt-2">
                        <Progress value={(criteria.score / 5) * 100} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Score Summary */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-medium mb-4">Ringkasan Skor</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-medium text-primary">
                      {formData.totalScore.toFixed(1)}
                    </div>
                    <div className="text-sm text-muted-foreground">Skor Rata-rata</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-medium text-primary">
                      {formData.weightedScore.toFixed(1)}
                    </div>
                    <div className="text-sm text-muted-foreground">Skor Terbobot</div>
                  </div>
                </div>
                
                <div className="mt-4">
                  <Progress value={(formData.weightedScore / 5) * 100} className="h-3" />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Poor (0-2)</span>
                    <span>Fair (2-3)</span>
                    <span>Good (3-4)</span>
                    <span>Excellent (4-5)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recommendation */}
            <div className="space-y-4">
              <Label>Rekomendasi *</Label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: 'continue', label: 'Lanjutkan Kerja Sama', icon: CheckCircle },
                  { value: 'improve', label: 'Butuh Perbaikan', icon: AlertTriangle },
                  { value: 'terminate', label: 'Hentikan Kerja Sama', icon: XCircle },
                ].map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, recommendation: value as any }))}
                    className={`p-4 rounded-lg border-2 text-center transition-colors ${
                      formData.recommendation === value
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Icon className={`h-6 w-6 mx-auto mb-2 ${
                      value === 'continue' ? 'text-green-600' :
                      value === 'improve' ? 'text-yellow-600' :
                      'text-red-600'
                    }`} />
                    <div className="font-medium">{label}</div>
                  </button>
                ))}
              </div>
              
              {formData.recommendation && (
                <Badge className={`${getRecommendationColor(formData.recommendation)} gap-1`}>
                  {getRecommendationIcon(formData.recommendation)}
                  {formData.recommendation === 'continue' ? 'Lanjutkan Kerja Sama' :
                   formData.recommendation === 'improve' ? 'Butuh Perbaikan' :
                   'Hentikan Kerja Sama'}
                </Badge>
              )}
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Catatan Evaluator</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                rows={4}
                placeholder="Tambahkan catatan, saran perbaikan, atau komentar lainnya..."
              />
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-4 pt-6 border-t">
              <Button type="button" variant="outline" onClick={onClose}>
                Batal
              </Button>
              <Button type="submit">
                Simpan Evaluasi
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}