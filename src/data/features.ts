export type FeatureIconName =
    | 'qr-code'
    | 'calendar-clock'
    | 'clipboard-check'
    | 'stethoscope'
    | 'wallet'
    | 'printer'
    | 'shield-check';

export interface CoreFeature {
    id: string;
    title: string;
    kicker: string;
    description: string;
    icon: FeatureIconName;
    highlights: string[];
}

export const coreFeatures: CoreFeature[] = [
    {
        id: 'queue-appointments',
        kicker: 'Appointments & Walk-Ins',
        title: 'One live desk board for booked slots, walk-ins & overlap warnings',
        description:
            'Philippine service desks rarely run on appointments alone. Manage scheduled bookings right beside walk-in traffic from check-in to checkout—with live amber overlap warnings when adding manual slots.',
        icon: 'calendar-clock',
        highlights: [
            'Clear status progression: Scheduled, Checked In, In Progress, Completed, No-Show',
            'Live overlap warning card checks active appointments and pending online requests',
            'Prefill durations and base rates directly from your service catalog',
        ],
    },
    {
        id: 'online-booking',
        kicker: 'Online Booking (/book/{slug})',
        title: 'Shareable mobile booking link for Facebook, IG, Messenger & SMS',
        description:
            'Let clients pick a service and open slot on a bounded 7-column month calendar without downloading an app. Choose Request-to-Book or Instant Confirm with strict no-double-booking by default.',
        icon: 'qr-code',
        highlights: [
            '3-step mobile flow (Service -> Date & Time -> Details) with phone-only option',
            'FLX- reference code, Google Calendar + .ics download & optional QR Intake handoff',
            '1-click SMS/Messenger/Viber replies, channel tags (?src=fb|ig|sms|qr) & "Book Online" QR card',
        ],
    },
    {
        id: 'qr-intake',
        kicker: 'QR Studio & Digital Consent',
        title: 'Counter QR intake that never breaks your printed standee',
        description:
            'Clients scan once on their phone to fill out history and sign Data Privacy Act (RA 10173) consent. Edit draft questions anytime—publishing updates keeps the exact same QR code.',
        icon: 'qr-code',
        highlights: [
            'Preserves the exact questions and consent wording shown on every submission',
            'Supports adult clients or authorized representative signers (parents/guardians)',
            'Audited staff linking to client profiles without altering original answers',
        ],
    },
    {
        id: 'service-records',
        kicker: 'Audited Service History',
        title: 'Structured treatment records with non-destructive revisions',
        description:
            'Log multiple procedures in a single visit or backdate entries encoded after clinic hours. When a clinician updates a note, Folix retains the previous version and who changed it.',
        icon: 'clipboard-check',
        highlights: [
            'Optional Dental FDI tooth (11–48, 51–85) and surface (M, O, D, B, L, I) charting',
            'Private client attachments stored off public URLs',
            'Built-in follow-up date and recall note tracking per service',
        ],
    },
    {
        id: 'payments-receivables',
        kicker: 'PHP Collections & Retail Counter',
        title: 'Separate confirmed cash & GCash from pending HMO claims and track retail sales',
        description:
            'Stop mixing unverified transfers or unpaid HMO LOAs into today’s cash drawer. With optional Pro Add-Ons, ring up retail products beside visits in one cart with zero double-discounting and retail-reconciled reporting.',
        icon: 'wallet',
        highlights: [
            'Track Cash, GCash, Bank transfer, Card, and third-party HMO payers',
            'Optional Retail Inventory (SKU/barcode) & Counter Checkout Order Slips',
            'Service vs. Retail revenue split, owner-only COGS & gross margin reports',
        ],
    },
    {
        id: 'print-reports',
        kicker: 'Print-Ready Documents',
        title: 'Crisp white-paper receipts, visit summaries, and reports',
        description:
            'Work comfortably in a low-glare dark workspace all day, then print clean white-sheet payment acknowledgments, signed intake records, and daily financial summaries in one click.',
        icon: 'printer',
        highlights: [
            'Dedicated print layouts for payment receipts, visit summaries, and client ledgers',
            'Financial and table reports filtered by confirmed payment dates',
            'Optional VAT-registered organization setting',
        ],
    },
    {
        id: 'tenant-security',
        kicker: 'Multi-Tenant Controls',
        title: 'Role-based staff access and organization-scoped audit trails',
        description:
            'Give front-desk staff the exact tools they need without exposing owner settings. Every key action—linking intake forms, editing records, or voiding payments—is logged.',
        icon: 'shield-check',
        highlights: [
            'Strict per-organization tenant isolation across records and files',
            'Private signature and attachment storage gated by staff permissions',
            'Two-factor authentication and passkey sign-in support',
        ],
    },
];
