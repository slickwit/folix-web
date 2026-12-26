export interface VerticalProfile {
    id: string;
    name: string;
    presetBadge: string;
    terminologyPreview: {
        organization: string;
        client: string;
        record: string;
    };
    summary: string;
    workflows: string[];
    paymentFocus: string;
}

export const verticals: VerticalProfile[] = [
    {
        id: 'dental',
        name: 'Dental Clinics',
        presetBadge: 'Built-in Dental Preset',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Patient',
            record: 'Treatment',
        },
        summary:
            'Purpose-built dental module with FDI two-digit tooth and surface charting, medical and allergy screening, and Philippine HMO receivable tracking.',
        workflows: [
            'FDI permanent (11–48) and primary (51–85) tooth notation with M, O, D, B, L, I surfaces',
            'Medical history, antibiotic/anesthetic allergy flags, and RA 10173 signed intake',
            'HMO member ID capture and third-party claim tracking (Maxicare, Intellicare, MediCard, PhilCare, Avega, Cocolife, ValuCare)',
            'Recall and ortho adjustment follow-up scheduling',
        ],
        paymentFocus: 'Cash, GCash, Card, Bank transfer, and HMO receivables',
    },
    {
        id: 'aesthetic-derma',
        name: 'Aesthetic & Derma Clinics',
        presetBadge: 'Custom Intake & Session Logs',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Patient',
            record: 'Session',
        },
        summary:
            'Capture signed procedure waivers before every session, log multi-visit treatment notes with full revision history, and keep follow-up schedules organized.',
        workflows: [
            'QR procedure consent forms with immutable wording snapshots per submission',
            'Structured session summaries and detailed clinician notes with edit audit trail',
            'Automated follow-up due dates for multi-session skin and laser programs',
            'Clean printable visit summaries and official payment acknowledgment slips',
        ],
        paymentFocus: 'GCash, Card, Bank transfer, and multi-payment sessions',
    },
    {
        id: 'veterinary',
        name: 'Veterinary & Pet Care',
        presetBadge: 'Built-in Pet Care Preset',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Pet Owner',
            record: 'Care Record',
        },
        summary:
            'Manage pet owner profiles, shared family contact numbers, grooming or procedure consent waivers, and vaccination or check-up follow-up queues.',
        workflows: [
            'Clients can share household phone numbers without duplicate-contact errors',
            'Authorized representative signing for drop-off grooming or vet procedures',
            'Walk-in and scheduled queue tracking from check-in to discharge',
            'Follow-up reminders for boosters, deworming, and post-care checks',
        ],
        paymentFocus: 'Cash, GCash, and itemized multi-service visit totals',
    },
    {
        id: 'optical',
        name: 'Optical Clinics',
        presetBadge: 'Configurable Clinic Workspace',
        terminologyPreview: {
            organization: 'Clinic',
            client: 'Patient',
            record: 'Consultation',
        },
        summary:
            'Record eye exam findings and frame/lens notes in structured service records while separating downpayments from pending balance or HMO collections.',
        workflows: [
            'QR patient intake at reception while waiting for refraction',
            'Multiple payments linked to a single service record for frame/lens deposits and pickups',
            'Third-party corporate or HMO payer tracking alongside walk-in retail collections',
            'Printable white-sheet payment receipts and consultation summaries',
        ],
        paymentFocus: 'Deposits, balance pickups, GCash, Card, and HMO billing',
    },
    {
        id: 'salons-spas',
        name: 'Salons & Spas',
        presetBadge: 'Built-in Salon & Spa Presets',
        terminologyPreview: {
            organization: 'Studio',
            client: 'Guest',
            record: 'Session',
        },
        summary:
            'Keep walk-in guests and booked appointments moving smoothly with stylist or therapist assignments, wellness waivers, and fast service catalog lookup.',
        workflows: [
            'Unified daily board for scheduled bookings and walk-in arrivals',
            'Starter service catalog with default durations, categories, and PHP pricing',
            'Wellness and sensitivity intake forms accessible from a counter QR standee',
            'End-of-day confirmed collections report broken down by payment method',
        ],
        paymentFocus: 'Cash, GCash, Maya/Bank transfer, and Card',
    },
    {
        id: 'general-practices',
        name: 'General Practices & Service Studios',
        presetBadge: 'Industry-Agnostic Core',
        terminologyPreview: {
            organization: 'Organization',
            client: 'Client',
            record: 'Service Record',
        },
        summary:
            'Adapt terminology labels, intake questionnaires, service catalogs, and team permissions to fit therapy centers, diagnostic desks, and specialty consults.',
        workflows: [
            'Rename core workspace labels to match how your staff and clients speak',
            'Backdate service records cleanly when encoding notes after clinic hours',
            'Role-based staff permissions with organization-scoped activity logs',
            'Private, authenticated storage for client attachments and digital signatures',
        ],
        paymentFocus: 'Configurable PHP payment methods and third-party payers',
    },
];
