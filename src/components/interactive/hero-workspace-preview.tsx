import {
    CheckCircle2,
    FileCheck2,
    Lock,
    Printer,
    ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';

type HeroPresetId = 'salon' | 'aesthetic' | 'dental' | 'vet';

interface HeroQueueRow {
    time: string;
    client: string;
    detail: string;
    type: 'Booked' | 'Walk-in';
    consent: string;
    status: string;
    statusClasses: string;
}

interface HeroPreset {
    id: HeroPresetId;
    label: string;
    workspaceName: string;
    boardSummary: string;
    badgeLabel: string;
    urlPath: string;
    rows: HeroQueueRow[];
    receivedTotal: string;
    splitSummary: string[];
    secondaryNote: string;
    secondaryNoteTone: 'slate' | 'amber';
    receiptTitle: string;
    receiptPartyLabel: string;
    receiptParty: string;
    receiptLine: string;
    receiptMethod: string;
    receiptAmount: string;
}

const HERO_PRESETS: HeroPreset[] = [
    {
        id: 'salon',
        label: 'Salon & Spa',
        workspaceName: 'Sola Hair & Wellness',
        boardSummary: 'Today’s reception board · 2 booked, 1 walk-in active',
        badgeLabel: 'Salon & Spa Preset',
        urlPath: 'app.folixdesk.com/workspace/check-ins',
        rows: [
            {
                time: '10:00 AM',
                client: 'Andrea Villanueva',
                detail: 'Keratin Treatment & Trim · Stylist: Bea',
                type: 'Booked',
                consent: 'Waiver signed',
                status: 'In Progress',
                statusClasses:
                    'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
            },
            {
                time: '10:20 AM',
                client: 'Tricia Lim',
                detail: 'Gel Manicure + Brow Lamination',
                type: 'Walk-in',
                consent: 'QR linked',
                status: 'Checked In',
                statusClasses: 'border-sky-500/30 bg-sky-500/15 text-sky-300',
            },
            {
                time: '11:00 AM',
                client: 'Marco Bautista',
                detail: 'Deep Tissue Massage (60 mins) · Therapist: Leo',
                type: 'Booked',
                consent: 'On file',
                status: 'Scheduled',
                statusClasses:
                    'border-slate-700 bg-slate-800/90 text-slate-300',
            },
        ],
        receivedTotal: '₱16,450.00',
        splitSummary: ['Cash: ₱5,800', 'GCash: ₱10,650'],
        secondaryNote:
            'Retail add-ons included (Argan Mask, Scalp Serum): ₱2,150.00',
        secondaryNoteTone: 'slate',
        receiptTitle: 'Order / Acknowledgment Slip',
        receiptPartyLabel: 'Client',
        receiptParty: 'Andrea Villanueva',
        receiptLine: 'Service + Retail Serum',
        receiptMethod: 'Cash + GCash split',
        receiptAmount: '₱3,450.00',
    },
    {
        id: 'aesthetic',
        label: 'Aesthetic',
        workspaceName: 'Lumina Skin Studio',
        boardSummary: 'Today’s reception board · 2 booked, 1 walk-in active',
        badgeLabel: 'Aesthetic Studio',
        urlPath: 'app.folixdesk.com/workspace/sessions',
        rows: [
            {
                time: '10:15 AM',
                client: 'Sophia Tan',
                detail: 'Pico Laser Session · Session 3 of 5',
                type: 'Booked',
                consent: 'RA 10173 signed',
                status: 'In Progress',
                statusClasses:
                    'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
            },
            {
                time: '10:40 AM',
                client: 'Clarisse Navarro',
                detail: 'HydraFacial + Soothing Serum',
                type: 'Walk-in',
                consent: 'QR linked',
                status: 'Checked In',
                statusClasses: 'border-sky-500/30 bg-sky-500/15 text-sky-300',
            },
            {
                time: '11:30 AM',
                client: 'Danica Soriano',
                detail: 'Chemical Peel Consult · Patch check',
                type: 'Booked',
                consent: 'On file',
                status: 'Scheduled',
                statusClasses:
                    'border-slate-700 bg-slate-800/90 text-slate-300',
            },
        ],
        receivedTotal: '₱22,900.00',
        splitSummary: ['GCash: ₱13,400', 'Card: ₱9,500'],
        secondaryNote: 'Private before/after photos attached on tenant storage',
        secondaryNoteTone: 'slate',
        receiptTitle: 'Payment Receipt',
        receiptPartyLabel: 'Client',
        receiptParty: 'Sophia Tan',
        receiptLine: 'Pico Laser + SPF 50',
        receiptMethod: 'Card · Confirmed',
        receiptAmount: '₱5,200.00',
    },
    {
        id: 'dental',
        label: 'Dental',
        workspaceName: 'San Lorenzo Dental',
        boardSummary: 'Today’s reception board · 2 booked, 1 walk-in active',
        badgeLabel: 'Dental Preset',
        urlPath: 'app.folixdesk.com/workspace/check-ins',
        rows: [
            {
                time: '10:00 AM',
                client: 'Maria Santos',
                detail: 'Oral Prophylaxis · FDI #16, #26',
                type: 'Booked',
                consent: 'RA 10173 signed',
                status: 'In Progress',
                statusClasses:
                    'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
            },
            {
                time: '10:20 AM',
                client: 'Paolo Reyes',
                detail: 'Composite Restoration · FDI #36 (M, O, D)',
                type: 'Walk-in',
                consent: 'QR linked',
                status: 'Checked In',
                statusClasses: 'border-sky-500/30 bg-sky-500/15 text-sky-300',
            },
            {
                time: '11:00 AM',
                client: 'Camille Dizon',
                detail: 'Orthodontic Adjustment · Dr. Bautista',
                type: 'Booked',
                consent: 'On file',
                status: 'Scheduled',
                statusClasses:
                    'border-slate-700 bg-slate-800/90 text-slate-300',
            },
        ],
        receivedTotal: '₱14,850.00',
        splitSummary: ['Cash: ₱6,200', 'GCash: ₱8,650'],
        secondaryNote:
            'Optional Pending HMO (Maxicare): ₱4,500.00 kept separate',
        secondaryNoteTone: 'amber',
        receiptTitle: 'Payment Receipt',
        receiptPartyLabel: 'Client',
        receiptParty: 'Maria Santos',
        receiptLine: 'Oral Prophylaxis',
        receiptMethod: 'GCash · Confirmed',
        receiptAmount: '₱2,500.00',
    },
    {
        id: 'vet',
        label: 'Vet',
        workspaceName: 'PawCare Vet & Grooming',
        boardSummary: 'Today’s reception board · 2 booked, 1 walk-in active',
        badgeLabel: 'Pet Care Preset',
        urlPath: 'app.folixdesk.com/workspace/check-ins',
        rows: [
            {
                time: '9:45 AM',
                client: 'Reyes Household (Mochi)',
                detail: '5-in-1 Vaccine Booster · Weight logged',
                type: 'Booked',
                consent: 'Waiver signed',
                status: 'In Progress',
                statusClasses:
                    'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
            },
            {
                time: '10:30 AM',
                client: 'Kevin Go (Biscoff)',
                detail: 'Full Grooming + De-shed · Quiet dry note',
                type: 'Walk-in',
                consent: 'QR linked',
                status: 'Checked In',
                statusClasses: 'border-sky-500/30 bg-sky-500/15 text-sky-300',
            },
            {
                time: '11:15 AM',
                client: 'Liza Mendoza (Luna)',
                detail: 'Wellness Checkup · Deworming due',
                type: 'Booked',
                consent: 'On file',
                status: 'Scheduled',
                statusClasses:
                    'border-slate-700 bg-slate-800/90 text-slate-300',
            },
        ],
        receivedTotal: '₱11,750.00',
        splitSummary: ['Cash: ₱4,950', 'GCash: ₱6,800'],
        secondaryNote:
            'Shared household mobile numbers supported without conflicts',
        secondaryNoteTone: 'slate',
        receiptTitle: 'Order / Acknowledgment Slip',
        receiptPartyLabel: 'Pet Owner',
        receiptParty: 'Reyes Household',
        receiptLine: 'Booster + Ear Cleanser',
        receiptMethod: 'GCash · Confirmed',
        receiptAmount: '₱1,380.00',
    },
];

export default function HeroWorkspacePreview() {
    const [activeId, setActiveId] = useState<HeroPresetId>('salon');
    const preset =
        HERO_PRESETS.find((item) => item.id === activeId) ?? HERO_PRESETS[0];

    return (
        <figure className="group relative w-full">
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/95 shadow-2xl shadow-black/50">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-[#0b1120] px-3.5 py-2.5 sm:px-4">
                    <div
                        className="flex items-center gap-1.5"
                        aria-hidden="true"
                    >
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                    </div>

                    <div className="flex min-w-0 flex-1 items-center justify-center sm:max-w-sm">
                        <div className="flex min-w-0 max-w-full items-center gap-1.5 truncate rounded-md border border-slate-800/90 bg-slate-900/90 px-2.5 py-1 text-xs text-slate-400">
                            <Lock
                                className="h-3 w-3 shrink-0 text-emerald-400"
                                aria-hidden="true"
                            />
                            <span className="truncate font-mono text-[11px] text-slate-300">
                                {preset.urlPath}
                            </span>
                        </div>
                    </div>

                    <div className="hidden items-center gap-1.5 sm:flex">
                        <span
                            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                            aria-hidden="true"
                        />
                        <span className="text-[11px] font-medium text-slate-400">
                            Asia/Manila · PHP
                        </span>
                    </div>
                </div>

                {/* Preset Pill Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-[#0b1120]/70 px-3.5 py-2 sm:px-5">
                    <span className="text-[11px] font-medium text-slate-400">
                        Preview industry:
                    </span>
                    <div
                        role="tablist"
                        aria-label="Preview workspace preset"
                        className="flex flex-wrap gap-1.5"
                    >
                        {HERO_PRESETS.map((item) => {
                            const isActive = item.id === activeId;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveId(item.id)}
                                    className={[
                                        'cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
                                        isActive
                                            ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                                            : 'border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200',
                                    ].join(' ')}
                                >
                                    {item.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Workspace Content */}
                <div className="space-y-4 bg-[#090d16] p-3.5 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 pb-3.5">
                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-100">
                                {preset.workspaceName}
                            </p>
                            <p className="text-xs text-slate-400">
                                {preset.boardSummary}
                            </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                            <ShieldCheck
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                            />
                            <span>{preset.badgeLabel}</span>
                        </span>
                    </div>

                    <div className="space-y-2">
                        {preset.rows.map((row) => (
                            <div
                                key={`${preset.id}-${row.time}-${row.client}`}
                                className="flex flex-col justify-between gap-2 rounded-lg border border-slate-800/90 bg-slate-900/80 p-3 sm:flex-row sm:items-center"
                            >
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                                            {row.time}
                                        </span>
                                        <span className="text-sm font-medium text-slate-100">
                                            {row.client}
                                        </span>
                                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-300">
                                            {row.type}
                                        </span>
                                    </div>
                                    <p className="mt-1 truncate text-xs text-slate-400">
                                        {row.detail}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                                        <FileCheck2
                                            className="h-3.5 w-3.5 text-emerald-400"
                                            aria-hidden="true"
                                        />
                                        {row.consent}
                                    </span>
                                    <span
                                        className={[
                                            'rounded-full border px-2 py-0.5 text-[11px] font-medium',
                                            row.statusClasses,
                                        ].join(' ')}
                                    >
                                        {row.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-12">
                        <div className="rounded-lg border border-slate-800 bg-[#0b1120] p-3.5 sm:col-span-7">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-medium text-slate-400">
                                    Confirmed received today
                                </span>
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                                    <CheckCircle2
                                        className="h-3.5 w-3.5"
                                        aria-hidden="true"
                                    />
                                    Audited
                                </span>
                            </div>
                            <p className="mt-1.5 font-mono text-xl font-semibold text-slate-50 tabular-nums">
                                {preset.receivedTotal}
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400 tabular-nums">
                                {preset.splitSummary.map((line) => (
                                    <span key={line}>{line}</span>
                                ))}
                            </div>
                            <div
                                className={[
                                    'mt-3 border-t border-slate-800/90 pt-2.5 text-xs tabular-nums',
                                    preset.secondaryNoteTone === 'amber'
                                        ? 'text-amber-300/90'
                                        : 'text-slate-300',
                                ].join(' ')}
                            >
                                {preset.secondaryNote}
                            </div>
                        </div>

                        <div className="print-document-preview rounded-lg border border-slate-200 p-3.5 shadow-md sm:col-span-5">
                            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
                                <span className="truncate text-[11px] font-semibold text-slate-900">
                                    {preset.receiptTitle}
                                </span>
                                <span className="inline-flex shrink-0 items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-700">
                                    <Printer
                                        className="h-3 w-3"
                                        aria-hidden="true"
                                    />
                                    Print
                                </span>
                            </div>
                            <div className="mt-2 space-y-1 text-xs">
                                <div className="flex justify-between gap-2">
                                    <span className="text-slate-600">
                                        {preset.receiptPartyLabel}
                                    </span>
                                    <span className="truncate font-medium text-slate-900">
                                        {preset.receiptParty}
                                    </span>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <span className="text-slate-600">Item</span>
                                    <span className="truncate font-medium text-slate-900">
                                        {preset.receiptLine}
                                    </span>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <span className="text-slate-600">
                                        Method
                                    </span>
                                    <span className="truncate font-medium text-slate-900">
                                        {preset.receiptMethod}
                                    </span>
                                </div>
                                <div className="flex justify-between gap-2 border-t border-slate-200 pt-1.5 font-mono font-semibold text-slate-950 tabular-nums">
                                    <span>Amount</span>
                                    <span className="shrink-0 whitespace-nowrap">
                                        {preset.receiptAmount}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-400">
                Dark-slate workspace for all-day front-desk comfort, paired with
                clean white-paper layouts strictly for printed slips and
                summaries.
            </figcaption>
        </figure>
    );
}
