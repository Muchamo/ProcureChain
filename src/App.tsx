import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { KPICards } from './components/KPICards';
import { DataVisualization } from './components/DataVisualization';
import { SupplierPanel } from './components/SupplierPanel';
import { WorkflowSnapshot, ActionCenter } from './components/WorkflowActionCenter';
import { DashboardFilters } from './components/DashboardFilters';
import { SupplierManagementDashboard } from './components/SupplierManagementDashboard';
import { VendorEvaluationDashboard } from './components/VendorEvaluationDashboard';
import { VendorDueDiligenceDashboard } from './components/VendorDueDiligenceDashboard';
import { TechnicalCommercialEvaluationDashboard } from './components/TechnicalCommercialEvaluationDashboard';
import { NegotiationPODashboard } from './components/NegotiationPODashboard';
import { ContractManagementDashboard } from './components/ContractManagementDashboard';
import { POMonitoringDashboard } from './components/POMonitoringDashboard';
import { ProcurementCalendarDashboard } from './components/ProcurementCalendarDashboard';
import { AlertsNotificationDashboard } from './components/AlertsNotificationDashboard';
import { SystemSettingsDashboard } from './components/SystemSettingsDashboard';
import { ProcurementCostDownDashboard } from './components/ProcurementCostDownDashboard';
import { CostReductionAuditDashboard } from './components/CostReductionAuditDashboard';
import { PurchaseRequestManagementDashboard } from './components/PurchaseRequestManagementDashboard';
import { PrePurchaseRequestDashboard } from './components/PrePurchaseRequestDashboard';
import { PrePurchaseRequestForm } from './components/PrePurchaseRequestForm';
import { PurchaseRequestForm } from './components/PurchaseRequestForm';
import { SourcingRFxDashboard } from './components/SourcingRFxDashboard';
import { PurchaseOrderDashboard } from './components/PurchaseOrderDashboard';
import { PurchaseOrderForm } from './components/PurchaseOrderForm';
import { EnhancedPRConsolidationDashboard } from './components/EnhancedPRConsolidationDashboard';
import { AutoDetectResultsWidget } from './components/AutoDetectResultsWidget';
import { OpportunityDetailsModal } from './components/OpportunityDetailsModal';
import { GoodsReceivingQualityControlDashboard } from './components/GoodsReceivingQualityControlDashboard';
import { RealSavingsWidget } from './components/RealSavingsWidget';
import { POExceptionWidget } from './components/POExceptionWidget';
import { POExceptionMonitoringDashboard } from './components/POExceptionMonitoringDashboard';
import { RFQTenderManagementDashboard } from './components/RFQTenderManagementDashboard';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

interface FilterState {
  timeRange: string;
  department: string;
  category: string;
  status: string;
}

// Auto-detect opportunities sample data
const sampleAutoDetectResults = {
  totalOpportunities: 8,
  totalPotentialSaving: 2450000,
  highPriorityCount: 3,
  opportunities: [
    {
      id: 'OPP-001',
      itemCode: 'BOLT-A-M12',
      itemName: 'Bolt A M12x50mm',
      category: 'Fasteners',
      prNumbers: ['PR-00231', 'PR-00241', 'PR-00251'],
      departments: ['Produksi', 'Engineering', 'Maintenance'],
      totalQuantity: 850,
      estimatedSaving: 120000,
      currentPrice: 1250,
      negotiatedPrice: 1100,
      vendor: 'PT Baja Kuat',
      priority: 'high',
      compatibility: 95,
      riskLevel: 'low'
    },
    {
      id: 'OPP-002',
      itemCode: 'STEEL-5MM',
      itemName: 'Steel Plate 5mm',
      category: 'Raw Materials',
      prNumbers: ['PR-00305', 'PR-00312', 'PR-00318'],
      departments: ['Production', 'Engineering'],
      totalQuantity: 2500,
      estimatedSaving: 850000,
      currentPrice: 125000,
      negotiatedPrice: 115000,
      vendor: 'PT Steel Indonesia',
      priority: 'high',
      compatibility: 88,
      riskLevel: 'low'
    },
    {
      id: 'OPP-003',
      itemCode: 'SAFETY-001',
      itemName: 'Safety Equipment Set',
      category: 'Safety Equipment',
      prNumbers: ['PR-00325', 'PR-00332'],
      departments: ['HSE', 'Production'],
      totalQuantity: 150,
      estimatedSaving: 450000,
      currentPrice: 85000,
      negotiatedPrice: 75000,
      vendor: 'PT Safety Pro',
      priority: 'medium',
      compatibility: 92,
      riskLevel: 'low'
    }
  ]
};

