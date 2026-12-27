export type ModuleIconName =
    'stethoscope' | 'building' | 'package' | 'shopping-bag' | 'monitor';

export interface FolixModuleInfo {
    key: string;
    name: string;
    tier: 'included' | 'addon';
    tierBadge: 'Included' | 'Pro Add-On';
    tagline: string;
    description: string;
    industryHint: string;
    icon: ModuleIconName;
    requires?: string;
    highlights: string[];
}

/**
 * Mirrors `folix-laravel/config/folix_modules.php` (read-only contract).
 */
export const includedModules: FolixModuleInfo[] = [
    {
        key: 'dental',
        name: 'Dental FDI Charting & Clinical Fields',
        tier: 'included',
        tierBadge: 'Included',
        tagline:
            'Optional Adult & Pediatric FDI tooth charts and dental intake fields.',
        description:
            'Enable interactive Adult (11–48) & Pediatric (51–85) FDI tooth charts, tooth surfaces, chairside findings, and dental medical history fields—leave off for non-dental businesses.',
        industryHint: 'Best for Dental Clinics',
        icon: 'stethoscope',
        highlights: [
            'Interactive FDI Adult (11–48) & Pediatric tooth chart',
            'Tooth surface tags & chairside clinical findings',
            'Dental allergy, medical condition & HMO metadata',
        ],
    },
    {
        key: 'third_party_payers',
        name: 'HMO & Third-Party Payer Receivables',
        tier: 'included',
        tierBadge: 'Included',
        tagline:
            'Track HMO / corporate claims, LOA numbers, and batch payouts separately.',
        description:
            'Record third-party payer claims, monitor pending receivables aging by payer, update LOA / approval codes, and confirm batch remittances with a 15-minute Undo window.',
        industryHint: 'Best for Clinics & Corporate Billing',
        icon: 'building',
        highlights: [
            'Payer rollup cards & aging tracker (7d / 30d+)',
            'Inline LOA / approval reference updates',
            'Batch payout confirmation with 15-minute Undo',
        ],
    },
];

export const proAddOnModules: FolixModuleInfo[] = [
    {
        key: 'retail_inventory',
        name: 'Retail Inventory & Stock Ledger',
        tier: 'addon',
        tierBadge: 'Pro Add-On',
        tagline:
            'SKU & USB barcode catalog with append-only stock movement tracking.',
        description:
            'Sell retail products right beside services with SKU/barcode lookup, append-only Stock-In / Adjustment / Damage audit entries, low-stock alerts, and owner-only cost/margin visibility.',
        industryHint: 'Best for Salons, Spas, Vet, Optical & Clinics',
        icon: 'package',
        highlights: [
            'SKU & USB barcode scanner catalog with optional product photos',
            'Append-only Stock-In, Adjustment & Damage audit ledger',
            'Real-time low-stock alerts & owner-only cost/margin visibility',
        ],
    },
    {
        key: 'counter_checkout',
        name: 'Counter Checkout & Order Slips',
        tier: 'addon',
        tierBadge: 'Pro Add-On',
        requires: 'Requires Retail Inventory',
        tagline:
            'Unified service + product cart with split payments and thermal order slips.',
        description:
            'Ring up already-discounted service visits and retail items in one cart (zero double-discounting), accept split tenders, auto-restock on void, and print BIR EOPT-compliant 58mm/80mm or A5 Order / Acknowledgment Slips.',
        industryHint: 'Best for Multi-Item Front Desks',
        icon: 'shopping-bag',
        highlights: [
            'Unified service + retail cart (zero double-discounting)',
            'Split payments: Cash, GCash, Card, Bank Transfer & HMO',
            'Atomic void restocking & supplementary A5 / thermal order slips',
        ],
    },
    {
        key: 'desktop_terminal',
        name: 'Offline Desktop Terminal',
        tier: 'addon',
        tierBadge: 'Pro Add-On',
        tagline:
            'Windows & macOS counter app (v0.6.0) with offline SQLite sync.',
        description:
            'Keep appointments, payments, inventory stock movements, and full counter checkout running even when Wi-Fi drops—with silent 1-click ESC/POS thermal printing, automatic cash drawer kick, and retail-reconciled Daily Closeout (X-Read).',
        industryHint: 'Best for High-Volume Front Desks',
        icon: 'monitor',
        highlights: [
            'Offline-first SQLite counter app (Windows & macOS, v0.6.0)',
            'Silent 1-click 58mm/80mm ESC/POS printing & cash drawer kick',
            'Retail-reconciled Daily Closeout (X-Read) & auto-sync',
        ],
    },
];
