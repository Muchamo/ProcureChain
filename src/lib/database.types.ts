/**
 * TypeScript types for Supabase Database Schema
 * This file will be auto-generated after running: npx supabase gen types typescript
 *
 * For now, we define manual types that match our expected schema
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      // User Management
      users: {
        Row: {
          id: string
          email: string
          full_name: string
          role: 'admin' | 'procurement_manager' | 'buyer' | 'finance_controller' | 'vendor'
          department: string | null
          phone: string | null
          avatar_url: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['users']['Insert']>
      }

      // Supplier/Vendor Management
      suppliers: {
        Row: {
          id: string
          supplier_code: string
          company_name: string
          business_entity_type: string
          registration_number: string
          kra_pin: string
          tax_compliance_expiry: string | null
          physical_address: string
          county: string
          city: string
          postal_code: string | null
          email: string
          phone: string
          contact_person_name: string
          contact_person_phone: string
          contact_person_email: string
          bank_name: string
          bank_account_number: string
          bank_branch: string
          rating: number | null
          status: 'active' | 'inactive' | 'pending' | 'suspended'
          agpo_certified: boolean
          ncpwd_certified: boolean
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['suppliers']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['suppliers']['Insert']>
      }

      // Supplier Documents
      supplier_documents: {
        Row: {
          id: string
          supplier_id: string
          document_type: string
          document_name: string
          file_url: string
          expiry_date: string | null
          uploaded_by: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['supplier_documents']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['supplier_documents']['Insert']>
      }

      // Pre-Purchase Requests
      pre_purchase_requests: {
        Row: {
          id: string
          ppr_number: string
          title: string
          department: string
          requested_by: string
          category: string
          description: string
          estimated_value: number
          priority: 'low' | 'medium' | 'high' | 'urgent'
          justification: string
          status: 'draft' | 'submitted' | 'approved' | 'rejected' | 'converted_to_pr'
          approver_id: string | null
          approval_date: string | null
          approval_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['pre_purchase_requests']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['pre_purchase_requests']['Insert']>
      }

      // Purchase Requests
      purchase_requests: {
        Row: {
          id: string
          pr_number: string
          ppr_id: string | null
          title: string
          department: string
          requested_by: string
          category: string
          procurement_method: string
          description: string
          total_value: number
          priority: 'low' | 'medium' | 'high' | 'urgent'
          required_by_date: string
          justification: string
          budget_code: string | null
          status: 'draft' | 'pending_approval' | 'approved' | 'rejected' | 'consolidated' | 'converted_to_po'
          approval_level: number
          current_approver_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['purchase_requests']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['purchase_requests']['Insert']>
      }

      // PR Line Items
      pr_line_items: {
        Row: {
          id: string
          pr_id: string
          item_code: string
          item_name: string
          description: string
          quantity: number
          unit_of_measure: string
          estimated_unit_price: number
          estimated_total_price: number
          specifications: Json | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['pr_line_items']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['pr_line_items']['Insert']>
      }

      // PR Consolidation Opportunities
      consolidation_opportunities: {
        Row: {
          id: string
          opportunity_number: string
          item_code: string
          item_name: string
          category: string
          total_quantity: number
          estimated_saving: number
          current_avg_price: number
          negotiated_price: number | null
          recommended_vendor_id: string | null
          priority: 'low' | 'medium' | 'high'
          compatibility_score: number
          risk_level: 'low' | 'medium' | 'high'
          status: 'detected' | 'under_review' | 'approved' | 'rejected' | 'consolidated'
          reviewed_by: string | null
          reviewed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['consolidation_opportunities']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['consolidation_opportunities']['Insert']>
      }

      // Consolidated PRs
      consolidated_prs: {
        Row: {
          id: string
          consolidation_number: string
          opportunity_id: string | null
          title: string
          category: string
          total_value: number
          estimated_saving: number
          actual_saving: number | null
          status: 'draft' | 'pending_finance_approval' | 'approved' | 'rejected' | 'converted_to_rfq'
          finance_approval_level: number
          current_approver_id: string | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['consolidated_prs']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['consolidated_prs']['Insert']>
      }

      // Consolidated PR Items
      consolidated_pr_items: {
        Row: {
          id: string
          consolidated_pr_id: string
          pr_id: string
          pr_line_item_id: string
          quantity: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['consolidated_pr_items']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['consolidated_pr_items']['Insert']>
      }

      // RFQ/RFP/Tender Management
      rfx_documents: {
        Row: {
          id: string
          rfx_number: string
          rfx_type: 'rfq' | 'rfp' | 'rfi' | 'tender'
          pr_id: string | null
          consolidated_pr_id: string | null
          title: string
          description: string
          category: string
          estimated_value: number
          opening_date: string
          closing_date: string
          evaluation_criteria: Json
          technical_weight: number
          commercial_weight: number
          status: 'draft' | 'published' | 'closed' | 'evaluated' | 'awarded'
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['rfx_documents']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['rfx_documents']['Insert']>
      }

      // Vendor Invitations for RFx
      rfx_vendor_invitations: {
        Row: {
          id: string
          rfx_id: string
          supplier_id: string
          invited_at: string
          invited_by: string
          status: 'invited' | 'acknowledged' | 'submitted' | 'declined'
          acknowledged_at: string | null
          submitted_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['rfx_vendor_invitations']['Row'], 'id' | 'invited_at'>
        Update: Partial<Database['public']['Tables']['rfx_vendor_invitations']['Insert']>
      }

      // Vendor Proposals/Bids
      vendor_proposals: {
        Row: {
          id: string
          proposal_number: string
          rfx_id: string
          supplier_id: string
          total_bid_amount: number
          technical_score: number | null
          commercial_score: number | null
          total_score: number | null
          rank: number | null
          status: 'submitted' | 'under_evaluation' | 'qualified' | 'disqualified' | 'awarded' | 'rejected'
          submitted_at: string
          evaluated_at: string | null
          evaluated_by: string | null
          evaluation_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['vendor_proposals']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['vendor_proposals']['Insert']>
      }

      // Purchase Orders
      purchase_orders: {
        Row: {
          id: string
          po_number: string
          pr_id: string | null
          consolidated_pr_id: string | null
          rfx_id: string | null
          proposal_id: string | null
          supplier_id: string
          po_type: 'goods' | 'services' | 'works'
          po_date: string
          delivery_date: string
          delivery_location: string
          payment_terms: string
          total_amount: number
          vat_amount: number
          withholding_tax_amount: number
          net_amount: number
          status: 'draft' | 'pending_approval' | 'approved' | 'sent_to_vendor' | 'acknowledged' | 'in_progress' | 'partially_received' | 'fully_received' | 'cancelled'
          approval_level: number
          current_approver_id: string | null
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['purchase_orders']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['purchase_orders']['Insert']>
      }

      // PO Line Items
      po_line_items: {
        Row: {
          id: string
          po_id: string
          item_code: string
          item_name: string
          description: string
          quantity_ordered: number
          quantity_received: number
          quantity_rejected: number
          unit_of_measure: string
          unit_price: number
          total_price: number
          delivery_status: 'pending' | 'partially_received' | 'fully_received'
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['po_line_items']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['po_line_items']['Insert']>
      }

      // Goods Receiving Notes
      goods_receiving_notes: {
        Row: {
          id: string
          grn_number: string
          po_id: string
          received_date: string
          received_by: string
          delivery_note_number: string | null
          vehicle_number: string | null
          driver_name: string | null
          driver_phone: string | null
          overall_condition: 'excellent' | 'good' | 'acceptable' | 'poor'
          quality_status: 'passed' | 'partial_rejection' | 'full_rejection'
          rejection_reason: string | null
          inspector_notes: string | null
          photo_urls: Json | null
          status: 'draft' | 'submitted' | 'approved' | 'rejected'
          approved_by: string | null
          approved_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['goods_receiving_notes']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['goods_receiving_notes']['Insert']>
      }

      // GRN Line Items
      grn_line_items: {
        Row: {
          id: string
          grn_id: string
          po_line_item_id: string
          quantity_received: number
          quantity_accepted: number
          quantity_rejected: number
          rejection_reason: string | null
          quality_check_result: 'passed' | 'failed'
          inspector_notes: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['grn_line_items']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['grn_line_items']['Insert']>
      }

      // Invoices
      invoices: {
        Row: {
          id: string
          invoice_number: string
          po_id: string
          grn_id: string | null
          supplier_id: string
          invoice_date: string
          due_date: string
          subtotal: number
          vat_amount: number
          withholding_tax_amount: number
          other_charges: number
          total_amount: number
          net_payable: number
          status: 'received' | 'verified' | 'approved' | 'paid' | 'disputed' | 'cancelled'
          verified_by: string | null
          verified_at: string | null
          approved_by: string | null
          approved_at: string | null
          payment_date: string | null
          payment_reference: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['invoices']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['invoices']['Insert']>
      }

      // Contracts
      contracts: {
        Row: {
          id: string
          contract_number: string
          po_id: string | null
          supplier_id: string
          contract_type: 'goods' | 'services' | 'works' | 'framework'
          title: string
          description: string
          start_date: string
          end_date: string
          contract_value: number
          payment_schedule: Json
          sla_terms: Json
          renewal_terms: string | null
          auto_renewal: boolean
          notification_days_before_expiry: number
          status: 'draft' | 'active' | 'expiring_soon' | 'expired' | 'renewed' | 'terminated'
          compliance_status: 'compliant' | 'minor_issues' | 'major_issues' | 'non_compliant'
          created_by: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['contracts']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['contracts']['Insert']>
      }

      // Vendor Performance Evaluations
      vendor_evaluations: {
        Row: {
          id: string
          supplier_id: string
          evaluation_period_start: string
          evaluation_period_end: string
          quality_score: number
          delivery_score: number
          service_score: number
          compliance_score: number
          overall_score: number
          total_orders: number
          on_time_deliveries: number
          quality_rejections: number
          evaluation_notes: string | null
          evaluated_by: string
          evaluated_at: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['vendor_evaluations']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['vendor_evaluations']['Insert']>
      }

      // Cost Down Initiatives (A3 Reports)
      cost_down_initiatives: {
        Row: {
          id: string
          initiative_number: string
          title: string
          category: string
          current_state: string
          target_state: string
          root_cause_analysis: Json
          action_plan: Json
          target_saving: number
          actual_saving: number | null
          roi_percentage: number | null
          status: 'planning' | 'in_progress' | 'completed' | 'on_hold' | 'cancelled'
          pdca_stage: 'plan' | 'do' | 'check' | 'act'
          owner_id: string
          start_date: string
          target_completion_date: string
          actual_completion_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['cost_down_initiatives']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['cost_down_initiatives']['Insert']>
      }

      // Audit Logs
      audit_logs: {
        Row: {
          id: string
          user_id: string
          action: string
          entity_type: string
          entity_id: string
          old_values: Json | null
          new_values: Json | null
          ip_address: string | null
          user_agent: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['audit_logs']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['audit_logs']['Insert']>
      }

      // Notifications
      notifications: {
        Row: {
          id: string
          user_id: string
          title: string
          message: string
          type: 'info' | 'success' | 'warning' | 'error' | 'approval_required'
          entity_type: string | null
          entity_id: string | null
          is_read: boolean
          read_at: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['notifications']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['notifications']['Insert']>
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
