export interface PricingTier {
    id: string;
    name: string;
    monthlyPricePhp: number;
    annualMonthlyPricePhp: number;
    annualTotalPhp: number;
    priceNote: string;
    audience: string;
    highlighted?: boolean;
    badge?: string;
    ctaLabel: string;
    features: string[];
}

/**
 * Placeholder PHP pricing tiers grounded in verified Folix workspace capabilities.
 * Editable before launch. All plans begin with the platform's 30-day free trial.
 */
export const pricingTiers: PricingTier[] = [
    {
        id: 'solo-desk',
        name: 'Solo Desk',
        monthlyPricePhp: 1490,
        annualMonthlyPricePhp: 1240,
        annualTotalPhp: 14880,
        priceNote: 'Placeholder rate · billed in PHP',
        audience:
            'For independent practitioners and single-chair clinics replacing paper charts and spreadsheets.',
        ctaLabel: 'Start Free Trial',
        features: [
            '1 organization workspace (Asia/Manila default)',
            'QR patient intake forms with RA 10173 consent & signature',
            'Scheduled appointments and walk-in check-in queue',
            'Service catalog, treatment history, and follow-up tracking',
            'Cash, GCash, Card, and Bank transfer payment ledger',
            'Printable receipts and visit summaries',
        ],
    },
    {
        id: 'clinic-team',
        name: 'Clinic Team',
        monthlyPricePhp: 2990,
        annualMonthlyPricePhp: 2490,
        annualTotalPhp: 29880,
        priceNote: 'Placeholder rate · billed in PHP',
        audience:
            'For busy Philippine clinics with receptionists, associate doctors, and HMO receivables.',
        highlighted: true,
        badge: 'Most Practical for Clinics',
        ctaLabel: 'Start Free Trial',
        features: [
            'Everything in Solo Desk, plus multi-staff team invitations',
            'Dental FDI tooth & surface charting + all industry presets',
            'Third-party HMO & corporate receivables tracking',
            'Role-based permissions for reception, providers, and owners',
            'Revision history on service records & void/replace payment audit',
            'QR Studio printable counter standees and financial reports',
        ],
    },
    {
        id: 'multi-branch',
        name: 'Multi-Branch',
        monthlyPricePhp: 5990,
        annualMonthlyPricePhp: 4990,
        annualTotalPhp: 59880,
        priceNote: 'Placeholder rate · up to 3 branch workspaces',
        audience:
            'For growing clinic groups operating separate branch workspaces under one leadership team.',
        ctaLabel: 'Start Free Trial',
        features: [
            'Up to 3 isolated branch organization workspaces',
            'Instant workspace switching with strict tenant data isolation',
            'Custom intake form templates and standardized service catalogs',
            'VAT-registered workspace toggle and printable table reports',
            'Full organization-scoped staff activity log per branch',
            'Assisted catalog setup with our Manila onboarding team',
        ],
    },
];
