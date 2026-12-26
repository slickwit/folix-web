export interface VerticalWorkflowHighlight {
    title: string;
    detail: string;
}

export interface VerticalPreviewItem {
    primary: string;
    secondary: string;
    status: string;
    tone: 'emerald' | 'sky' | 'amber' | 'slate';
}

export interface VerticalProfile {
    id: string;
    slug: string;
    name: string;
    shortName: string;
    presetBadge: string;
    terminologyPreview: {
        organization: string;
        client: string;
        record: string;
    };
    summary: string;
    setupPreset: {
        name: string;
        catalogSample: string[];
        defaultPayments: string;
    };
    dailyWorkflows: [
        VerticalWorkflowHighlight,
        VerticalWorkflowHighlight,
        VerticalWorkflowHighlight,
    ];
    paymentFocus: string;
    preview: {
        urlPath: string;
        workspaceTitle: string;
        badge: string;
        screenshotSrc?: string;
        highlightBanner: string;
        items: VerticalPreviewItem[];
    };
}

export const verticals: VerticalProfile[] = [
    {
        id: 'dental',
        slug: 'dental',
        name: 'Dental Clinics',
        shortName: 'Dental Clinics',
        presetBadge: 'Built-in Dental Preset',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Patient',
            record: 'Treatment',
        },
        summary:
            'Purpose-built dental module with FDI two-digit tooth and surface charting, medical and allergy screening, and Philippine HMO receivable tracking.',
        setupPreset: {
            name: 'Dental Clinic Preset',
            catalogSample: [
                'Oral prophylaxis · ₱1,200',
                'Composite restoration · ₱1,800',
                'Tooth extraction · ₱1,500',
            ],
            defaultPayments: 'Cash, GCash, Card, Bank transfer, HMO',
        },
        dailyWorkflows: [
            {
                title: 'FDI Tooth Charting & Tooth Surfaces',
                detail: 'Log permanent (11–48) and primary (51–85) teeth alongside M, O, D, B, L, I surfaces directly inside every treatment record.',
            },
            {
                title: 'Medical & allergy history via QR intake',
                detail: 'Capture antibiotic and local anesthetic allergy flags plus signed RA 10173 consent before the patient enters the chair.',
            },
            {
                title: 'Philippine HMO claims & recall follow-ups',
                detail: 'Record Maxicare, Intellicare, MediCard, or PhilCare member IDs separately from daily cash, with recall dates for cleaning or ortho visits.',
            },
        ],
        paymentFocus: 'Cash, GCash, Card, Bank transfer, and HMO receivables',
        preview: {
            urlPath: 'app.folix.com/workspace/service-records',
            workspaceTitle: 'San Lorenzo Dental Clinic',
            badge: 'FDI Charting Active',
            highlightBanner:
                'Allergy flag pinned: Penicillin · Maxicare LOA pending verification',
            items: [
                {
                    primary: 'FDI #36 · Restoration (M, O, D)',
                    secondary: 'Maria Santos · Dr. Bautista · Composite resin',
                    status: 'Completed',
                    tone: 'emerald',
                },
                {
                    primary: 'FDI #16, #26 · Oral prophylaxis',
                    secondary: 'Paolo Reyes · RA 10173 intake linked',
                    status: 'In Progress',
                    tone: 'sky',
                },
                {
                    primary: 'HMO Receivable · Maxicare',
                    secondary: '₱4,500.00 pending · excluded from cash drawer',
                    status: 'Pending LOA',
                    tone: 'amber',
                },
            ],
        },
    },
    {
        id: 'aesthetic-derma',
        slug: 'aesthetic-derma',
        name: 'Aesthetic & Derma Clinics',
        shortName: 'Aesthetic / Derma',
        presetBadge: 'Custom Intake & Session Logs',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Patient',
            record: 'Session',
        },
        summary:
            'Capture signed procedure waivers and private before/after visit photos before every session, track multi-visit logs, and manage follow-up dates cleanly.',
        setupPreset: {
            name: 'Aesthetic & Derma Starter',
            catalogSample: [
                'Derma consultation · ₱800',
                'Facial session · ₱1,500',
                'Laser follow-up · ₱3,500',
            ],
            defaultPayments: 'GCash, Card, Bank transfer, Cash',
        },
        dailyWorkflows: [
            {
                title: 'Private before/after visit photos & consent',
                detail: 'Attach progress photos and RA 10173 procedure waivers on private, organization-scoped storage—never exposed on public links.',
            },
            {
                title: 'Multi-session logs with revision audit trail',
                detail: 'Document skin settings, product notes, and clinician remarks across visits while keeping previous revisions and editor timestamps.',
            },
            {
                title: 'Follow-up schedules & split payments',
                detail: 'Track due dates for recurring skin programs and accept deposits or balance payments via GCash, Card, or bank transfer.',
            },
        ],
        paymentFocus: 'GCash, Card, Bank transfer, and multi-payment sessions',
        preview: {
            urlPath: 'app.folix.com/workspace/clients/session-log',
            workspaceTitle: 'Claro Derma & Aesthetics',
            badge: 'Private Media Disk',
            highlightBanner:
                '2 private visit photos attached · visible only to authorized clinic staff',
            items: [
                {
                    primary: 'Session 3 of 6 · Laser resurfacing',
                    secondary: 'Procedure waiver signed · settings noted',
                    status: 'Consent Signed',
                    tone: 'emerald',
                },
                {
                    primary: 'Before / after photo set',
                    secondary:
                        'Stored on private tenant disk · auth-gated route',
                    status: 'Private',
                    tone: 'sky',
                },
                {
                    primary: 'Follow-up due in 28 days',
                    secondary:
                        'Deposit paid via GCash · balance due next visit',
                    status: 'Scheduled',
                    tone: 'slate',
                },
            ],
        },
    },
    {
        id: 'veterinary',
        slug: 'veterinary',
        name: 'Veterinary & Pet Care',
        shortName: 'Vet Clinics',
        presetBadge: 'Built-in Pet Care Preset',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Pet Owner',
            record: 'Care Record',
        },
        summary:
            'Keep pinned pet handling notes visible at check-in, support shared household phone numbers, and manage vaccination or grooming follow-up queues.',
        setupPreset: {
            name: 'Pet Care & Vet Preset',
            catalogSample: [
                'Wellness check-up · ₱650',
                'Vaccine booster · ₱950',
                'Full grooming · ₱1,100',
            ],
            defaultPayments: 'Cash, GCash, Bank transfer, Card',
        },
        dailyWorkflows: [
            {
                title: 'Pinned pet handling notes & care history',
                detail: 'Keep temperament warnings, sedation notes, and special handling instructions pinned right where reception and vets check in each pet.',
            },
            {
                title: 'Shared family phones & guardian waivers',
                detail: 'Allow multiple family members to share a household number without errors and capture authorized signer consent for drop-offs.',
            },
            {
                title: 'Walk-in queue & booster reminders',
                detail: 'Move scheduled consults and walk-in grooming visits through one board while tracking due dates for vaccines and deworming.',
            },
        ],
        paymentFocus: 'Cash, GCash, and itemized multi-service visit totals',
        preview: {
            urlPath: 'app.folix.com/workspace/check-ins',
            workspaceTitle: 'Bantay Paws Vet & Grooming',
            badge: 'Pet Care Preset',
            highlightBanner:
                'Pinned handling note: Nervous around loud dryers · use quiet towel dry',
            items: [
                {
                    primary: 'Mochi (Shih Tzu) · Full grooming',
                    secondary: 'Owner: Reyes household · shared mobile allowed',
                    status: 'Checked In',
                    tone: 'sky',
                },
                {
                    primary: 'Bruno (Aspin) · Anti-rabies booster',
                    secondary: 'Drop-off waiver signed by authorized guardian',
                    status: 'Completed',
                    tone: 'emerald',
                },
                {
                    primary: 'Deworming recall due next week',
                    secondary: 'Auto-listed on clinic follow-ups board',
                    status: 'Follow-up Due',
                    tone: 'amber',
                },
            ],
        },
    },
    {
        id: 'optical',
        slug: 'optical',
        name: 'Optical Clinics',
        shortName: 'Optical',
        presetBadge: 'Configurable Clinic Workspace',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Patient',
            record: 'Consultation',
        },
        summary:
            'Record eye exam and refraction findings in structured service records while separating frame/lens deposits from pickup balances and HMO billing.',
        setupPreset: {
            name: 'Optical Clinic Setup',
            catalogSample: [
                'Eye exam & refraction · ₱500',
                'Single-vision lens · ₱2,200',
                'Frame + lens package · ₱3,800',
            ],
            defaultPayments: 'Cash, GCash, Card, Corporate / HMO',
        },
        dailyWorkflows: [
            {
                title: 'Structured eye exam & refraction notes',
                detail: 'Document visual acuity, prescription measurements, and frame or lens notes in searchable consultation records with edit history.',
            },
            {
                title: 'Multi-payment deposits & pickup balances',
                detail: 'Link a 50% downpayment and final pickup payment to the same service record so front-desk staff see the exact remaining balance.',
            },
            {
                title: 'Corporate/HMO receivables & white receipts',
                detail: 'Separate unpaid corporate or HMO optical benefits from daily retail cash and print crisp acknowledgment receipts on handover.',
            },
        ],
        paymentFocus: 'Deposits, balance pickups, GCash, Card, and HMO billing',
        preview: {
            urlPath: 'app.folix.com/workspace/payments',
            workspaceTitle: 'Clearview Optical Desk',
            badge: 'Partial Payments',
            highlightBanner:
                'Remaining balance auto-calculated across linked deposit & pickup entries',
            items: [
                {
                    primary: 'Refraction + progressive lens order',
                    secondary: 'Total ₱4,800.00 · Deposit ₱2,400.00 confirmed',
                    status: 'Balance ₱2,400',
                    tone: 'amber',
                },
                {
                    primary: 'Corporate benefit · HMO voucher',
                    secondary: 'Tracked separately under Receivables',
                    status: 'Pending Claim',
                    tone: 'sky',
                },
                {
                    primary: 'Pickup acknowledgment slip',
                    secondary: 'Thermal 80mm or A5 white-sheet layout ready',
                    status: 'Print Ready',
                    tone: 'emerald',
                },
            ],
        },
    },
    {
        id: 'salons-spas',
        slug: 'salons-spas',
        name: 'Salons & Spas',
        shortName: 'Salons & Spas',
        presetBadge: 'Built-in Salon & Spa Presets',
        terminologyPreview: {
            organization: 'Studio',
            client: 'Guest',
            record: 'Session',
        },
        summary:
            'Keep walk-in guests and booked appointments moving smoothly with stylist or therapist assignments, wellness waivers, and fast service catalog lookup.',
        setupPreset: {
            name: 'Salon & Spa Presets',
            catalogSample: [
                'Haircut & styling · ₱450',
                'Full body massage · ₱950',
                'Color treatment · ₱2,800',
            ],
            defaultPayments: 'Cash, GCash, Bank transfer, Card',
        },
        dailyWorkflows: [
            {
                title: 'Unified booked & walk-in guest queue',
                detail: 'Manage reserved time slots beside busy walk-in traffic with clear stylist or therapist assignments and prefilled durations.',
            },
            {
                title: 'Counter QR wellness & sensitivity waivers',
                detail: 'Let new guests scan at reception to record scalp allergies, pressure preferences, or medical contraindications before their session.',
            },
            {
                title: 'Starter PHP catalog & method totals',
                detail: 'Quote consistent PHP rates from your service catalog and review end-of-day confirmed Cash, GCash, and Card collections separately.',
            },
        ],
        paymentFocus: 'Cash, GCash, Maya/Bank transfer, and Card',
        preview: {
            urlPath: 'app.folix.com/workspace/appointments',
            workspaceTitle: 'Tala Hair & Wellness Studio',
            badge: 'Salon & Spa Preset',
            highlightBanner:
                'Counter QR active · guests check in sensitivity notes while seated',
            items: [
                {
                    primary: 'Balayage & treatment · 120 mins',
                    secondary: 'Stylist: Bea · sensitivity waiver verified',
                    status: 'In Progress',
                    tone: 'emerald',
                },
                {
                    primary: 'Walk-in · Swedish massage (60 mins)',
                    secondary: 'Therapist: Marco · assigned at front desk',
                    status: 'Checked In',
                    tone: 'sky',
                },
                {
                    primary: 'End-of-day collections split',
                    secondary: 'Cash ₱5,400 · GCash ₱9,150 · Card ₱3,200',
                    status: 'Confirmed',
                    tone: 'slate',
                },
            ],
        },
    },
    {
        id: 'general-practices',
        slug: 'general-practices',
        name: 'General Practices & Service Studios',
        shortName: 'General Practices',
        presetBadge: 'Industry-Agnostic Core',
        terminologyPreview: {
            organization: 'Organization',
            client: 'Client',
            record: 'Service Record',
        },
        summary:
            'Adapt terminology labels, intake questionnaires, service catalogs, and team permissions to fit therapy centers, diagnostic desks, and specialty consults.',
        setupPreset: {
            name: 'General Service Workspace',
            catalogSample: [
                'Initial consultation · ₱1,000',
                'Follow-up session · ₱750',
                'Document review · ₱500',
            ],
            defaultPayments: 'Cash, GCash, Bank transfer, HMO / Corporate',
        },
        dailyWorkflows: [
            {
                title: 'HMO & corporate receivables tracking',
                detail: 'Track third-party payers and pending LOAs separately from confirmed daily collections, with void-and-replace auditing on every entry.',
            },
            {
                title: 'Customizable workspace terminology',
                detail: 'Rename core labels—clients, visits, providers, and intake forms—so your front desk sees familiar wording across every screen.',
            },
            {
                title: 'Backdated records & revision audit trail',
                detail: 'Encode notes after clinic hours cleanly while preserving entry dates, previous values, and role-based staff activity logs.',
            },
        ],
        paymentFocus: 'Configurable PHP payment methods and third-party payers',
        preview: {
            urlPath: 'app.folix.com/workspace/receivables',
            workspaceTitle: 'Kalinaw Therapy & Consult Desk',
            badge: 'General Core',
            highlightBanner:
                'Tenant-isolated workspace · every link, edit, and void is logged',
            items: [
                {
                    primary: 'Third-party receivables queue',
                    secondary:
                        'Pending HMO & corporate claims separated by payer',
                    status: 'Tracked',
                    tone: 'amber',
                },
                {
                    primary: 'Custom terminology mapped',
                    secondary:
                        'Client · Consultation · Provider · Organization',
                    status: 'Configured',
                    tone: 'emerald',
                },
                {
                    primary: 'Organization activity log',
                    secondary: 'Role-scoped permissions · 2FA & passkey ready',
                    status: 'Audited',
                    tone: 'sky',
                },
            ],
        },
    },
];
