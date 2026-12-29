export interface VerticalWorkflowHighlight {
    title: string;
    detail: string;
}

export interface VerticalPainPoint {
    problem: string;
    resolution: string;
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
    seoTitle: string;
    seoDescription: string;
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
    painPoints: [VerticalPainPoint, VerticalPainPoint, VerticalPainPoint];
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
        id: 'salons-spas',
        slug: 'salons-spas',
        name: 'Salons & Spas',
        shortName: 'Salons & Spas',
        seoTitle: 'Salon & Spa Front-Desk Software PH | Folix Desk',
        seoDescription:
            'Manage salon bookings, walk-in queues, stylist assignments, QR client waivers, and GCash/cash collections in one workspace built for Philippine salons & spas.',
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
                title: 'Hair care retail, catalog & split-tender totals',
                detail: 'Quote consistent PHP rates, ring up shampoos, treatments, or styling products beside services via Counter Checkout, and review confirmed Cash, GCash, and Card splits at closeout.',
            },
        ],
        paymentFocus: 'Cash, GCash, Maya/Bank transfer, and Card',
        painPoints: [
            {
                problem:
                    'Walk-in rush hours collide with booked slots in a single messy paper logbook.',
                resolution:
                    'Run scheduled appointments and walk-in guests side by side with clear stylist or therapist assignments.',
            },
            {
                problem:
                    'Sensitivity checks and wellness waivers slow down reception on first-time visits.',
                resolution:
                    'Let guests scan your counter QR standee on their phone while waiting—no re-encoding handwriting later.',
            },
            {
                problem:
                    'End-of-day drawer closing wastes time reconciling Cash, GCash, and card slips.',
                resolution:
                    'Review confirmed totals broken down by payment method with an immutable void-and-replace correction trail.',
            },
        ],
        preview: {
            urlPath: 'app.folixdesk.com/workspace/appointments',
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
        id: 'aesthetic-derma',
        slug: 'aesthetic-derma',
        name: 'Aesthetic & Derma Clinics',
        shortName: 'Aesthetic / Derma',
        seoTitle: 'Aesthetic & Derma Clinic Software PH | Folix Desk',
        seoDescription:
            'Run Philippine aesthetic and derma clinics with versioned QR waivers, private before/after visit photos, pinned skin alerts, and PH SC/PWD billing.',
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
                title: 'Follow-ups, split payments & skincare retail',
                detail: 'Track due dates for recurring skin programs and ring up serums, cleansers, or sunscreens beside session balances using split Cash, GCash, Card, or bank transfer.',
            },
        ],
        paymentFocus: 'GCash, Card, Bank transfer, and multi-payment sessions',
        painPoints: [
            {
                problem:
                    'Before/after progress photos sit in staff phone galleries or public chat threads.',
                resolution:
                    'Capture up to 5 private authenticated photos or PDFs per visit stored strictly off public URLs.',
            },
            {
                problem:
                    'Multi-session skin and laser packages lose track of signed consent per visit date.',
                resolution:
                    'Collect fresh QR procedure waivers that snapshot the exact wording shown, paired with revision-audited session notes.',
            },
            {
                problem:
                    'Deposits and session balances get miscounted across GCash, card, and cash logs.',
                resolution:
                    'Link partial payments cleanly to each service record with overpayment guardrails and void-and-replace history.',
            },
        ],
        preview: {
            urlPath: 'app.folixdesk.com/workspace/clients/session-log',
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
        id: 'dental',
        slug: 'dental',
        name: 'Dental Clinics',
        shortName: 'Dental Clinics',
        seoTitle: 'Dental Clinic Management Software PH | Folix Desk',
        seoDescription:
            'Dental software for Philippine clinics with FDI tooth charting, RA 10173 patient consent, HMO receivables tracking, recall follow-ups, and thermal receipts.',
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
                title: 'Philippine HMO claims, recall & oral care retail',
                detail: 'Record Maxicare, Intellicare, MediCard, or PhilCare member IDs separately from daily cash, schedule recalls, and add take-home oral care kits or whitening sets right at checkout.',
            },
        ],
        paymentFocus: 'Cash, GCash, Card, Bank transfer, and HMO receivables',
        painPoints: [
            {
                problem:
                    'Paper dental charts bury allergy warnings and tooth surface history in thick folders.',
                resolution:
                    'Pin penicillin or anesthetic alerts across 4 clinic views and log FDI tooth & surface notes inside every treatment record.',
            },
            {
                problem:
                    'Unpaid Maxicare or Intellicare LOAs get mixed into today’s cash and GCash drawer totals.',
                resolution:
                    'Track third-party HMO claims separately under Receivables while confirmed Cash, GCash, and Card entries calculate your received total.',
            },
            {
                problem:
                    'Revising one patient intake question forces reception to print new QR posters.',
                resolution:
                    'Draft updates publish to the exact same QR Studio link while preserving each signed RA 10173 submission verbatim.',
            },
        ],
        preview: {
            urlPath: 'app.folixdesk.com/workspace/service-records',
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
        id: 'veterinary',
        slug: 'veterinary',
        name: 'Veterinary & Pet Care',
        shortName: 'Vet Clinics',
        seoTitle: 'Veterinary Clinic Software Philippines | Folix Desk',
        seoDescription:
            'Organize Philippine vet clinics and pet grooming desks with digital owner waivers, vaccine follow-up reminders, handling alerts, and retail stock tracking.',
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
                title: 'Walk-in queue, boosters & pet retail checkout',
                detail: 'Move scheduled consults and walk-in grooming visits through one board while tracking booster dates and ringing up pet meds, shampoos, or treats in the same counter slip.',
            },
        ],
        paymentFocus: 'Cash, GCash, and itemized multi-service visit totals',
        painPoints: [
            {
                problem:
                    'Critical pet handling warnings are forgotten between busy grooming and vet shifts.',
                resolution:
                    'Pin temperament and handling notes across profiles, check-ins, appointments, and care records.',
            },
            {
                problem:
                    'Household members sharing one mobile number trigger duplicate-contact errors.',
                resolution:
                    'Folix allows shared household contact numbers while supporting authorized representative drop-off consent.',
            },
            {
                problem:
                    'Vaccine boosters and deworming recalls fall through paper logbooks.',
                resolution:
                    'Track follow-up due dates inside one queue with Email, 1-by-1 SMS deep links, and 1-click Copy for Messenger/Viber.',
            },
        ],
        preview: {
            urlPath: 'app.folixdesk.com/workspace/check-ins',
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
        seoTitle: 'Optical Clinic & Eyewear Software PH | Folix Desk',
        seoDescription:
            'Front-desk software for Philippine optical shops: exam records, frame & lens retail inventory, split cash/GCash counter checkout, and SC/PWD receipts.',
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
                title: 'HMO receivables, lens care retail & order slips',
                detail: 'Separate unpaid corporate/HMO benefits from daily cash, sell lens solutions and eyewear accessories at checkout, and print crisp A5 or 58mm/80mm Order / Acknowledgment Slips.',
            },
        ],
        paymentFocus: 'Deposits, balance pickups, GCash, Card, and HMO billing',
        painPoints: [
            {
                problem:
                    'Frame/lens downpayments and pickup balances get lost across separate receipt stubs.',
                resolution:
                    'Attach multiple partial payments to a single consultation record with automatic remaining-balance tracking.',
            },
            {
                problem:
                    'Corporate optical benefits and HMO vouchers inflate daily retail cash reports.',
                resolution:
                    'Separate third-party receivables from confirmed Cash, GCash, and Card collections automatically.',
            },
            {
                problem:
                    'Senior Citizen and PWD optical discounts create manual VAT rounding errors at checkout.',
                resolution:
                    'Built-in 2-decimal VAT-exemption and 20% discount reconciliation prints cleanly on A5 or Thermal 80mm/58mm paper.',
            },
        ],
        preview: {
            urlPath: 'app.folixdesk.com/workspace/payments',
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
        id: 'general-practices',
        slug: 'general-practices',
        name: 'Service Studios & General Practices',
        shortName: 'Service Studios',
        seoTitle: 'Clinic & Service Desk Software PH | Folix Desk',
        seoDescription:
            'Adaptable front-desk software for Philippine clinics and appointment studios: QR intake, walk-in queues, audited PHP collections, and offline desktop sync.',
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
                title: 'Backdated records, add-on supplies & retail checkout',
                detail: 'Encode notes after hours with full revision history, and optionally track barcode-scanned supplies or take-home products alongside service sessions.',
            },
        ],
        paymentFocus: 'Configurable PHP payment methods and third-party payers',
        painPoints: [
            {
                problem:
                    'Dental-only clinic apps force awkward medical labels onto non-dental service desks.',
                resolution:
                    'Rename core labels—clients, visits, providers, and intake forms—so your whole team uses familiar wording.',
            },
            {
                problem:
                    'Notes encoded after clinic hours overwrite timestamps or hide prior corrections.',
                resolution:
                    'Backdate service records cleanly while keeping entry dates, revision history, and organization activity logs intact.',
            },
            {
                problem:
                    'Unscoped staff logins risk exposing owner settings or sensitive client uploads.',
                resolution:
                    'Assign Owner vs. Staff roles per organization with private, authenticated routes for every signature and attachment.',
            },
        ],
        preview: {
            urlPath: 'app.folixdesk.com/workspace/receivables',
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
