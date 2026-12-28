import { Calculator, Printer, Receipt } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

type TaxStatus = 'non-vat' | 'vat';
type DiscountType = 'regular' | 'senior' | 'pwd';
type ReceiptFormat = '80mm' | 'a5';
type SampleBusinessId = 'salon' | 'dental' | 'vet';

const SAMPLE_BUSINESSES: Record<
    SampleBusinessId,
    {
        label: string;
        name: string;
        location: string;
        service: string;
        taxNote: string;
    }
> = {
    salon: {
        label: 'Salon & Spa',
        name: 'Sola Hair & Wellness',
        location: 'BGC, Taguig City',
        service: 'Hair Treatment & Styling',
        taxNote: 'Business',
    },
    dental: {
        label: 'Dental Clinic',
        name: 'San Lorenzo Dental',
        location: 'Makati City, Metro Manila',
        service: 'Oral Prophylaxis',
        taxNote: 'Clinic',
    },
    vet: {
        label: 'Vet Care',
        name: 'PawCare Vet & Grooming',
        location: 'Quezon City, Metro Manila',
        service: 'Wellness Checkup',
        taxNote: 'Clinic',
    },
};

const PRESET_AMOUNTS = [800, 1500, 2500, 5000] as const;
const MAX_GROSS_AMOUNT = 9_999_999.99;

const EOPT_NOTICE =
    'This is a Payment Acknowledgment Receipt / supplementary document, not an official BIR-accredited POS invoice.';