// Sample savings tracking data for comprehensive integration
const savingsTrackingData = {
  summary: {
    totalConfirmedSavings: 42000000,
    totalPendingVerification: 45000000,
    averageSavingsRate: 15.8,
    consolidationsYTD: 18,
    targetAchievement: 78
  },
  recentSavings: [
    {
      id: 'SAV-001',
      consolidationId: 'CONS-2024-12-001',
      itemDescription: 'Bolt A M12x50mm - Manufacturing & Engineering',
      prNumbers: ['PR-00231', 'PR-00241', 'PR-00251'],
      plannedSaving: 120000,
      verifiedSaving: 115000,
      confirmedSaving: 115000,
      status: 'confirmed',
      department: 'Manufacturing',
      vendor: 'PT Baja Kuat',
      submittedDate: '2024-12-10',
      confirmedDate: '2024-12-15',
      financeComments: 'Historical price analysis validated. Bulk discount confirmed with vendor.'
    },
    {
      id: 'SAV-002',
      consolidationId: 'CONS-2025-01-001',
      itemDescription: 'Steel Plate 5mm - Production Line Upgrade',
      prNumbers: ['PR-00305', 'PR-00312', 'PR-00318'],
      plannedSaving: 850000,
      verifiedSaving: 780000,
      confirmedSaving: 0,
      status: 'verified',
      department: 'Production',
      vendor: 'PT Steel Indonesia',
      submittedDate: '2025-01-15',
      verifiedDate: '2025-01-20',
      financeComments: 'Verified saving calculation. Awaiting final delivery confirmation.'
    },
    {
      id: 'SAV-003',
      consolidationId: 'CONS-2025-01-002',
      itemDescription: 'Safety Equipment - Multi Department',
      prNumbers: ['PR-00325', 'PR-00332'],
      plannedSaving: 450000,
      verifiedSaving: 0,
      confirmedSaving: 0,
      status: 'pending_verification',
      department: 'HSE',
      vendor: 'PT Safety Pro',
      submittedDate: '2025-01-22',
      financeComments: 'Pending price verification from Finance team.'
    }
  ]
};

// Sample A3 Report data
const sampleA3ReportData = {
  reportId: 'A3-2025-001',
  title: 'PR Consolidation Cost Reduction Initiative - Q1 2025',
  createdBy: 'Procurement Manager',
  createdDate: '2025-01-25',
  background: {
    problem: 'Multiple PRs for similar items causing price inefficiency and administrative overhead',
    currentState: 'Individual PR processing with limited bulk purchase benefits',
    targetState: 'Consolidated PR processing with optimized pricing and reduced admin cost'
  },
  analysis: {
    rootCauses: [
      'Lack of coordination between departments',
      'No systematic consolidation process',
      'Limited visibility on bulk purchase opportunities'
    ],
    dataAnalysis: {
      totalPRsAnalyzed: 45,
      consolidationOpportunities: 8,
      averageSavingsPotential: 15.8,
      implementationComplexity: 'Medium'
    }
  },
  action: {
    implementationPlan: [
      'Deploy Enhanced PR Consolidation system',
      'Train procurement staff on new process',
      'Establish monthly consolidation review meetings',
      'Implement Finance validation workflow'
    ],
    timeline: '3 months',
    budget: 25000000,
    resources: 'Procurement team, IT support, Finance validation'
  },
  results: {
    actualSavings: 2450000,
    targetSavings: 3000000,
    achievementRate: 81.7,
    additionalBenefits: [
      'Reduced administrative workload by 35%',
      'Improved vendor relationships through bulk orders',
      'Enhanced price transparency and negotiation power'
    ]
  },
  followUp: {
    lessons: 'Early stakeholder engagement critical for success',
    nextActions: 'Expand consolidation to additional categories',
    continuousImprovement: 'Quarterly review and optimization'
  }
};

