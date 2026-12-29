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
        seoTitle: 'Salon & Spa Booking Software PH | Folix Desk',
        seoDescription:
            'Manage salon online booking for Facebook & IG, walk-in queues, multi-chair slots, QR waivers, and GCash/cash collections for Philippine salons & spas.',
        presetBadge: 'Built-in Salon & Spa Presets',
        terminologyPreview: {
            organization: 'Studio',
            client: 'Guest',
            record: 'Session',
        },
        summary:
            'Run walk-in guests and booked appointments side by side, plus a shareable Facebook & IG booking link with multi-chair capacity, wellness waivers, and fast PHP checkout.',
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
                detail: 'Manage reserved time slots beside busy walk-in traffic with stylist or therapist assignments, prefilled durations, and live overlap warnings when adding manual slots.',
            },
            {
                title: 'Facebook & IG online booking with multi-chair capacity',
                detail: 'Share your online booking link on your Facebook Page "Book Now" button and IG bio. Toggle concurrent booking capacity for multiple chairs, set lunch breaks and lead times, and reply in 1 click on Messenger or Viber.',
            },
            {
                title: 'Counter QR waivers, hair care retail & split totals',
                detail: 'Let new guests scan sensitivity waivers at reception, ring up shampoos or treatments beside services via Counter Checkout, and close out Cash, GCash, and Card splits cleanly.',
            },
        ],
        paymentFocus: 'Cash, GCash, Maya/Bank transfer, and Card',
        painPoints: [
            {
                problem:
                    'Weekend rush hours and endless "available pa po?" Messenger inquiries collide in one paper logbook.',
                resolution:
                    'Share one online booking link with multi-chair slot capacity, lunch-break rules, and 1-click Messenger/Viber replies right beside your walk-in queue.',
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
                'Online booking live (/book/tala-studio) · multi-chair capacity enabled',
            items: [
                {
                    primary: 'Balayage & treatment · 120 mins',
                    secondary: 'Stylist: Bea · booked via FB · waiver verified',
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
            'Run Philippine aesthetic and derma clinics with online booking requests, versioned QR waivers, private before/after photos, and PH SC/PWD billing.',
        presetBadge: 'Custom Intake & Session Logs',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Patient',
            record: 'Session',
        },
        summary:
            'Screen facial and laser inquiries through Request-to-Book online links, hand off straight to signed RA 10173 waivers and private before/after photos, and manage multi-visit logs cleanly.',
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
                title: 'Scheduled consults, follow-ups & overlap warnings',
                detail: 'Keep treatment rooms running on schedule with catalog durations, clinician notes, and live amber overlap warnings when booking urgent walk-in sessions.',
            },
            {
                title: 'Request-to-Book link with pre-visit intake handoff',
                detail: 'Share your booking link on Instagram and Facebook in Request-to-Book mode so staff review facial or laser slots first—then hand confirmed patients straight to your digital RA 10173 waiver.',
            },
            {
                title: 'Private visit photos, audit trail & skincare retail',
                detail: 'Attach progress photos on private tenant storage, track multi-session revisions, and ring up serums or sunscreens beside session balances using split Cash, GCash, or Card.',
            },
        ],
        paymentFocus: 'GCash, Card, Bank transfer, and multi-payment sessions',
        painPoints: [
            {
                problem:
                    'IG and Messenger treatment inquiries pile up without confirming whether the room or consent form is ready.',
                resolution:
                    'Collect structured booking requests via your online booking link (Request-to-Book mode), confirm in 1 click, and link clients straight to your digital pre-visit waiver.',
            },
            {
                problem:
                    'Before/after progress photos sit in staff phone galleries or public chat threads.',
                resolution:
                    'Capture up to 5 private authenticated photos or PDFs per visit stored strictly off public URLs.',
            },
            {
                problem:
                    'Deposits and session balances get miscounted across GCash, card, and cash logs.',
                resolution:
                    'Link partial payments cleanly to each service record with overpayment guardrails and void-and-replace history.',
            },
        ],
        preview: {
            urlPath: 'app.folixdesk.com/workspace/online-booking',
            workspaceTitle: 'Claro Derma & Aesthetics',
            badge: 'Request-to-Book',
            highlightBanner:
                '2 private visit photos attached · pre-visit RA 10173 intake linked',
            items: [
                {
                    primary: 'Session 3 of 6 · Laser resurfacing',
                    secondary: 'Procedure waiver signed · settings noted',
                    status: 'Consent Signed',
                    tone: 'emerald',
                },
                {
                    primary: 'Online request · HydraFacial consult',
                    secondary: 'From IG bio (?src=ig) · FLX-2612-R4T9',
                    status: 'Pending Review',
                    tone: 'amber',
                },
                {
                    primary: 'Before / after photo set',
                    secondary:
                        'Stored on private tenant disk · auth-gated route',
                    status: 'Private',
                    tone: 'sky',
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
            'Dental software for Philippine clinics: online booking without double-booking, FDI tooth charting, RA 10173 consent, HMO receivables & thermal slips.',
        presetBadge: 'Built-in Dental Preset',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Patient',
            record: 'Treatment',
        },
        summary:
            'Pair strict no-double-booking online scheduling for consults and cleanings with optional FDI tooth charting, medical and allergy screening, and Philippine HMO receivable tracking.',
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
                title: 'Chair appointments, walk-ins & FDI tooth charting',
                detail: 'Track chair schedules beside walk-ins with live overlap warnings and log permanent (11–48) and primary (51–85) teeth plus M, O, D, B, L, I surfaces inside every treatment record.',
            },
            {
                title: 'No-double-booking online link for consults & cleanings',
                detail: 'Put your booking link on your Facebook Page "Book Now" button and print a "Book Online" QR desk standee. Non-overlapping slots and buffer times stay enforced by default, with .ics / Google Calendar reminders and pre-visit allergy intake.',
            },
            {
                title: 'Philippine HMO claims, recall & oral care retail',
                detail: 'Record Maxicare, Intellicare, MediCard, or PhilCare member IDs separately from daily cash, schedule recalls, and add take-home oral care kits right at checkout.',
            },
        ],
        paymentFocus: 'Cash, GCash, Card, Bank transfer, and HMO receivables',
        painPoints: [
            {
                problem:
                    'Double-booked cleaning and consultation slots squeeze chair prep and sterilizing buffers.',
                resolution:
                    'Keep online booking strictly non-overlapping by default with symmetric buffer times, plus live amber warnings on manual entries.',
            },
            {
                problem:
                    'Unpaid Maxicare or Intellicare LOAs get mixed into today’s cash and GCash drawer totals.',
                resolution:
                    'Track third-party HMO claims separately under Receivables while confirmed Cash, GCash, and Card entries calculate your received total.',
            },
            {
                problem:
                    'Paper dental charts bury allergy warnings and tooth surface history in thick folders.',
                resolution:
                    'Pin penicillin or anesthetic alerts across 4 clinic views and log FDI tooth & surface notes inside every treatment record.',
            },
        ],
        preview: {
            urlPath: 'app.folixdesk.com/workspace/service-records',
            workspaceTitle: 'San Lorenzo Dental Clinic',
            badge: 'FDI + No Double-Book',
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
                    primary: 'Online booking · Oral prophylaxis',
                    secondary: 'FLX-2612-D7P2 · 15m buffer · .ics sent',
                    status: 'Confirmed',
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
            'Organize Philippine vet clinics with phone-friendly online booking, digital owner waivers, vaccine follow-up reminders, handling alerts & pet retail.',
        presetBadge: 'Built-in Pet Care Preset',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Pet Owner',
            record: 'Care Record',
        },
        summary:
            'Let pet owners request checkups or grooming slots from Messenger and Viber with no app download, keep pinned handling notes visible at check-in, and track vaccine boosters cleanly.',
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
                title: 'Vet consults, grooming queues & handling alerts',
                detail: 'Move scheduled consults and walk-in grooming visits through one board while keeping temperament warnings, sedation notes, and handling instructions pinned across 4 views.',
            },
            {
                title: 'Phone-friendly online booking for checkups & grooming',
                detail: 'Pet owners pick wellness checkups or grooming durations on a 7-column month calendar straight from Messenger or Viber—no app download, email optional, and shared household phones supported—with Request-to-Book approval.',
            },
            {
                title: 'Guardian waivers, vaccine boosters & pet retail',
                detail: 'Capture authorized drop-off consent, track booster due dates with 1-by-1 SMS and Messenger/Viber reminders, and ring up pet meds or treats on the same slip.',
            },
        ],
        paymentFocus: 'Cash, GCash, and itemized multi-service visit totals',
        painPoints: [
            {
                problem:
                    'Pet owners message on Messenger and Viber asking for open grooming or checkup slots all day.',
                resolution:
                    'Send your online booking link so owners pick a duration and preferred slot on their phone—email optional, shared household numbers allowed.',
            },
            {
                problem:
                    'Critical pet handling warnings are forgotten between busy grooming and vet shifts.',
                resolution:
                    'Pin temperament and handling notes across profiles, check-ins, appointments, and care records.',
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
                    secondary: 'Booked online via Viber · FLX-2612-V3B8',
                    status: 'Confirmed',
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
        name: 'Optical Shops & Eyewear',
        shortName: 'Optical',
        seoTitle: 'Optical Shop & Eyewear Software PH | Folix Desk',
        seoDescription:
            'Front-desk software for Philippine optical shops: online eye-exam booking, refraction records, frame & lens inventory, split checkout & SC/PWD slips.',
        presetBadge: 'Configurable Optical Workspace',
        terminologyPreview: {
            organization: 'Optical Shop',
            client: 'Patient',
            record: 'Consultation',
        },
        summary:
            'Let patients book eye exams and lens consults online inside your store hours, log structured refraction findings, and separate frame/lens deposits from pickup balances and HMO billing.',
        setupPreset: {
            name: 'Optical Shop Setup',
            catalogSample: [
                'Eye exam & refraction · ₱500',
                'Single-vision lens · ₱2,200',
                'Frame + lens package · ₱3,800',
            ],
            defaultPayments: 'Cash, GCash, Card, Corporate / HMO',
        },
        dailyWorkflows: [
            {
                title: 'Eye exams, refraction records & overlap checks',
                detail: 'Document visual acuity, prescription measurements, and frame or lens notes in searchable consultation records while live overlap warnings protect exam room schedules.',
            },
            {
                title: 'Shareable online booking for eye exams & consults',
                detail: 'Publish your booking link on Facebook and SMS replies so patients reserve exam windows strictly inside store hours and lunch breaks—with FLX- reference codes and Google Calendar / .ics handoff.',
            },
            {
                title: 'Deposits, HMO receivables & lens care retail',
                detail: 'Attach 50% downpayments and pickup balances to the same record, separate corporate/HMO benefits, sell lens solutions at checkout, and print crisp A5 or 58mm/80mm Order Slips.',
            },
        ],
        paymentFocus: 'Deposits, balance pickups, GCash, Card, and HMO billing',
        painPoints: [
            {
                problem:
                    'Walk-in frame shoppers and scheduled refraction exams compete for the same exam room.',
                resolution:
                    'Let patients reserve eye-exam slots via online booking respecting lunch breaks and buffers, with instant FLX- confirmations.',
            },
            {
                problem:
                    'Frame/lens downpayments and pickup balances get lost across separate receipt stubs.',
                resolution:
                    'Attach multiple partial payments to a single consultation record with automatic remaining-balance tracking.',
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
            badge: 'Exam Booking + Deposits',
            highlightBanner:
                'Remaining balance auto-calculated across linked deposit & pickup entries',
            items: [
                {
                    primary: 'Eye exam · booked via SMS (?src=sms)',
                    secondary: 'FLX-2612-OP51 · Google Calendar & .ics ready',
                    status: 'Confirmed',
                    tone: 'emerald',
                },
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
            'Adaptable front-desk software for Philippine clinics & studios: appointments, online booking, QR intake, audited PHP collections & offline desktop.',
        presetBadge: 'Industry-Agnostic Core',
        terminologyPreview: {
            organization: 'Organization',
            client: 'Client',
            record: 'Service Record',
        },
        summary:
            'Adapt terminology labels, appointment schedules, online booking rules, intake questionnaires, and team permissions to fit therapy centers, diagnostic desks, and specialty consults.',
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
                title: 'Adaptable schedules, walk-ins & custom terminology',
                detail: 'Rename core labels—clients, visits, providers, and intake forms—and manage booked and walk-in queues with live amber overlap warnings across every screen.',
            },
            {
                title: 'Controlled online booking with hours & capacity rules',
                detail: 'Share your booking link with channel tracking (?src=fb|ig|sms|qr), bounded max advance days, blocked holidays, symmetric buffer times, and strict no-double-booking by default (or optional concurrent slots).',
            },
            {
                title: 'Audited records, HMO receivables & optional retail',
                detail: 'Track third-party payers separately from confirmed PHP collections, backdate notes with full edit history, and optionally track barcode-scanned supplies at checkout.',
            },
        ],
        paymentFocus: 'Configurable PHP payment methods and third-party payers',
        painPoints: [
            {
                problem:
                    'Dental-only clinic apps force awkward medical labels and inflexible booking rules onto non-dental desks.',
                resolution:
                    'Rename core labels and configure your own hours, breaks, holidays, buffer times, and overlap rules for online booking.',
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
                    primary: 'Online booking · /book/kalinaw-desk',
                    secondary:
                        'Channel tags ?src=fb|ig|sms|qr · holidays blocked',
                    status: 'Live',
                    tone: 'emerald',
                },
                {
                    primary: 'Third-party receivables queue',
                    secondary:
                        'Pending HMO & corporate claims separated by payer',
                    status: 'Tracked',
                    tone: 'amber',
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