const phpFormatter = new Intl.NumberFormat('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

function round2(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}

function formatPhp(value: number): string {
    return `₱${phpFormatter.format(round2(value))}`;
}

interface BillingBreakdown {
    gross: number;
    base: number;
    vatExemption: number;
    discount: number;
    netPayable: number;
    totalSavings: number;
    isDiscounted: boolean;
    isVatExemptApplied: boolean;
}

function computeBilling(
    rawGross: number,
    taxStatus: TaxStatus,
    discountType: DiscountType,
): BillingBreakdown {
    const gross =
        Number.isFinite(rawGross) && rawGross > 0
            ? round2(Math.min(rawGross, MAX_GROSS_AMOUNT))
            : 0;

    if (discountType === 'regular') {
        return {
            gross,
            base: gross,
            vatExemption: 0,
            discount: 0,
            netPayable: gross,
            totalSavings: 0,
            isDiscounted: false,
            isVatExemptApplied: false,
        };
    }

    if (taxStatus === 'non-vat') {
        const discount = round2(gross * 0.2);
        const netPayable = round2(gross - discount);

        return {
            gross,
            base: gross,
            vatExemption: 0,
            discount,
            netPayable,
            totalSavings: discount,
            isDiscounted: true,
            isVatExemptApplied: false,
        };
    }

    // VAT-Registered + SC/PWD: strip 12% VAT first, then apply 20% discount to VAT-exempt base.
    const base = round2(gross / 1.12);
    const vatExemption = round2(gross - base);
    const discount = round2(base * 0.2);
    const netPayable = round2(base - discount);

    return {
        gross,
        base,
        vatExemption,
        discount,
        netPayable,
        totalSavings: round2(vatExemption + discount),
        isDiscounted: true,
        isVatExemptApplied: true,
    };
}

export default function ScPwdCalculator() {
    const [amountInput, setAmountInput] = useState('1500');
    const [taxStatus, setTaxStatus] = useState<TaxStatus>('vat');
    const [discountType, setDiscountType] = useState<DiscountType>('senior');
    const [discountId, setDiscountId] = useState('');
    const [receiptFormat, setReceiptFormat] = useState<ReceiptFormat>('80mm');
    const [sampleBusinessId, setSampleBusinessId] =
        useState<SampleBusinessId>('salon');
    const [pulseKey, setPulseKey] = useState(0);
    const hasMountedRef = useRef(false);
    const sampleBusiness = SAMPLE_BUSINESSES[sampleBusinessId];

    useEffect(() => {
        if (!hasMountedRef.current) {
            hasMountedRef.current = true;
            return;
        }
        setPulseKey((prev) => prev + 1);
    }, [amountInput, taxStatus, discountType]);

    const flashClass = pulseKey > 0 ? 'folix-calc-flash px-1 -mx-1' : '';

    const numericGross = useMemo(() => {
        const parsed = Number.parseFloat(amountInput);
        if (!Number.isFinite(parsed) || parsed < 0) {
            return 0;
        }
        return Math.min(parsed, MAX_GROSS_AMOUNT);
    }, [amountInput]);

    const breakdown = useMemo(
        () => computeBilling(numericGross, taxStatus, discountType),
        [numericGross, taxStatus, discountType],
    );

    const isScOrPwd = discountType === 'senior' || discountType === 'pwd';
    const trimmedId = discountId.trim();
    const idLabel =
        discountType === 'pwd'
            ? 'PWD ID #'
            : discountType === 'senior'
              ? 'OSCA ID #'
              : 'OSCA / PWD ID #';
    const discountLabel =
        discountType === 'pwd'
            ? 'PWD Discount (20%)'
            : 'Senior Citizen Discount (20%)';

    const handleAmountChange = (raw: string) => {
        if (raw === '') {
            setAmountInput('');
            return;
        }

        const parsed = Number.parseFloat(raw);
        if (!Number.isFinite(parsed)) {
            return;
        }

        if (parsed < 0) {
            setAmountInput('0');
            return;
        }

        if (parsed > MAX_GROSS_AMOUNT) {
            setAmountInput(String(MAX_GROSS_AMOUNT));
            return;
        }

        setAmountInput(raw);
    };

    const toggleClass = (active: boolean) =>
        [
            'min-h-11 rounded-lg border px-3 py-2 text-xs font-medium transition-colors sm:text-sm',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
            active
                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-700/90 bg-slate-900/90 text-slate-300 hover:border-slate-600 hover:bg-slate-800 hover:text-slate-100',
        ].join(' ');

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-[#090d16]/75 px-4 py-3.5 sm:px-6">
                <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                        <Calculator className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                        <h3 className="text-base font-semibold text-slate-50">
                            PH Billing &amp; SC/PWD Auto-Calculator
                        </h3>
                        <p className="text-xs text-slate-400">
                            Test VAT-exemption and 20% discount reconciliation
                            with live white-sheet receipt formatting.
                        </p>
                    </div>
                </div>
                <span className="rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                    PHP · 2-decimal reconciliation
                </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-800/90 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                <div className="min-w-0 space-y-5 p-4 sm:p-6 lg:col-span-5">
                    <div className="space-y-2.5">
                        <label
                            htmlFor="calc-gross-amount"
                            className="block text-sm font-medium text-slate-200"
                        >
                            Service amount (PHP)
                        </label>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {PRESET_AMOUNTS.map((preset) => {
                                const isSelected =
                                    round2(numericGross) === preset;
                                return (
                                    <button
                                        key={preset}
                                        type="button"
                                        aria-pressed={isSelected}
                                        onClick={() =>
                                            setAmountInput(String(preset))
                                        }
                                        className={[
                                            'min-h-11 rounded-lg border px-2 py-1.5 font-mono text-xs font-medium tabular-nums transition-colors',
                                            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
                                            isSelected
                                                ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                                                : 'border-slate-700/90 bg-slate-950/70 text-slate-300 hover:border-slate-600 hover:bg-slate-800',
                                        ].join(' ')}
                                    >
                                        ₱{preset.toLocaleString('en-PH')}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="relative">
                            <span
                                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 font-mono text-sm text-slate-400"
                                aria-hidden="true"
                            >
                                ₱
                            </span>
                            <input
                                id="calc-gross-amount"
                                name="grossAmount"
                                autoComplete="off"
                                type="number"
                                min="0"
                                max={MAX_GROSS_AMOUNT}
                                step="0.01"
                                inputMode="decimal"
                                value={amountInput}
                                onChange={(e) =>
                                    handleAmountChange(e.target.value)
                                }
                                placeholder="0.00"
                                className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950 py-2.5 pr-3 pl-8 font-mono text-sm text-slate-100 tabular-nums placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <p
                            id="calc-tax-label"
                            className="text-sm font-medium text-slate-200"
                        >
                            Business tax status
                        </p>
                        <div
                            role="group"
                            aria-labelledby="calc-tax-label"
                            className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                        >
                            <button
                                type="button"
                                aria-pressed={taxStatus === 'non-vat'}
                                onClick={() => setTaxStatus('non-vat')}
                                className={toggleClass(taxStatus === 'non-vat')}
                            >
                                Non-VAT
                            </button>
                            <button
                                type="button"
                                aria-pressed={taxStatus === 'vat'}
                                onClick={() => setTaxStatus('vat')}
                                className={toggleClass(taxStatus === 'vat')}
                            >
                                VAT-Registered (12%)
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <p
                            id="calc-discount-label"
                            className="text-sm font-medium text-slate-200"
                        >
                            Discount type
                        </p>
                        <div
                            role="group"
                            aria-labelledby="calc-discount-label"
                            className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                        >
                            <button
                                type="button"
                                aria-pressed={discountType === 'regular'}
                                onClick={() => setDiscountType('regular')}
                                className={toggleClass(
                                    discountType === 'regular',
                                )}
                            >
                                Regular
                            </button>
                            <button
                                type="button"
                                aria-pressed={discountType === 'senior'}
                                onClick={() => setDiscountType('senior')}
                                className={toggleClass(
                                    discountType === 'senior',
                                )}
                            >
                                Senior Citizen (20%)
                            </button>
                            <button
                                type="button"
                                aria-pressed={discountType === 'pwd'}
                                onClick={() => setDiscountType('pwd')}
                                className={toggleClass(discountType === 'pwd')}
                            >
                                PWD (20%)
                            </button>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label
                            htmlFor="calc-discount-id"
                            className="block text-sm font-medium text-slate-200"
                        >
                            {idLabel}{' '}
                            <span className="text-xs font-normal text-slate-400">
                                (optional)
                            </span>
                        </label>
                        <input
                            id="calc-discount-id"
                            name="discountId"
                            autoComplete="off"
                            spellCheck={false}
                            type="text"
                            maxLength={32}
                            disabled={!isScOrPwd}
                            value={discountId}
                            onChange={(e) => setDiscountId(e.target.value)}
                            placeholder={
                                isScOrPwd
                                    ? discountType === 'pwd'
                                        ? 'e.g. PWD-13-004821'
                                        : 'e.g. OSCA-MKT-2026-019'
                                    : 'Select Senior Citizen or PWD to enter ID'
                            }
                            className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 disabled:cursor-not-allowed disabled:border-slate-800 disabled:bg-slate-950/50 disabled:text-slate-500"
                        />
                        {!isScOrPwd && (
                            <p className="text-xs text-slate-400">
                                Available when Senior Citizen or PWD discount is
                                active.
                            </p>
                        )}
                    </div>

                    <div className="space-y-2 border-t border-slate-800/80 pt-4">
                        <p
                            id="calc-format-label"
                            className="flex items-center gap-1.5 text-sm font-medium text-slate-200"
                        >
                            <Printer
                                className="h-4 w-4 text-emerald-400"
                                aria-hidden="true"
                            />
                            <span>Receipt print format</span>
                        </p>
                        <div
                            role="group"
                            aria-labelledby="calc-format-label"
                            className="grid grid-cols-2 gap-2"
                        >
                            <button
                                type="button"
                                aria-pressed={receiptFormat === '80mm'}
                                onClick={() => setReceiptFormat('80mm')}
                                className={toggleClass(
                                    receiptFormat === '80mm',
                                )}
                            >
                                Thermal 80mm
                            </button>
                            <button
                                type="button"
                                aria-pressed={receiptFormat === 'a5'}
                                onClick={() => setReceiptFormat('a5')}
                                className={toggleClass(receiptFormat === 'a5')}
                            >
                                A5 Standard
                            </button>
                        </div>
                    </div>
                </div>

                <div className="min-w-0 bg-[#0b1120] p-4 sm:p-6 lg:col-span-7">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            {(
                                Object.keys(
                                    SAMPLE_BUSINESSES,
                                ) as SampleBusinessId[]
                            ).map((id) => {
                                const item = SAMPLE_BUSINESSES[id];
                                const active = id === sampleBusinessId;
                                return (
                                    <button
                                        key={id}
                                        type="button"
                                        aria-pressed={active}
                                        onClick={() => setSampleBusinessId(id)}
                                        className={[
                                            'cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
                                            active
                                                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                                                : 'border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200',
                                        ].join(' ')}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>
                        <span className="rounded border border-slate-800 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                            {receiptFormat === '80mm'
                                ? 'Thermal 80mm · 80mm tape'
                                : 'A5 Standard · 148 × 210 mm'}
                        </span>
                    </div>
                    <div className="mb-3 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                        <Receipt
                            className="h-3.5 w-3.5 text-emerald-400"
                            aria-hidden="true"
                        />
                        <span>Live printable receipt preview</span>
                    </div>

                    {receiptFormat === '80mm' ? (
                        <article
                            data-reveal="paper"
                            aria-label="Thermal 80mm payment acknowledgment receipt preview"
                            className="print-document-preview mx-auto w-full max-w-[300px] border border-slate-300 px-4 py-5 font-mono text-[11px] leading-snug text-slate-900 shadow-xl shadow-black/50"
                        >
                            <header className="space-y-1 border-b border-dashed border-slate-400 pb-2.5 text-center">
                                <p className="text-xs font-bold tracking-wide uppercase">
                                    {sampleBusiness.name}
                                </p>
                                <p className="text-[10px] text-slate-600">
                                    {sampleBusiness.location}
                                </p>
                                <p className="text-[10px] text-slate-600">
                                    {taxStatus === 'vat'
                                        ? `VAT-Registered ${sampleBusiness.taxNote} (12%)`
                                        : `Non-VAT Registered ${sampleBusiness.taxNote}`}
                                </p>
                                <p className="pt-1 text-[11px] font-bold uppercase">
                                    Payment Acknowledgment Receipt
                                </p>
                            </header>

                            <div className="space-y-1 border-b border-dashed border-slate-400 py-2.5 tabular-nums">
                                <div className="flex justify-between gap-2">
                                    <span className="text-slate-600">
                                        Receipt #:
                                    </span>
                                    <span className="font-semibold">
                                        AR-2026-0418
                                    </span>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <span className="text-slate-600">
                                        Client:
                                    </span>
                                    <span className="text-right font-medium">
                                        Elena Mendoza
                                    </span>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <span className="text-slate-600">
                                        Service:
                                    </span>
                                    <span className="text-right font-medium">
                                        {sampleBusiness.service}
                                    </span>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <span className="text-slate-600">
                                        Discount Type:
                                    </span>
                                    <span className="text-right">
                                        {discountType === 'senior'
                                            ? 'Senior Citizen'
                                            : discountType === 'pwd'
                                              ? 'PWD'
                                              : 'Regular'}
                                    </span>
                                </div>
                                {isScOrPwd && trimmedId && (
                                    <div className="flex justify-between gap-2">
                                        <span className="text-slate-600">
                                            {idLabel}:
                                        </span>
                                        <span className="max-w-[150px] truncate text-right font-semibold">
                                            {trimmedId}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-1 border-b border-dashed border-slate-400 py-2.5 tabular-nums">
                                <div className="flex justify-between gap-2">
                                    <span className="text-slate-600">
                                        Gross Service Fee:
                                    </span>
                                    <span className="shrink-0 whitespace-nowrap">
                                        {formatPhp(breakdown.gross)}
                                    </span>
                                </div>

                                {breakdown.isVatExemptApplied && (
                                    <>
                                        <div className="flex justify-between gap-2">
                                            <span className="text-slate-600">
                                                VAT-Exempt Base (÷1.12):
                                            </span>
                                            <span className="shrink-0 whitespace-nowrap">
                                                {formatPhp(breakdown.base)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between gap-2">
                                            <span className="text-slate-600">
                                                Less 12% VAT Exemption:
                                            </span>
                                            <span
                                                key={`vat-80-${pulseKey}`}
                                                className={`shrink-0 whitespace-nowrap tabular-nums ${flashClass}`}
                                            >
                                                -
                                                {formatPhp(
                                                    breakdown.vatExemption,
                                                )}
                                            </span>
                                        </div>
                                    </>
                                )}

                                {breakdown.isDiscounted && (
                                    <div className="flex justify-between gap-2">
                                        <span className="text-slate-600">
                                            Less {discountLabel}:
                                        </span>
                                        <span
                                            key={`disc-80-${pulseKey}`}
                                            className={`shrink-0 whitespace-nowrap tabular-nums ${flashClass}`}
                                        >
                                            -{formatPhp(breakdown.discount)}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div
                                aria-live="polite"
                                className="space-y-1 border-b border-dashed border-slate-400 py-2.5 tabular-nums"
                            >
                                <div className="flex items-baseline justify-between gap-2 text-xs font-bold text-slate-950">
                                    <span>NET PAYABLE:</span>
                                    <span
                                        key={`net-80-${pulseKey}`}
                                        className={`shrink-0 whitespace-nowrap tabular-nums ${flashClass}`}
                                    >
                                        {formatPhp(breakdown.netPayable)}
                                    </span>
                                </div>
                                {breakdown.totalSavings > 0 && (
                                    <div className="flex justify-between gap-2 text-[10px] text-emerald-800">
                                        <span>Total savings applied:</span>
                                        <span
                                            key={`sav-80-${pulseKey}`}
                                            className={`shrink-0 font-semibold whitespace-nowrap tabular-nums ${flashClass}`}
                                        >
                                            {formatPhp(breakdown.totalSavings)}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <footer className="space-y-1.5 pt-2.5 text-center text-[10px] leading-snug text-slate-600">
                                <p>{EOPT_NOTICE}</p>
                            </footer>
                        </article>
                    ) : (
                        <article
                            data-reveal="paper"
                            aria-label="A5 standard payment acknowledgment receipt preview"
                            className="print-document-preview mx-auto w-full max-w-full rounded-sm border border-slate-300 p-5 font-sans text-xs text-slate-900 shadow-xl shadow-black/50 sm:max-w-[460px] sm:p-6"
                        >
                            <header className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-slate-900 pb-3.5">
                                <div className="min-w-0">
                                    <p className="text-base font-bold tracking-tight text-slate-950">
                                        {sampleBusiness.name}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-slate-600">
                                        {sampleBusiness.location} · +63 (02)
                                        8555 0194
                                    </p>
                                    <p className="text-[11px] font-medium text-slate-700">
                                        {taxStatus === 'vat'
                                            ? 'VAT-Registered (12%)'
                                            : 'Non-VAT Registered'}
                                    </p>
                                </div>
                                <div className="text-left sm:text-right">
                                    <p className="text-[11px] font-bold tracking-wide text-slate-900 uppercase">
                                        Payment Acknowledgment Receipt
                                    </p>
                                    <p className="mt-0.5 font-mono text-[11px] text-slate-600 tabular-nums">
                                        #AR-2026-0418
                                    </p>
                                </div>
                            </header>

                            <dl className="grid grid-cols-1 gap-x-4 gap-y-2 border-b border-slate-200 py-3 text-[11px] sm:grid-cols-2">
                                <div>
                                    <dt className="text-slate-600">Client</dt>
                                    <dd className="font-semibold text-slate-900">
                                        Elena Mendoza
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-slate-600">
                                        Discount Classification
                                    </dt>
                                    <dd className="font-semibold text-slate-900">
                                        {discountType === 'senior'
                                            ? 'Senior Citizen (20%)'
                                            : discountType === 'pwd'
                                              ? 'PWD (20%)'
                                              : 'Regular'}
                                    </dd>
                                </div>
                                {isScOrPwd && trimmedId && (
                                    <div className="min-w-0 sm:col-span-2">
                                        <dt className="text-slate-600">
                                            {idLabel}
                                        </dt>
                                        <dd className="font-mono font-semibold break-all text-slate-900">
                                            {trimmedId}
                                        </dd>
                                    </div>
                                )}
                            </dl>

                            <div className="py-3">
                                <table className="w-full border-collapse text-xs tabular-nums">
                                    <thead>
                                        <tr className="border-b border-slate-300 text-left text-[11px] text-slate-600">
                                            <th className="py-1.5 font-semibold">
                                                Description
                                            </th>
                                            <th className="py-1.5 text-right font-semibold">
                                                Amount (PHP)
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        <tr>
                                            <td className="py-2 text-slate-900">
                                                Gross Service Fee
                                            </td>
                                            <td className="py-2 text-right font-mono text-slate-900">
                                                {formatPhp(breakdown.gross)}
                                            </td>
                                        </tr>
                                        {breakdown.isVatExemptApplied && (
                                            <>
                                                <tr>
                                                    <td className="py-2 text-slate-600">
                                                        VAT-Exempt Base (Gross ÷
                                                        1.12)
                                                    </td>
                                                    <td className="py-2 text-right font-mono text-slate-700">
                                                        {formatPhp(
                                                            breakdown.base,
                                                        )}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className="py-2 text-slate-600">
                                                        Less 12% VAT Exemption
                                                    </td>
                                                    <td className="py-2 text-right font-mono text-slate-700 tabular-nums">
                                                        <span
                                                            key={`vat-a5-${pulseKey}`}
                                                            className={
                                                                flashClass
                                                            }
                                                        >
                                                            -
                                                            {formatPhp(
                                                                breakdown.vatExemption,
                                                            )}
                                                        </span>
                                                    </td>
                                                </tr>
                                            </>
                                        )}
                                        {breakdown.isDiscounted && (
                                            <tr>
                                                <td className="py-2 text-slate-600">
                                                    Less {discountLabel}
                                                </td>
                                                <td className="py-2 text-right font-mono text-slate-700 tabular-nums">
                                                    <span
                                                        key={`disc-a5-${pulseKey}`}
                                                        className={flashClass}
                                                    >
                                                        -
                                                        {formatPhp(
                                                            breakdown.discount,
                                                        )}
                                                    </span>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            <div
                                aria-live="polite"
                                className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2.5 tabular-nums"
                            >
                                <div>
                                    <p className="text-[11px] font-semibold tracking-wide text-slate-700 uppercase">
                                        Net Payable
                                    </p>
                                    {breakdown.totalSavings > 0 && (
                                        <p className="text-[11px] font-medium text-emerald-800">
                                            Total savings:{' '}
                                            <span
                                                key={`sav-a5-${pulseKey}`}
                                                className={flashClass}
                                            >
                                                {formatPhp(
                                                    breakdown.totalSavings,
                                                )}
                                            </span>
                                        </p>
                                    )}
                                </div>
                                <p
                                    key={`net-a5-${pulseKey}`}
                                    className={`font-mono text-lg font-bold text-slate-950 tabular-nums ${flashClass}`}
                                >
                                    {formatPhp(breakdown.netPayable)}
                                </p>
                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-4 text-[10px] text-slate-600 sm:gap-6">
                                <div className="border-t border-slate-300 pt-1.5">
                                    Client / Representative
                                </div>
                                <div className="border-t border-slate-300 pt-1.5">
                                    Received by (Front Desk)
                                </div>
                            </div>

                            <footer className="mt-4 border-t border-slate-200 pt-2.5 text-[10px] leading-relaxed text-slate-600">
                                {EOPT_NOTICE}
                            </footer>
                        </article>
                    )}

                    <p className="mt-4 text-center text-xs text-slate-400">
                        Line-item formula: Gross − VAT Exemption − 20% Discount
                        = Net Payable (rounded cleanly to 2 decimal places).
                    </p>
                </div>
            </div>
        </div>
    );
}
