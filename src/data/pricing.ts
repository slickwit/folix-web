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
 * PHP pricing tiers. All plans begin with the platform's 30-day free trial.
 */
export const pricingTiers: PricingTier[] = [
    {
        id: 'solo-desk',
        name: 'Solo Desk',
        monthlyPricePhp: 1490,
        annualMonthlyPricePhp: 1240,
        annualTotalPhp: 14880,
        priceNote: 'Billed in PHP',
        audience:
            'For independent practitioners and solo service businesses replacing paper records and spreadsheets.',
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
        id: 'service-team',
        name: 'Team',
        monthlyPricePhp: 2999,
        annualMonthlyPricePhp: 2490,
        annualTotalPhp: 29880,
        priceNote: 'Billed in PHP',
        audience:
            'For appointment and service businesses with front-desk staff and providers.',
        highlighted: true,
        badge: 'Popular for Teams',
        ctaLabel: 'Start Free Trial',
        features: [
            'Everything in Solo Desk, plus multi-staff team invitations',
            'Optional Dental FDI tooth charting and HMO receivables modules',
            'Role-based permissions for reception, providers, and owners',
            'Revision history on service records & void/replace payment audit',
            'QR Studio printable counter standees and financial reports',
        ],
    },
    {
        id: 'business',
        name: 'Business',
        monthlyPricePhp: 5990,
        annualMonthlyPricePhp: 4990,
        annualTotalPhp: 59880,
        priceNote: 'Billed in PHP',
        audience:
            'For growing appointment and service businesses with larger teams.',
        ctaLabel: 'Start Free Trial',
        features: [
            'Custom intake form templates and standardized service catalogs',
            'VAT-registered workspace toggle and printable table reports',
            'Full organization-scoped staff activity log per branch',
        ],
    },
];
