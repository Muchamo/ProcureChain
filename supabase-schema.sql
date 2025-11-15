-- ProcureChain Database Schema for Supabase
-- Kenyan Procurement Management System
-- Run this in Supabase SQL Editor to set up your database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable Row Level Security
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO postgres, anon, authenticated, service_role;

-- ============================================
-- 1. USER MANAGEMENT
-- ============================================

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('admin', 'procurement_manager', 'buyer', 'finance_controller', 'vendor')),
    department TEXT,
    phone TEXT,
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 2. SUPPLIER/VENDOR MANAGEMENT
-- ============================================

CREATE TABLE public.suppliers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    supplier_code TEXT UNIQUE NOT NULL,
    company_name TEXT NOT NULL,
    business_entity_type TEXT NOT NULL,
    registration_number TEXT NOT NULL,
    kra_pin TEXT NOT NULL,
    tax_compliance_expiry DATE,
    physical_address TEXT NOT NULL,
    county TEXT NOT NULL,
    city TEXT NOT NULL,
    postal_code TEXT,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    contact_person_name TEXT NOT NULL,
    contact_person_phone TEXT NOT NULL,
    contact_person_email TEXT NOT NULL,
    bank_name TEXT NOT NULL,
    bank_account_number TEXT NOT NULL,
    bank_branch TEXT NOT NULL,
    rating NUMERIC(3,2),
    status TEXT DEFAULT 'pending' CHECK (status IN ('active', 'inactive', 'pending', 'suspended')),
    agpo_certified BOOLEAN DEFAULT false,
    ncpwd_certified BOOLEAN DEFAULT false,
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.supplier_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    supplier_id UUID REFERENCES public.suppliers(id) ON DELETE CASCADE,
    document_type TEXT NOT NULL,
    document_name TEXT NOT NULL,
    file_url TEXT NOT NULL,
    expiry_date DATE,
    uploaded_by UUID REFERENCES public.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 3. PURCHASE REQUEST WORKFLOW
-- ============================================

-- Pre-Purchase Requests
CREATE TABLE public.pre_purchase_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ppr_number TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    department TEXT NOT NULL,
    requested_by UUID REFERENCES public.users(id),
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    estimated_value NUMERIC(15,2) NOT NULL,
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    justification TEXT NOT NULL,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'rejected', 'converted_to_pr')),
    approver_id UUID REFERENCES public.users(id),
    approval_date TIMESTAMPTZ,
    approval_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Purchase Requests
CREATE TABLE public.purchase_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pr_number TEXT UNIQUE NOT NULL,
    ppr_id UUID REFERENCES public.pre_purchase_requests(id),
    title TEXT NOT NULL,
    department TEXT NOT NULL,
    requested_by UUID REFERENCES public.users(id),
    category TEXT NOT NULL,
    procurement_method TEXT NOT NULL,
    description TEXT NOT NULL,
    total_value NUMERIC(15,2) NOT NULL,
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    required_by_date DATE NOT NULL,
    justification TEXT NOT NULL,
    budget_code TEXT,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'pending_approval', 'approved', 'rejected', 'consolidated', 'converted_to_po')),
    approval_level INTEGER DEFAULT 0,
    current_approver_id UUID REFERENCES public.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- PR Line Items
CREATE TABLE public.pr_line_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pr_id UUID REFERENCES public.purchase_requests(id) ON DELETE CASCADE,
    item_code TEXT NOT NULL,
    item_name TEXT NOT NULL,
    description TEXT,
    quantity NUMERIC(15,2) NOT NULL,
    unit_of_measure TEXT NOT NULL,
    estimated_unit_price NUMERIC(15,2) NOT NULL,
    estimated_total_price NUMERIC(15,2) NOT NULL,
    specifications JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 4. PR CONSOLIDATION & COST SAVINGS
-- ============================================

