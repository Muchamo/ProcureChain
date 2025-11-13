import React from 'react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  FileText, 
  Users, 
  BarChart3, 
  Calendar,
  Bell,
  Settings,
  Truck,
  Package,
  ClipboardCheck,
  Building2,
  TrendingDown,
  Shield,
  Search,
  Edit,
  HandHeart,
  FileCheck,
  DollarSign,
  Target,
  CheckCircle,
  Scale,
  Layers,
  PackageCheck,
  Combine,
  AlertTriangle
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const menuSections = [
    {
      title: 'Main Dashboard',
      items: [
        { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard }
      ]
    },
    {
      title: 'Procurement Flow',
      items: [
        { id: 'pre-purchase-request', label: 'Pra-Purchase Request', icon: FileText },
        { id: 'purchase-request', label: 'Purchase Request', icon: Edit },
        { id: 'purchase-order', label: 'Purchase Order', icon: ShoppingCart },
        { id: 'sourcing-rfx', label: 'Sourcing & RFx', icon: Search },
        { id: 'pr-consolidation', label: 'PR Consolidation', icon: Combine }
      ]
    },
    {
      title: 'Evaluation & Approval',
      items: [
        { id: 'technical-commercial-evaluation', label: 'Technical & Commercial Evaluation', icon: ClipboardCheck },
        { id: 'negotiation-po', label: 'Negotiation & PO Issuance', icon: HandHeart },
        { id: 'rfq-tender', label: 'RFQ & Tender', icon: FileCheck }
      ]
    },
    {
      title: 'Receiving & Quality Control',
      items: [
        { id: 'goods-receiving-qc', label: 'Goods Receiving & Quality Control', icon: PackageCheck },
        { id: 'po-monitoring', label: 'PO Monitoring & Payment Management', icon: Package },
        { id: 'po-exception-monitoring', label: 'PO Exception Monitoring', icon: AlertTriangle }
      ]
    },
    {
      title: 'Contract & Compliance',
      items: [
        { id: 'contracts', label: 'Contract Management & SLA', icon: FileText },
      ]
    },
    {
      title: 'Vendor/Supplier Management',
      items: [
        { id: 'suppliers', label: 'Vendor/Supplier Management', icon: Building2 },
        { id: 'supplier-evaluation', label: 'Vendor/Supplier Evaluation Dashboard', icon: BarChart3 },
        { id: 'vendor-due-diligence', label: 'Vendor/Supplier Due Diligence', icon: Shield }
      ]
    },
    {
      title: 'Cost Management',
      items: [
        { id: 'cost-down', label: 'Procurement Cost Down Program', icon: TrendingDown },
        { id: 'cost-audit', label: 'Cost Reduction Audit & Compliance', icon: Scale }
      ]
    },
    {
      title: 'System & Tools',
      items: [
        { id: 'analytics', label: 'Analytics & Reports', icon: BarChart3 },
        { id: 'calendar', label: 'Procurement Calendar', icon: Calendar },
        { id: 'alerts', label: 'Alerts & Notifications', icon: Bell },
        { id: 'settings', label: 'System Settings', icon: Settings }
      ]
    }
  ];

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border h-full">
      <div className="p-6">
        <h2 className="text-lg font-medium text-sidebar-foreground mb-6">e-Procurement System</h2>
        
        <ScrollArea className="h-[calc(100vh-140px)]">
          <div className="space-y-6">
            {menuSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs uppercase tracking-wider text-sidebar-foreground/70 mb-3 px-2">
                  {section.title}
                </h3>
                <div className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Button
                        key={item.id}
                        variant={activeTab === item.id ? 'secondary' : 'ghost'}
                        className={`w-full justify-start h-auto py-3 px-3 text-left ${
                          activeTab === item.id 
                            ? 'bg-sidebar-accent text-sidebar-accent-foreground' 
                            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                        }`}
                        onClick={() => onTabChange(item.id)}
                      >
                        <Icon className="h-4 w-4 mr-3 flex-shrink-0" />
                        <span className="text-sm leading-tight">{item.label}</span>
                      </Button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}