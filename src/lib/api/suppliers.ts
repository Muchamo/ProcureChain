/**
 * Supplier API Service
 * Handles all supplier/vendor related database operations
 */

import { supabase } from '../supabase';
import type { Database } from '../database.types';

type Supplier = Database['public']['Tables']['suppliers']['Row'];
type SupplierInsert = Database['public']['Tables']['suppliers']['Insert'];
type SupplierUpdate = Database['public']['Tables']['suppliers']['Update'];

/**
 * Get all suppliers with optional filters
 */
export async function getSuppliers(filters?: {
  status?: string;
  county?: string;
  agpo_certified?: boolean;
}) {
  let query = supabase.from('suppliers').select('*');

  if (filters?.status) {
    query = query.eq('status', filters.status);
  }
  if (filters?.county) {
    query = query.eq('county', filters.county);
  }
  if (filters?.agpo_certified !== undefined) {
    query = query.eq('agpo_certified', filters.agpo_certified);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

/**
 * Get a single supplier by ID
 */
export async function getSupplier(id: string) {
  const { data, error } = await supabase
    .from('suppliers')
    .select('*, supplier_documents(*)')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

/**
 * Create a new supplier
 */
export async function createSupplier(supplier: SupplierInsert) {
  const { data, error } = await supabase
    .from('suppliers')
    .insert(supplier)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Update a supplier
 */
export async function updateSupplier(id: string, updates: SupplierUpdate) {
  const { data, error } = await supabase
    .from('suppliers')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Delete a supplier
 */
export async function deleteSupplier(id: string) {
  const { error } = await supabase
    .from('suppliers')
    .delete()
    .eq('id', id);

  if (error) throw error;
}

/**
 * Upload supplier document
 */
export async function uploadSupplierDocument(
  supplierId: string,
  file: File,
  documentType: string
) {
  // Upload file to Supabase Storage
  const fileName = `${supplierId}/${documentType}-${Date.now()}-${file.name}`;
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('supplier-documents')
    .upload(fileName, file);

  if (uploadError) throw uploadError;

  // Get public URL
  const { data: urlData } = supabase.storage
    .from('supplier-documents')
    .getPublicUrl(fileName);

  // Create document record
  const { data, error } = await supabase
    .from('supplier_documents')
    .insert({
      supplier_id: supplierId,
      document_type: documentType,
      document_name: file.name,
      file_url: urlData.publicUrl,
      uploaded_by: (await supabase.auth.getUser()).data.user?.id || '',
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Get supplier performance metrics
 */
export async function getSupplierPerformance(supplierId: string) {
  const { data, error } = await supabase
    .from('vendor_evaluations')
    .select('*')
    .eq('supplier_id', supplierId)
    .order('evaluation_period_end', { ascending: false });

  if (error) throw error;
  return data;
}

/**
 * Subscribe to supplier changes (real-time)
 */
export function subscribeToSuppliers(callback: (payload: any) => void) {
  return supabase
    .channel('suppliers-changes')
    .on('postgres_changes',
      { event: '*', schema: 'public', table: 'suppliers' },
      callback
    )
    .subscribe();
}