-- Consolidation Opportunities (Auto-detected)
CREATE TABLE public.consolidation_opportunities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    opportunity_number TEXT UNIQUE NOT NULL,
    item_code TEXT NOT NULL,
    item_name TEXT NOT NULL,
    category TEXT NOT NULL,
    total_quantity NUMERIC(15,2) NOT NULL,
    estimated_saving NUMERIC(15,2) NOT NULL,
    current_avg_price NUMERIC(15,2) NOT NULL,
    negotiated_price NUMERIC(15,2),
    recommended_vendor_id UUID REFERENCES public.suppliers(id),
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    compatibility_score NUMERIC(5,2) NOT NULL,
    risk_level TEXT DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high')),
    status TEXT DEFAULT 'detected' CHECK (status IN ('detected', 'under_review', 'approved', 'rejected', 'consolidated')),
    reviewed_by UUID REFERENCES public.users(id),
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Consolidated PRs
CREATE TABLE public.consolidated_prs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    consolidation_number TEXT UNIQUE NOT NULL,
    opportunity_id UUID REFERENCES public.consolidation_opportunities(id),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    total_value NUMERIC(15,2) NOT NULL,
    estimated_saving NUMERIC(15,2) NOT NULL,
    actual_saving NUMERIC(15,2),
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'pending_finance_approval', 'approved', 'rejected', 'converted_to_rfq')),
    finance_approval_level INTEGER DEFAULT 0,
    current_approver_id UUID REFERENCES public.users(id),
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Consolidated PR Items (links PRs to consolidation)
CREATE TABLE public.consolidated_pr_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    consolidated_pr_id UUID REFERENCES public.consolidated_prs(id) ON DELETE CASCADE,
    pr_id UUID REFERENCES public.purchase_requests(id),
    pr_line_item_id UUID REFERENCES public.pr_line_items(id),
    quantity NUMERIC(15,2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 5. SOURCING & RFx MANAGEMENT
-- ============================================

-- RFQ/RFP/Tender Documents
CREATE TABLE public.rfx_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    rfx_number TEXT UNIQUE NOT NULL,
    rfx_type TEXT NOT NULL CHECK (rfx_type IN ('rfq', 'rfp', 'rfi', 'tender')),
    pr_id UUID REFERENCES public.purchase_requests(id),
    consolidated_pr_id UUID REFERENCES public.consolidated_prs(id),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    estimated_value NUMERIC(15,2) NOT NULL,
    opening_date TIMESTAMPTZ NOT NULL,
    closing_date TIMESTAMPTZ NOT NULL,
    evaluation_criteria JSONB NOT NULL,
    technical_weight NUMERIC(5,2) DEFAULT 60.00,
    commercial_weight NUMERIC(5,2) DEFAULT 40.00,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'closed', 'evaluated', 'awarded')),
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Vendor Invitations
CREATE TABLE public.rfx_vendor_invitations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    rfx_id UUID REFERENCES public.rfx_documents(id) ON DELETE CASCADE,
    supplier_id UUID REFERENCES public.suppliers(id),
    invited_at TIMESTAMPTZ DEFAULT NOW(),
    invited_by UUID REFERENCES public.users(id),
    status TEXT DEFAULT 'invited' CHECK (status IN ('invited', 'acknowledged', 'submitted', 'declined')),
    acknowledged_at TIMESTAMPTZ,
    submitted_at TIMESTAMPTZ,
    UNIQUE(rfx_id, supplier_id)
);

-- Vendor Proposals/Bids
CREATE TABLE public.vendor_proposals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    proposal_number TEXT UNIQUE NOT NULL,
    rfx_id UUID REFERENCES public.rfx_documents(id),
    supplier_id UUID REFERENCES public.suppliers(id),
    total_bid_amount NUMERIC(15,2) NOT NULL,
    technical_score NUMERIC(5,2),
    commercial_score NUMERIC(5,2),
    total_score NUMERIC(5,2),
    rank INTEGER,
    status TEXT DEFAULT 'submitted' CHECK (status IN ('submitted', 'under_evaluation', 'qualified', 'disqualified', 'awarded', 'rejected')),
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    evaluated_at TIMESTAMPTZ,
    evaluated_by UUID REFERENCES public.users(id),
    evaluation_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 6. PURCHASE ORDERS
-- ============================================