export default function App() {
  const [currentRole, setCurrentRole] = useState('Procurement Manager');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [filters, setFilters] = useState<FilterState>({
    timeRange: 'month',
    department: 'all',
    category: 'all',
    status: 'all',
  });

  // Modal states
  const [showPrePRForm, setShowPrePRForm] = useState(false);
  const [showPRForm, setShowPRForm] = useState(false);
  const [showPOForm, setShowPOForm] = useState(false);
  
  // Auto-detect results state
  const [showAutoDetectResults, setShowAutoDetectResults] = useState(false);
  const [autoDetectResults, setAutoDetectResults] = useState(null);
  const [isAutoDetecting, setIsAutoDetecting] = useState(false);

  // Opportunity details modal state
  const [showOpportunityDetails, setShowOpportunityDetails] = useState(false);
  const [selectedOpportunityId, setSelectedOpportunityId] = useState<string>('');

  // Real Savings Widget state
  const [showRealSavingsDetails, setShowRealSavingsDetails] = useState(false);

  // Approval workflow state
  const [isSubmittingApproval, setIsSubmittingApproval] = useState(false);

  // New state for Savings Tracker and A3 Reports
  const [showSavingsTracker, setShowSavingsTracker] = useState(false);
  const [showA3ReportModal, setShowA3ReportModal] = useState(false);
  const [isGeneratingA3Report, setIsGeneratingA3Report] = useState(false);
  const [currentA3Report, setCurrentA3Report] = useState(null);

  const handleRoleChange = (role: string) => {
    setCurrentRole(role);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  // Form trigger functions
  const handleCreatePrePR = () => {
    setShowPrePRForm(true);
  };

  const handleCreatePR = () => {
    setShowPRForm(true);
  };

  const handleCreatePO = () => {
    setShowPOForm(true);
  };

  // Auto-detect opportunities handler
  const handleAutoDetectOpportunities = async () => {
    setIsAutoDetecting(true);
    
    toast.loading('🔍 Analyzing PRs for consolidation opportunities...', {
      id: 'auto-detect-loading'
    });

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Set the results
      setAutoDetectResults(sampleAutoDetectResults);
      setShowAutoDetectResults(true);
      
      toast.success(`🎯 Found ${sampleAutoDetectResults.totalOpportunities} consolidation opportunities with potential savings of IDR ${sampleAutoDetectResults.totalPotentialSaving.toLocaleString('id-ID')}`, {
        id: 'auto-detect-loading',
        duration: 5000,
        action: {
          label: 'View Details',
          onClick: () => setActiveTab('pr-consolidation')
        }
      });
      
    } catch (error) {
      toast.error('Failed to detect opportunities. Please try again.', {
        id: 'auto-detect-loading',
        duration: 4000
      });
    } finally {
      setIsAutoDetecting(false);
    }
  };

  // Submit for approval handler
  const handleSubmitForApproval = async (consolidationData: any) => {
    setIsSubmittingApproval(true);
    
    const approvalId = `APPR-${Date.now()}`;
    
    toast.loading('📤 Submitting consolidation for multi-level approval...', {
      id: 'submit-approval-loading'
    });

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Simulate approval submission logic
      const totalSaving = consolidationData.totalSaving || 0;
      const prCount = consolidationData.selectedPRs?.length || 0;
      
      toast.success(`✅ Consolidation submitted successfully! Approval ID: ${approvalId}`, {
        id: 'submit-approval-loading',
        duration: 6000,
        description: `${prCount} PRs with potential saving of IDR ${totalSaving.toLocaleString('id-ID')} sent to Procurement Manager for review.`,
        action: {
          label: 'Track Approval',
          onClick: () => {
            setActiveTab('pr-consolidation');
            // Switch to approval workflow tab
            setTimeout(() => {
              toast.info('Opening approval workflow tracker...', { duration: 2000 });
            }, 500);
          }
        }
      });

      // Update auto-detect results to reflect submitted consolidation
      if (autoDetectResults) {
        setAutoDetectResults(prevResults => ({
          ...prevResults,
          totalOpportunities: prevResults.totalOpportunities - 1,
          opportunities: prevResults.opportunities.filter(opp => 
            !consolidationData.selectedPRs?.includes(opp.prNumbers[0])
          )
        }));
      }
      
    } catch (error) {
      toast.error('Failed to submit for approval. Please try again.', {
        id: 'submit-approval-loading',
        duration: 4000
      });
    } finally {
      setIsSubmittingApproval(false);
    }
  };

  // Enhanced Savings Tracker handler
  const handleOpenSavingsTracker = async () => {
    toast.loading('📊 Loading comprehensive savings tracker...', {
      id: 'savings-tracker-loading'
    });

    try {
      // Simulate data loading delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Navigate to PR Consolidation with focus on savings-tracker tab
      setActiveTab('pr-consolidation');
      
      // Set a flag to automatically switch to savings-tracker tab
      setTimeout(() => {
        // This would trigger the tab change in EnhancedPRConsolidationDashboard
        const event = new CustomEvent('switchToSavingsTracker');
        window.dispatchEvent(event);
      }, 500);
      
      toast.success('📊 Comprehensive savings tracker opened with detailed analytics', {
        id: 'savings-tracker-loading',
        duration: 4000,
        description: `Showing ${savingsTrackingData.recentSavings.length} recent consolidations with IDR ${savingsTrackingData.summary.totalConfirmedSavings.toLocaleString('id-ID')} confirmed savings`,
        action: {
          label: 'View Analytics',
          onClick: () => {
            // Switch to analytics tab
            const event = new CustomEvent('switchToAnalytics');
            window.dispatchEvent(event);
          }
        }
      });
      
    } catch (error) {
      toast.error('Failed to load savings tracker. Please try again.', {
        id: 'savings-tracker-loading',
        duration: 4000
      });
    }
  };

  // Enhanced A3 Report generator handler
  const handleGenerateA3Report = async () => {
    setIsGeneratingA3Report(true);
    
    toast.loading('📋 Generating comprehensive A3 Cost Reduction Report...', {
      id: 'a3-report-loading'
    });

    try {
      // Simulate report generation delay
      await new Promise(resolve => setTimeout(resolve, 4000));
      
      // Set the current A3 report data
      setCurrentA3Report(sampleA3ReportData);
      
      // Navigate to Cost Down program to show the report
      setActiveTab('cost-down');
      
      toast.success('📋 A3 Cost Reduction Report generated successfully!', {
        id: 'a3-report-loading',
        duration: 6000,
        description: `Report ${sampleA3ReportData.reportId}: PR Consolidation initiative showing ${sampleA3ReportData.results.achievementRate}% target achievement with IDR ${sampleA3ReportData.results.actualSavings.toLocaleString('id-ID')} actual savings`,
        action: {
          label: 'Download PDF',
          onClick: () => {
            // Simulate PDF download
            toast.success('📄 A3 Report PDF downloaded successfully', {
              duration: 3000,
              description: `A3-Report-${sampleA3ReportData.reportId}.pdf saved to Downloads folder`
            });
          }
        }
      });

      // Also show a secondary action for viewing in Cost Down dashboard
      setTimeout(() => {
        toast.info('📊 A3 Report integrated with Cost Down Program dashboard', {
          duration: 4000,
          action: {
            label: 'View in PDCA',
            onClick: () => {
              setActiveTab('cost-down');
              // Trigger focus on A3 reports tab
              setTimeout(() => {
                const event = new CustomEvent('switchToPDCAMethodology');
                window.dispatchEvent(event);
              }, 500);
            }
          }
        });
      }, 2000);
      
    } catch (error) {
      toast.error('Failed to generate A3 report. Please try again.', {
        id: 'a3-report-loading',
        duration: 4000
      });
    } finally {
      setIsGeneratingA3Report(false);
    }
  };

  // Enhanced auto-detect widget handlers
  const handleViewOpportunity = (opportunityId: string) => {
    // Store the opportunity ID for detailed view
    setSelectedOpportunityId(opportunityId);
    setShowOpportunityDetails(true);
    
    // Show toast notification
    toast.info(`Opening detailed analysis for opportunity ${opportunityId}`, {
      duration: 2000
    });
  };

  const handleNavigateToConsolidation = () => {
    setActiveTab('pr-consolidation');
    toast.success('Navigating to Enhanced PR Consolidation dashboard', {
      duration: 2000
    });
  };

  const handleDismissAutoDetectResults = () => {
    setShowAutoDetectResults(false);
    setAutoDetectResults(null);
    toast.info('Auto-detection results dismissed', {
      duration: 2000
    });
  };

  // Opportunity details modal handlers
  const handleCloseOpportunityDetails = () => {
    setShowOpportunityDetails(false);
    setSelectedOpportunityId('');
  };

  const handleOpportunityConsolidate = () => {
    // Navigate to PR Consolidation and show consolidation form
    setActiveTab('pr-consolidation');
    setShowOpportunityDetails(false);
    setSelectedOpportunityId('');
    
    toast.success('Starting consolidation process. You will be redirected to the enhanced consolidation form.', {
      duration: 4000,
      action: {
        label: 'View Progress',
        onClick: () => setActiveTab('pr-consolidation')
      }
    });
  };

  const handleOpportunityNavigateToConsolidation = () => {
    // Navigate to PR Consolidation with opportunity highlighted
    setActiveTab('pr-consolidation');
    setShowOpportunityDetails(false);
    setSelectedOpportunityId('');
    
    toast.info('Navigating to Enhanced PR Consolidation dashboard with real savings calculation', {
      duration: 3000
    });
  };

  // Real Savings Widget handlers (updated)
  const handleViewSavingsDetails = () => {
    handleOpenSavingsTracker(); // Use the enhanced savings tracker handler
  };

  const handleGenerateSavingsReport = () => {
    handleGenerateA3Report(); // Use the enhanced A3 report generator
  };

  // PO Exception Widget handlers
  const handleNavigateToPOExceptionMonitoring = () => {
    setActiveTab('po-exception-monitoring');
    toast.info('Opening PO Exception Monitoring dashboard', {
      duration: 2000
    });
  };

  const handleRefreshPOExceptions = () => {
    toast.success('PO Exception data refreshed', {
      duration: 2000
    });
  };

  const renderDashboardContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Auto-Detect Results Widget - Show at top when available */}
            {showAutoDetectResults && (
              <AutoDetectResultsWidget
                results={autoDetectResults}
                onViewOpportunity={handleViewOpportunity}
                onNavigateToConsolidation={handleNavigateToConsolidation}
                onDismiss={handleDismissAutoDetectResults}
                compact={false}
              />
            )}

            {/* PO Exception Alert Widget */}
            <POExceptionWidget 
              onNavigateToMonitoring={handleNavigateToPOExceptionMonitoring}
              onRefresh={handleRefreshPOExceptions}
              compact={false}
            />

            {/* Real Savings Widget */}
            <RealSavingsWidget 
              onViewDetails={handleViewSavingsDetails}
              onGenerateReport={handleGenerateSavingsReport}
              compact={false}
            />

            {/* Dashboard Filters */}
            <DashboardFilters 
              filters={filters} 
              onFiltersChange={handleFiltersChange} 
            />

            {/* KPI Cards */}
            <KPICards />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Left Column - Charts (2 columns) */}
              <div className="xl:col-span-2">
                <DataVisualization />
              </div>

              {/* Right Column - Actions & Workflow */}
              <div className="space-y-6">
                <ActionCenter 
                  onCreatePrePR={handleCreatePrePR}
                  onCreatePR={handleCreatePR}
                  onCreatePO={handleCreatePO}
                />
                <WorkflowSnapshot />
              </div>
            </div>

            {/* Supplier Panel */}
            <SupplierPanel />
          </div>
        );
      
      case 'pre-purchase-request':
        return <PrePurchaseRequestDashboard onCreatePrePR={handleCreatePrePR} />;
      
      case 'purchase-request':
        return <PurchaseRequestManagementDashboard onCreatePR={handleCreatePR} />;
      
      case 'sourcing-rfx':
        return <SourcingRFxDashboard />;
      
      case 'technical-commercial-evaluation':
        return <TechnicalCommercialEvaluationDashboard />;
      
      case 'negotiation-po':
        return <NegotiationPODashboard />;
      
      case 'contracts':
        return <ContractManagementDashboard />;
      
      case 'goods-receiving-qc':
        return <GoodsReceivingQualityControlDashboard />;
      
      case 'po-monitoring':
        return <POMonitoringDashboard />;
      
      case 'po-exception-monitoring':
        return (
          <div className="space-y-6">
            {/* Show compact PO Exception Widget in monitoring page */}
            <POExceptionWidget 
              onNavigateToMonitoring={handleNavigateToPOExceptionMonitoring}
              onRefresh={handleRefreshPOExceptions}
              compact={true}
            />
            <POExceptionMonitoringDashboard />
          </div>
        );
      
      case 'calendar':
        return <ProcurementCalendarDashboard />;
      
      case 'alerts':
        return <AlertsNotificationDashboard />;
      
      case 'settings':
        return <SystemSettingsDashboard />;
      
      case 'vendor-due-diligence':
        return <VendorDueDiligenceDashboard />;
      
      case 'cost-down':
        return (
          <ProcurementCostDownDashboard 
            currentA3Report={currentA3Report}
            savingsData={savingsTrackingData}
          />
        );
      
      case 'cost-audit':
        return <CostReductionAuditDashboard />;
      
      case 'rfq-tender':
        return <RFQTenderManagementDashboard />;
      
      case 'purchase-order':
        return <PurchaseOrderDashboard onCreatePO={handleCreatePO} />;
      
      case 'pr-consolidation':
        return (
          <div className="space-y-6">
            {/* Show compact auto-detect results in PR Consolidation if available */}
            {showAutoDetectResults && (
              <AutoDetectResultsWidget
                results={autoDetectResults}
                onViewOpportunity={handleViewOpportunity}
                onNavigateToConsolidation={handleNavigateToConsolidation}
                onDismiss={handleDismissAutoDetectResults}
                compact={true}
              />
            )}
            {/* Show compact Real Savings Widget in PR Consolidation */}
            <RealSavingsWidget 
              onViewDetails={handleViewSavingsDetails}
              onGenerateReport={handleGenerateSavingsReport}
              compact={true}
            />
            <EnhancedPRConsolidationDashboard 
              onAutoDetectOpportunities={handleAutoDetectOpportunities}
              onSubmitForApproval={handleSubmitForApproval}
              onOpenSavingsTracker={handleOpenSavingsTracker}
              onGenerateA3Report={handleGenerateA3Report}
              isAutoDetecting={isAutoDetecting}
              isSubmittingApproval={isSubmittingApproval}
              isGeneratingA3Report={isGeneratingA3Report}
              savingsData={savingsTrackingData}
              a3ReportData={currentA3Report}
            />
          </div>
        );
      
      case 'suppliers':
        return (
          <div className="space-y-6">
            <SupplierManagementDashboard />
          </div>
        );
      
      case 'supplier-evaluation':
        return (
          <div className="space-y-6">
            <VendorEvaluationDashboard />
          </div>
        );
      
      case 'analytics':
        return (
          <div className="space-y-6">
            <DataVisualization />
          </div>
        );
      
      default:
        return (
          <div className="space-y-6">
            <KPICards />
            <DataVisualization />
          </div>
        );
    }
  };

  const getPageTitle = (tabId: string) => {
    const titles: { [key: string]: string } = {
      'dashboard': 'e-Procurement Dashboard',
      'pre-purchase-request': 'Pra-Purchase Request Dashboard',
      'purchase-request': 'Purchase Request Management',
      'sourcing-rfx': 'Sourcing & RFx Management',
      'technical-commercial-evaluation': 'Technical & Commercial Evaluation',
      'negotiation-po': 'Negotiation & PO Issuance',
      'rfq-tender': 'RFQ & Tender Management',
      'purchase-order': 'Purchase Order Management',
      'pr-consolidation': 'Enhanced PR Consolidation & Real Savings',
      'contracts': 'Contract Management & SLA',
      'goods-receiving-qc': 'Goods Receiving & Quality Control',
      'po-monitoring': 'PO Monitoring & Payment Management',
      'po-exception-monitoring': 'PO Exception Monitoring',
      'suppliers': 'Vendor/Supplier Management',
      'supplier-evaluation': 'Vendor/Supplier Evaluation Dashboard',
      'vendor-due-diligence': 'Vendor/Supplier Due Diligence',
      'cost-down': 'Procurement Cost Down Program',
      'cost-audit': 'Cost Reduction Audit & Compliance',
      'analytics': 'Analytics & Reports',
      'calendar': 'Procurement Calendar',
      'alerts': 'Alerts & Notifications',
      'settings': 'System Settings',
    };
    return titles[tabId] || 'Dashboard';
  };

  const getPageDescription = (tabId: string) => {
    const descriptions: { [key: string]: string } = {
      'dashboard': `Welcome back, ${currentRole}. Here's your procurement overview with real-time exception monitoring and savings tracking.`,
      'pre-purchase-request': 'Initialize procurement needs before creating formal purchase requests with comprehensive division-based analytics and approval workflows.',
      'purchase-request': 'Create and manage formal purchase requests with structured approval workflow.',
      'sourcing-rfx': 'Manage procurement sourcing activities, RFI/RFQ/RFP processes, and vendor responses.',
      'technical-commercial-evaluation': 'Comprehensive vendor proposal evaluation using technical and commercial scoring matrices with weighted methodologies.',
      'negotiation-po': 'Finalize vendor negotiations, manage contract terms, and issue purchase orders with comprehensive approval workflows.',
      'purchase-order': 'Create, track, and manage purchase orders with comprehensive vendor integration, delivery monitoring, and financial controls.',
      'pr-consolidation': 'Advanced PR consolidation with real-time savings calculation, historical price analysis, multi-level Finance approval workflow, comprehensive A3 reporting, and integrated Cost Down program synchronization for transparent procurement cost optimization.',
      'contracts': 'Comprehensive contract lifecycle management with SLA monitoring, compliance tracking, and automated renewal processes.',
      'goods-receiving-qc': 'Comprehensive goods receiving, quality control, rejection management, under delivery tracking, and integrated payment processing with complete audit trails and vendor performance impact analysis.',
      'po-monitoring': 'Track deliveries, manage receiving, quality control, invoice verification, and payment processing with complete audit trails.',
      'po-exception-monitoring': 'Real-time monitoring and resolution tracking for problematic purchase orders including quality rejections, quantity mismatches, invoice disputes, and delivery delays with integrated vendor communication and AI-powered resolution recommendations.',
      'suppliers': 'Comprehensive supplier relationship management and performance evaluation.',
      'supplier-evaluation': 'Comprehensive vendor/supplier performance evaluation with analytics, trends, and actionable insights.',
      'vendor-due-diligence': 'Comprehensive vendor verification and risk assessment with legal, financial, technical, and compliance due diligence processes including document verification and risk mitigation strategies.',
      'cost-down': `PDCA-based cost reduction initiatives with A3 reporting methodology, Kanban project tracking, systematic improvement processes, and comprehensive ROI analytics for procurement cost optimization. ${currentA3Report ? `Currently displaying A3 Report: ${currentA3Report.title}` : 'Integrated with PR Consolidation savings tracking and continuous improvement programs.'}`,
      'cost-audit': 'Comprehensive 6-step audit framework for cost reduction initiatives with compliance tracking, audit trails, verification workflows, and standardization processes ensuring governance, risk management, and regulatory compliance for all procurement cost optimization projects.',
      'analytics': 'Advanced procurement analytics, reporting, and performance insights.',
      'calendar': 'Schedule & deadlines management for all procurement activities with event tracking, reminders, and integrated workflow coordination.',
      'alerts': 'Real-time system notifications, compliance alerts, workflow reminders, and automated escalation management with comprehensive alert rule configuration.',
      'settings': 'Comprehensive system configuration including user management, security settings, integrations, themes, and audit controls with enterprise-grade administrative tools.',
      'rfq-tender': 'Comprehensive RFQ and tender management with vendor invitation, proposal evaluation, deadline tracking, and award processes. Manage all sourcing activities from RFQ creation to vendor selection with integrated document management, vendor communication, and evaluation workflows including the three real case examples: Fuel Supply (IDR 820M), Cleaning Services (IDR 95M), and Laptop Procurement (IDR 150M).',
    };
    return descriptions[tabId] || `Manage your ${tabId.replace('-', ' ')} activities and processes.`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header 
        currentRole={currentRole} 
        onRoleChange={handleRoleChange} 
      />

      <div className="flex h-[calc(100vh-73px)]">
        {/* Sidebar */}
        <Sidebar 
          activeTab={activeTab} 
          onTabChange={handleTabChange} 
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            {/* Page Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-medium mb-1">
                    {getPageTitle(activeTab)}
                  </h1>
                  <p className="text-muted-foreground">
                    {getPageDescription(activeTab)}
                  </p>
                </div>
                
                {/* Role-specific badge */}
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Current Role</div>
                  <div className="font-medium">{currentRole}</div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            {renderDashboardContent()}
          </div>
        </main>
      </div>

      {/* Modal Forms */}
      {showPrePRForm && (
        <PrePurchaseRequestForm
          onClose={() => setShowPrePRForm(false)}
          onSubmit={(data) => {
            console.log('Pra-PR Data:', data);
            setShowPrePRForm(false);
          }}
          onSaveDraft={(data) => {
            console.log('Pra-PR Draft:', data);
          }}
        />
      )}

      {showPRForm && (
        <PurchaseRequestForm
          onClose={() => setShowPRForm(false)}
          onSubmit={(data) => {
            console.log('PR Data:', data);
            setShowPRForm(false);
          }}
          onSaveDraft={(data) => {
            console.log('PR Draft:', data);
          }}
        />
      )}

      {showPOForm && (
        <PurchaseOrderForm
          onClose={() => setShowPOForm(false)}
          onSubmit={(data) => {
            console.log('PO Data:', data);
            setShowPOForm(false);
          }}
          onSaveDraft={(data) => {
            console.log('PO Draft:', data);
          }}
        />
      )}

      {/* Opportunity Details Modal */}
      {showOpportunityDetails && (
        <OpportunityDetailsModal
          opportunity={null} // Will use default sample data
          onClose={handleCloseOpportunityDetails}
          onConsolidate={handleOpportunityConsolidate}
          onNavigateToConsolidation={handleOpportunityNavigateToConsolidation}
        />
      )}

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}