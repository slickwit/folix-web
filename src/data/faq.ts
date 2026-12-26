export interface FaqItem {
    id: string;
    question: string;
    answer: string;
}

export const faqItems: FaqItem[] = [
    {
        id: 'qr-updates',
        question:
            'If we update our patient intake questions, do we have to reprint our clinic QR standee?',
        answer: 'No. Folix separates draft edits from your published intake form. When you publish a new version, your existing QR code and link stay identical, while past submissions preserve the exact questions and consent wording that each patient originally signed.',
    },
    {
        id: 'gcash-hmo-tracking',
        question:
            'How does Folix handle GCash transfers and HMO claims compared to cash at the front desk?',
        answer: 'Every payment starts as either pending or confirmed and records the payment method (such as Cash, GCash, Bank transfer, Card, or HMO) plus whether the payer is the client or a third party like Maxicare, Intellicare, or MediCard. Only confirmed payments count toward your received total; pending transfers and unpaid HMO receivables are tracked separately.',
    },
    {
        id: 'payment-corrections',
        question:
            'Can front-desk staff delete a payment if they encode the wrong amount?',
        answer: 'No—payments in Folix cannot be deleted. To fix a confirmed entry, authorized staff void or correct it with a required reason. Folix records who voided the payment and when, then creates a clean replacement entry so end-of-day cash reconciliation is always auditable.',
    },
    {
        id: 'ra-10173-privacy',
        question:
            'How are patient signatures and Data Privacy Act (RA 10173) consents stored?',
        answer: 'Intake forms include configurable consent text and digital signature capture for either the client or an authorized representative (such as a parent or guardian). Signatures and client attachments are stored on private, organization-scoped storage—never on public file URLs.',
    },
    {
        id: 'beyond-dental',
        question: 'Will Folix fit my appointment or service business?',
        answer: 'Yes. Folix runs on an industry-agnostic core where you can customize terminology labels (for example: Clients, Guests, or Pet Owners; Treatments, Sessions, or Consultations). Salons, spas, aesthetic and wellness studios, dental and medical clinics, vet and pet care teams, optical shops, studios, and general service businesses can start from tailored presets or a general workspace. Dental FDI tooth charting and HMO receivables are optional modules you can enable if needed.',
    },
    {
        id: 'free-trial',
        question: 'What is included in the 30-day free trial?',
        answer: 'You get full access to set up your organization workspace, pick an industry preset, load or customize your PHP service catalog, print your reception QR intake card, and invite your staff so you can test real daily check-ins and collections before committing.',
    },
];