CREATE TABLE public.purchase_orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    po_number TEXT UNIQUE NOT NULL,
    pr_id UUID REFERENCES public.purchase_requests(id),
    consolidated_pr_id UUID REFERENCES public.consolidated_prs(id),
    rfx_id UUID REFERENCES public.rfx_documents(id),
    proposal_id UUID REFERENCES public.vendor_proposals(id),
    supplier_id UUID REFERENCES public.suppliers(id) NOT NULL,
    po_type TEXT NOT NULL CHECK (po_type IN ('goods', 'services', 'works')),
    po_date DATE NOT NULL,
    delivery_date DATE NOT NULL,
    delivery_location TEXT NOT NULL,
    payment_terms TEXT NOT NULL,
    total_amount NUMERIC(15,2) NOT NULL,
    vat_amount NUMERIC(15,2) DEFAULT 0,
    withholding_tax_amount NUMERIC(15,2) DEFAULT 0,
    net_amount NUMERIC(15,2) NOT NULL,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'pending_approval', 'approved', 'sent_to_vendor', 'acknowledged', 'in_progress', 'partially_received', 'fully_received', 'cancelled')),
    approval_level INTEGER DEFAULT 0,
    current_approver_id UUID REFERENCES public.users(id),
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- PO Line Items
CREATE TABLE public.po_line_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    po_id UUID REFERENCES public.purchase_orders(id) ON DELETE CASCADE,
    item_code TEXT NOT NULL,
    item_name TEXT NOT NULL,
    description TEXT,
    quantity_ordered NUMERIC(15,2) NOT NULL,
    quantity_received NUMERIC(15,2) DEFAULT 0,
    quantity_rejected NUMERIC(15,2) DEFAULT 0,
    unit_of_measure TEXT NOT NULL,
    unit_price NUMERIC(15,2) NOT NULL,
    total_price NUMERIC(15,2) NOT NULL,
    delivery_status TEXT DEFAULT 'pending' CHECK (delivery_status IN ('pending', 'partially_received', 'fully_received')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 7. GOODS RECEIVING & QUALITY CONTROL
-- ============================================

-- Goods Receiving Notes
CREATE TABLE public.goods_receiving_notes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    grn_number TEXT UNIQUE NOT NULL,
    po_id UUID REFERENCES public.purchase_orders(id),
    received_date DATE NOT NULL,
    received_by UUID REFERENCES public.users(id),
    delivery_note_number TEXT,
    vehicle_number TEXT,
    driver_name TEXT,
    driver_phone TEXT,
    overall_condition TEXT CHECK (overall_condition IN ('excellent', 'good', 'acceptable', 'poor')),
    quality_status TEXT CHECK (quality_status IN ('passed', 'partial_rejection', 'full_rejection')),
    rejection_reason TEXT,
    inspector_notes TEXT,
    photo_urls JSONB,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'rejected')),
    approved_by UUID REFERENCES public.users(id),
    approved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- GRN Line Items
CREATE TABLE public.grn_line_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    grn_id UUID REFERENCES public.goods_receiving_notes(id) ON DELETE CASCADE,
    po_line_item_id UUID REFERENCES public.po_line_items(id),
    quantity_received NUMERIC(15,2) NOT NULL,
    quantity_accepted NUMERIC(15,2) NOT NULL,
    quantity_rejected NUMERIC(15,2) DEFAULT 0,
    rejection_reason TEXT,
    quality_check_result TEXT CHECK (quality_check_result IN ('passed', 'failed')),
    inspector_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 8. INVOICES & PAYMENTS
-- ============================================

CREATE TABLE public.invoices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invoice_number TEXT UNIQUE NOT NULL,
    po_id UUID REFERENCES public.purchase_orders(id),
    grn_id UUID REFERENCES public.goods_receiving_notes(id),
    supplier_id UUID REFERENCES public.suppliers(id) NOT NULL,
    invoice_date DATE NOT NULL,
    due_date DATE NOT NULL,
    subtotal NUMERIC(15,2) NOT NULL,
    vat_amount NUMERIC(15,2) DEFAULT 0,
    withholding_tax_amount NUMERIC(15,2) DEFAULT 0,
    other_charges NUMERIC(15,2) DEFAULT 0,
    total_amount NUMERIC(15,2) NOT NULL,
    net_payable NUMERIC(15,2) NOT NULL,
    status TEXT DEFAULT 'received' CHECK (status IN ('received', 'verified', 'approved', 'paid', 'disputed', 'cancelled')),
    verified_by UUID REFERENCES public.users(id),
    verified_at TIMESTAMPTZ,
    approved_by UUID REFERENCES public.users(id),
    approved_at TIMESTAMPTZ,
    payment_date DATE,
    payment_reference TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 9. CONTRACT MANAGEMENT
