export const pricingPlan = {
    name: 'All-Inclusive Plan',
    monthlyPricePhp: 999,
    trialDays: 30,
    features: [
        'Scheduled appointments & walk-in queue with live overlap warnings',
        'Shareable Online Booking link (/book/{slug}) with 7-column month calendar, Request-to-Book & Instant Confirm',
        'QR Studio printable A6, A5 & A4 cards for Intake, Book Online, Wi-Fi & QRPh/GCash',
        'Digital /intake forms, e-signatures & RA 10173 consent versioning',
        'SC/PWD and VAT-aware billing with 80mm, 58mm & A5 acknowledgment receipts',
        'Full workspace with Owner & Staff roles, Quick-View Client Drawers & 9 guided workflows',
        'Tamper-safe payment ledger, CSV import, Activity Log & optional Dental FDI / HMO modules (Included)',
    ],
} as const;
