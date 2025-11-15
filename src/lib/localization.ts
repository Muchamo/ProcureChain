/**
 * Kenyan Localization Configuration for ProcureChain
 */

export const localization = {
  // Country and Currency
  country: 'Kenya',
  countryCode: 'KE',
  currency: 'KES',
  currencySymbol: 'KSh',
  locale: 'en-KE',

  // Kenyan Procurement Methods (as per PPDA Act 2015)
  procurementMethods: [
    { value: 'open-tender', label: 'Open Tender' },
    { value: 'restricted-tender', label: 'Restricted Tender' },
    { value: 'request-for-proposals', label: 'Request for Proposals (RFP)' },
    { value: 'request-for-quotations', label: 'Request for Quotations (RFQ)' },
    { value: 'direct-procurement', label: 'Direct Procurement' },
    { value: 'specially-permitted', label: 'Specially Permitted Procurement' },
    { value: 'framework-contract', label: 'Framework Contract' },
    { value: 'low-value', label: 'Low Value Procurement' }
  ],

  // Kenyan Business Entity Types
  businessEntityTypes: [
    { value: 'limited-company', label: 'Limited Company (Ltd)' },
    { value: 'public-limited', label: 'Public Limited Company (PLC)' },
    { value: 'partnership', label: 'Partnership' },
    { value: 'sole-proprietor', label: 'Sole Proprietor' },
    { value: 'ngo', label: 'Non-Governmental Organization (NGO)' },
    { value: 'cooperative', label: 'Cooperative Society' },
    { value: 'trust', label: 'Trust' },
    { value: 'association', label: 'Association' }
  ],

  // Kenyan Regulatory Compliance Requirements
  complianceDocuments: [
    { value: 'certificate-of-incorporation', label: 'Certificate of Incorporation' },
    { value: 'kra-pin', label: 'KRA PIN Certificate' },
    { value: 'tax-compliance', label: 'Tax Compliance Certificate' },
    { value: 'nssf-compliance', label: 'NSSF Compliance Certificate' },
    { value: 'nhif-compliance', label: 'NHIF Compliance Certificate' },
    { value: 'agpo-certificate', label: 'AGPO Certificate (if applicable)' },
    { value: 'ncpwd-certificate', label: 'NCPWD Certificate (if applicable)' },
    { value: 'nca-registration', label: 'NCA Registration (for construction)' },
    { value: 'business-permit', label: 'County Business Permit' },
    { value: 'cr12', label: 'CR12 (Certificate of Current Directors)' }
  ],

  // Kenyan Counties (for regional operations)
  counties: [
    'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Thika',
    'Malindi', 'Kitale', 'Garissa', 'Kakamega', 'Meru', 'Nyeri',
    'Machakos', 'Kiambu', 'Kajiado', 'Narok', 'Kericho', 'Bomet',
    'Bungoma', 'Busia', 'Homa Bay', 'Kilifi', 'Kisii', 'Kwale',
    'Laikipia', 'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit',
    'Migori', 'Murang\'a', 'Nandi', 'Nyandarua', 'Nyamira', 'Samburu',
    'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans-Nzoia',
    'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot', 'Baringo', 'Embu'
  ],

  // Common Kenyan Departments in Organizations
  departments: [
    'Procurement',
    'Finance',
    'Operations',
    'Production',
    'Engineering',
    'Maintenance',
    'Quality Assurance',
    'Human Resources',
    'Information Technology',
    'Sales & Marketing',
    'Logistics',
    'HSE (Health, Safety & Environment)',
    'Legal & Compliance',
    'Administration'
  ],

  // Kenyan Banks (Top Banks)
  banks: [
    'KCB Bank Kenya',
    'Equity Bank',
    'Co-operative Bank',
    'Absa Bank Kenya',
    'Standard Chartered Bank Kenya',
    'NCBA Bank',
    'Stanbic Bank Kenya',
    'I&M Bank',
    'Diamond Trust Bank (DTB)',
    'Bank of Africa Kenya',
    'Family Bank',
    'Prime Bank',
    'Sidian Bank',
    'Bank of Baroda',
    'Citibank Kenya',
    'Ecobank Kenya',
    'Guardian Bank',
    'Gulf African Bank',
    'HFC Bank',
    'Housing Finance Company of Kenya',
    'Kenya Commercial Bank',
    'National Bank of Kenya',
    'NIC Bank',
    'SBM Bank Kenya',
    'UBA Kenya'
  ],

  // Tax Rates (as per KRA)
  taxRates: {
    vat: 16, // VAT percentage
    withholdingTax: {
      goods: 6,
      services: 6,
      professionalFees: 5,
      rent: 10
    }
  }
};

/**
 * Format currency in Kenyan Shillings
 */
export function formatKES(amount: number): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

/**
 * Format number with Kenyan locale
 */
export function formatNumber(value: number, decimals: number = 0): string {
  return new Intl.NumberFormat('en-KE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

/**
 * Format date in Kenyan format (DD/MM/YYYY)
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-KE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(d);
}

/**
 * Format date and time
 */
export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat('en-KE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(d);
}

/**
 * Parse KES currency string to number
 */
export function parseKES(value: string): number {
  return parseFloat(value.replace(/[^0-9.-]+/g, ''));
}

/**
 * Calculate VAT amount
 */
export function calculateVAT(amount: number): number {
  return amount * (localization.taxRates.vat / 100);
}

/**
 * Calculate amount including VAT
 */
export function addVAT(amount: number): number {
  return amount + calculateVAT(amount);
}

/**
 * Calculate withholding tax
 */
export function calculateWithholdingTax(amount: number, type: 'goods' | 'services' | 'professionalFees' | 'rent'): number {
  const rate = localization.taxRates.withholdingTax[type];
  return amount * (rate / 100);
}