-- ============================================

CREATE TABLE public.contracts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    contract_number TEXT UNIQUE NOT NULL,
    po_id UUID REFERENCES public.purchase_orders(id),
    supplier_id UUID REFERENCES public.suppliers(id) NOT NULL,
    contract_type TEXT NOT NULL CHECK (contract_type IN ('goods', 'services', 'works', 'framework')),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    contract_value NUMERIC(15,2) NOT NULL,
    payment_schedule JSONB,
    sla_terms JSONB,
    renewal_terms TEXT,
    auto_renewal BOOLEAN DEFAULT false,
    notification_days_before_expiry INTEGER DEFAULT 30,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'expiring_soon', 'expired', 'renewed', 'terminated')),
    compliance_status TEXT DEFAULT 'compliant' CHECK (compliance_status IN ('compliant', 'minor_issues', 'major_issues', 'non_compliant')),
    created_by UUID REFERENCES public.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 10. VENDOR PERFORMANCE
-- ============================================

CREATE TABLE public.vendor_evaluations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    supplier_id UUID REFERENCES public.suppliers(id),
    evaluation_period_start DATE NOT NULL,
    evaluation_period_end DATE NOT NULL,
    quality_score NUMERIC(5,2) NOT NULL,
    delivery_score NUMERIC(5,2) NOT NULL,
    service_score NUMERIC(5,2) NOT NULL,
    compliance_score NUMERIC(5,2) NOT NULL,
    overall_score NUMERIC(5,2) NOT NULL,
    total_orders INTEGER DEFAULT 0,
    on_time_deliveries INTEGER DEFAULT 0,
    quality_rejections INTEGER DEFAULT 0,
    evaluation_notes TEXT,
    evaluated_by UUID REFERENCES public.users(id),
    evaluated_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 11. COST DOWN INITIATIVES (A3 Reports)
-- ============================================

CREATE TABLE public.cost_down_initiatives (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    initiative_number TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    current_state TEXT NOT NULL,
    target_state TEXT NOT NULL,
    root_cause_analysis JSONB,
    action_plan JSONB,
    target_saving NUMERIC(15,2) NOT NULL,
    actual_saving NUMERIC(15,2),
    roi_percentage NUMERIC(5,2),
    status TEXT DEFAULT 'planning' CHECK (status IN ('planning', 'in_progress', 'completed', 'on_hold', 'cancelled')),
    pdca_stage TEXT DEFAULT 'plan' CHECK (pdca_stage IN ('plan', 'do', 'check', 'act')),
    owner_id UUID REFERENCES public.users(id),
    start_date DATE NOT NULL,
    target_completion_date DATE NOT NULL,
    actual_completion_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 12. AUDIT & NOTIFICATIONS
-- ============================================

-- Audit Logs
CREATE TABLE public.audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id),
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id UUID NOT NULL,
    old_values JSONB,
    new_values JSONB,
    ip_address TEXT,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.users(id),
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT DEFAULT 'info' CHECK (type IN ('info', 'success', 'warning', 'error', 'approval_required')),
    entity_type TEXT,
    entity_id UUID,
    is_read BOOLEAN DEFAULT false,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- INDEXES for Performance
-- ============================================

CREATE INDEX idx_suppliers_status ON public.suppliers(status);
CREATE INDEX idx_suppliers_rating ON public.suppliers(rating);
CREATE INDEX idx_purchase_requests_status ON public.purchase_requests(status);
CREATE INDEX idx_purchase_requests_department ON public.purchase_requests(department);
CREATE INDEX idx_purchase_orders_status ON public.purchase_orders(status);
CREATE INDEX idx_purchase_orders_supplier ON public.purchase_orders(supplier_id);
CREATE INDEX idx_rfx_documents_status ON public.rfx_documents(status);
CREATE INDEX idx_invoices_status ON public.invoices(status);
CREATE INDEX idx_contracts_status ON public.contracts(status);
CREATE INDEX idx_notifications_user_unread ON public.notifications(user_id, is_read);
CREATE INDEX idx_audit_logs_entity ON public.audit_logs(entity_type, entity_id);

