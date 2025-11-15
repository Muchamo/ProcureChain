/**
 * Purchase Request API Service
 * Handles PR and Pre-PR operations
 */

import { supabase } from '../supabase';
import type { Database } from '../database.types';

type PurchaseRequest = Database['public']['Tables']['purchase_requests']['Row'];
type PurchaseRequestInsert = Database['public']['Tables']['purchase_requests']['Insert'];
type PurchaseRequestUpdate = Database['public']['Tables']['purchase_requests']['Update'];

/**
 * Get all purchase requests with filters
 */
export async function getPurchaseRequests(filters?: {
  status?: string;
  department?: string;
  priority?: string;
}) {
  let query = supabase
    .from('purchase_requests')
    .select(`
      *,
      pr_line_items(*),
      requested_by:users!purchase_requests_requested_by_fkey(full_name, email)
    `);

  if (filters?.status) {
    query = query.eq('status', filters.status);
  }
  if (filters?.department) {
    query = query.eq('department', filters.department);
  }
  if (filters?.priority) {
    query = query.eq('priority', filters.priority);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

/**
 * Get single purchase request
 */
export async function getPurchaseRequest(id: string) {
  const { data, error } = await supabase
    .from('purchase_requests')
    .select(`
      *,
      pr_line_items(*),
      requested_by:users!purchase_requests_requested_by_fkey(full_name, email, department)
    `)
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

/**
 * Create new purchase request
 */
export async function createPurchaseRequest(
  pr: PurchaseRequestInsert,
  lineItems: Array<Omit<Database['public']['Tables']['pr_line_items']['Insert'], 'pr_id'>>
) {
  // Create PR
  const { data: prData, error: prError } = await supabase
    .from('purchase_requests')
    .insert(pr)
    .select()
    .single();

  if (prError) throw prError;

  // Create line items
  const itemsToInsert = lineItems.map(item => ({
    ...item,
    pr_id: prData.id,
  }));

  const { data: itemsData, error: itemsError } = await supabase
    .from('pr_line_items')
    .insert(itemsToInsert)
    .select();

  if (itemsError) throw itemsError;

  return { pr: prData, lineItems: itemsData };
}

/**
 * Update purchase request status
 */
export async function updatePRStatus(
  id: string,
  status: string,
  approverId?: string,
  notes?: string
) {
  const updates: PurchaseRequestUpdate = {
    status,
    current_approver_id: approverId,
  };

  const { data, error } = await supabase
    .from('purchase_requests')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Get PRs pending approval for current user
 */
export async function getMyPendingApprovals() {
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('purchase_requests')
    .select('*, pr_line_items(*)')
    .eq('current_approver_id', user.id)
    .eq('status', 'pending_approval')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

/**
 * Subscribe to PR changes
 */
export function subscribeToPurchaseRequests(callback: (payload: any) => void) {
  return supabase
    .channel('pr-changes')
    .on('postgres_changes',
      { event: '*', schema: 'public', table: 'purchase_requests' },
      callback
    )
    .subscribe();
}
