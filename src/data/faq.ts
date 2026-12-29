export interface FaqItem {
    id: string;
    question: string;
    answer: string;
}

export const faqItems: FaqItem[] = [
    {
        id: 'online-booking',
        question:
            'Does Folix Desk include online booking for Facebook and Messenger?',
        answer: 'Yes. Every workspace includes a shareable mobile booking link (app.folixdesk.com/book/your-slug) you can add to your Facebook Page "Book Now" button, Instagram bio, Messenger, Viber, or SMS replies—plus a printable "Book Online" QR desk card in QR Studio. Clients pick a service and date on a 7-column month calendar without downloading an app (phone-only works, email is optional). Choose Request to Book (approve from your Pending queue with 1-click SMS/Messenger/Viber reply snippets) or Instant Confirm, with strict no-double-booking on by default.',
    },
    {
        id: 'qr-updates',
        question:
            'If we update our intake questions, do we have to reprint our counter QR standee?',
        answer: 'No. Folix separates draft edits from your published intake form. When you publish a new version, your existing QR code and link stay identical, while past submissions preserve the exact questions and consent wording that each client originally signed.',
    },
    {
        id: 'gcash-hmo-tracking',
        question:
            'How does Folix handle GCash transfers and HMO claims compared to cash at the front desk?',
        answer: 'Every payment starts as either pending or confirmed and records the payment method (Cash, GCash, Bank transfer, Card, or HMO) plus whether the payer is the client or a third party like Maxicare, Intellicare, or MediCard. Only confirmed payments count toward your received total; pending transfers and unpaid HMO receivables are tracked separately.',
    },
    {
        id: 'bir-eopt-slips',
        question:
            'Are Folix Counter Checkout slips considered official BIR Sales Invoices?',
        answer: 'No. Folix is not a BIR-accredited POS. Both Payment Acknowledgment Receipts and Counter Checkout printouts (58mm, 80mm, and A5) are clearly titled as Supplementary Order / Acknowledgment Slips and display "THIS DOCUMENT IS NOT VALID FOR CLAIM OF INPUT TAX." You should continue issuing your BIR-registered invoices for official tax purposes.',
    },
    {
        id: 'offline-desktop',
        question: 'What happens if our shop Wi-Fi goes down during peak hours?',
        answer: 'With the Offline Desktop Terminal Pro Add-On (Windows & macOS, v0.6.0), your counter keeps working on local SQLite storage—including appointments, payments, inventory stock movements, and full counter checkout with silent 1-click ESC/POS thermal printing and automatic cash drawer kick. Everything syncs back cleanly once internet returns.',
    },
    {
        id: 'payment-corrections',
        question:
            'Can front-desk staff delete a payment or edit stock counts silently?',
        answer: 'No. Confirmed payments cannot be deleted—mistakes are voided with a required reason and replaced cleanly. Similarly, Retail Inventory uses an append-only Stock-In / Adjustment / Damage audit ledger, and cost/margin figures stay hidden from non-manager staff server-side.',
    },
    {
        id: 'ra-10173-privacy',
        question:
            'How are client signatures and Data Privacy Act (RA 10173) consents stored?',
        answer: 'Intake forms include configurable consent text and digital signature capture for either the client or an authorized representative (such as a parent or guardian). Signatures and private visit attachments are stored on private, organization-scoped storage—never on public file URLs.',
    },
    {
        id: 'beyond-dental',
        question: 'Will Folix fit my appointment or service business?',
        answer: 'Yes. Folix runs on an industry-agnostic core where you can customize terminology labels (for example: Clients, Guests, or Pet Owners; Treatments, Sessions, or Consultations). Dental FDI tooth charting and HMO receivables are optional Included modules you can toggle on only if needed.',
    },
    {
        id: 'free-trial',
        question: 'What is included in the 30-day free trial?',
        answer: 'You get full access to the All-Inclusive Plan for 30 days, including Quick-View client drawers, team roles, digital intake, appointments, payment tools, 9 guided workflows, and optional Included Dental FDI and HMO modules. You can also request the Retail Inventory, Counter Checkout, or Offline Desktop Terminal Pro Add-Ons inside the trial request form.',
    },
];