-- ============================================
-- TRIGGERS for updated_at timestamps
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_suppliers_updated_at BEFORE UPDATE ON public.suppliers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_pre_purchase_requests_updated_at BEFORE UPDATE ON public.pre_purchase_requests FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_purchase_requests_updated_at BEFORE UPDATE ON public.purchase_requests FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_consolidation_opportunities_updated_at BEFORE UPDATE ON public.consolidation_opportunities FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_consolidated_prs_updated_at BEFORE UPDATE ON public.consolidated_prs FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_rfx_documents_updated_at BEFORE UPDATE ON public.rfx_documents FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_vendor_proposals_updated_at BEFORE UPDATE ON public.vendor_proposals FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_purchase_orders_updated_at BEFORE UPDATE ON public.purchase_orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_po_line_items_updated_at BEFORE UPDATE ON public.po_line_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_goods_receiving_notes_updated_at BEFORE UPDATE ON public.goods_receiving_notes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_invoices_updated_at BEFORE UPDATE ON public.invoices FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_contracts_updated_at BEFORE UPDATE ON public.contracts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cost_down_initiatives_updated_at BEFORE UPDATE ON public.cost_down_initiatives FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================

-- Enable RLS on all tables
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supplier_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pre_purchase_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchase_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pr_line_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consolidation_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consolidated_prs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consolidated_pr_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rfx_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rfx_vendor_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchase_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.po_line_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goods_receiving_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grn_line_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendor_evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cost_down_initiatives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Example RLS Policies (customize based on your needs)

-- Users: Everyone can read, only admins can update
CREATE POLICY "Users are viewable by authenticated users" ON public.users FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can update own profile" ON public.users FOR UPDATE TO authenticated USING (auth.uid() = id);

-- Suppliers: All authenticated users can view, only procurement roles can modify
CREATE POLICY "Suppliers viewable by authenticated" ON public.suppliers FOR SELECT TO authenticated USING (true);
CREATE POLICY "Suppliers modifiable by procurement" ON public.suppliers FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE id = auth.uid()
            AND role IN ('admin', 'procurement_manager', 'buyer')
        )
    );

-- Notifications: Users can only see their own
CREATE POLICY "Users see own notifications" ON public.notifications FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY "Users update own notifications" ON public.notifications FOR UPDATE TO authenticated USING (user_id = auth.uid());

-- Audit logs: Read-only for admins
CREATE POLICY "Audit logs viewable by admins" ON public.audit_logs FOR SELECT TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE id = auth.uid()
            AND role = 'admin'
        )
    );

-- ============================================
-- FUNCTIONS & VIEWS
-- ============================================

-- Function to get user role
CREATE OR REPLACE FUNCTION get_user_role(user_id UUID)
RETURNS TEXT AS $$
    SELECT role FROM public.users WHERE id = user_id;
$$ LANGUAGE SQL SECURITY DEFINER;

-- Function to calculate PO totals with tax
CREATE OR REPLACE FUNCTION calculate_po_totals(
    subtotal NUMERIC,
    vat_rate NUMERIC DEFAULT 16,
    wht_rate NUMERIC DEFAULT 6
)
RETURNS TABLE(vat_amount NUMERIC, wht_amount NUMERIC, net_amount NUMERIC) AS $$
BEGIN
    RETURN QUERY SELECT
        ROUND(subtotal * (vat_rate / 100), 2) AS vat_amount,
        ROUND(subtotal * (wht_rate / 100), 2) AS wht_amount,
        ROUND(subtotal + (subtotal * vat_rate / 100) - (subtotal * wht_rate / 100), 2) AS net_amount;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- SAMPLE DATA (Optional - for testing)
-- ============================================

-- Create admin user (after sign up via Supabase Auth)
-- Replace 'your-user-id' with actual UUID from auth.users
/*
INSERT INTO public.users (id, email, full_name, role, department, is_active)
VALUES
    ('your-user-id', 'admin@procurechain.co.ke', 'System Administrator', 'admin', 'IT', true);
*/

COMMENT ON SCHEMA public IS 'ProcureChain - Kenyan Procurement Management System';
