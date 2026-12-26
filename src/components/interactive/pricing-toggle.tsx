import { Check } from 'lucide-react';
import { useState } from 'react';
import type { PricingTier } from '../../data/pricing';

interface PricingToggleProps {
    tiers: PricingTier[];
    registerUrl: string;
    trialDays: number;
}

const phpWholeFormatter = new Intl.NumberFormat('en-PH', {
    maximumFractionDigits: 0,
});

function formatPhpWhole(value: number): string {
    return `₱${phpWholeFormatter.format(value)}`;
}

export default function PricingToggle({
    tiers,
    registerUrl,
    trialDays,
}: PricingToggleProps) {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>(
        'monthly',
    );

    const isAnnual = billingCycle === 'annual';

    return (
        <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div
                    role="group"
                    aria-label="Billing frequency"
                    className="flex w-full rounded-xl border border-slate-800 bg-slate-950 p-1 sm:inline-flex sm:w-auto"
                >
                    <button
                        type="button"
                        aria-pressed={!isAnnual}
                        onClick={() => setBillingCycle('monthly')}
                        className={[
                            'min-h-11 flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:flex-initial sm:px-4',
                            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
                            !isAnnual
                                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                                : 'text-slate-300 hover:text-slate-50',
                        ].join(' ')}
                    >
                        Monthly
                    </button>
                    <button
                        type="button"
                        aria-pressed={isAnnual}
                        onClick={() => setBillingCycle('annual')}
                        className={[
                            'min-h-11 flex-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:flex-initial sm:px-4',
                            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
                            isAnnual
                                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                                : 'text-slate-300 hover:text-slate-50',
                        ].join(' ')}
                    >
                        Annual (Save ~17%)
                    </button>
                </div>

                <p className="text-xs text-slate-400">
                    All plans begin with a {trialDays}-day free trial · PHP
                    billing
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {tiers.map((tier) => {
                    const displayMonthly = isAnnual
                        ? tier.annualMonthlyPricePhp
                        : tier.monthlyPricePhp;

                    return (
                        <article
                            key={tier.id}
                            className={[
                                'flex h-full flex-col rounded-2xl border p-6 sm:p-7',
                                tier.highlighted
                                    ? 'border-emerald-500/60 bg-slate-900 shadow-lg shadow-emerald-950/30'
                                    : 'border-slate-800 bg-slate-900/70',
                            ].join(' ')}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="text-lg font-semibold text-slate-50">
                                    {tier.name}
                                </h3>
                                {tier.badge && (
                                    <span className="inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                                        {tier.badge}
                                    </span>
                                )}
                            </div>

                            <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                                {tier.audience}
                            </p>

                            <div
                                aria-live="polite"
                                className="mt-6 border-y border-slate-800/90 py-5"
                            >
                                <div className="flex items-baseline gap-1.5 tabular-nums">
                                    <span className="font-mono text-3xl font-semibold text-slate-50 sm:text-4xl">
                                        {formatPhpWhole(displayMonthly)}
                                    </span>
                                    <span className="text-sm text-slate-400">
                                        / month
                                    </span>
                                </div>
                                <p className="mt-1.5 text-xs text-slate-400 tabular-nums">
                                    {isAnnual
                                        ? `Billed ${formatPhpWhole(tier.annualTotalPhp)}/year · ${tier.priceNote}`
                                        : `${tier.priceNote} · billed monthly`}
                                </p>
                            </div>

                            <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-300">
                                {tier.features.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-start gap-2.5"
                                    >
                                        <Check
                                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                                            aria-hidden="true"
                                        />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-8">
                                <a
                                    href={registerUrl}
                                    className={[
                                        'inline-flex min-h-11 w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors',
                                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
                                        tier.highlighted
                                            ? 'bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-950/60 hover:bg-emerald-400'
                                            : 'border border-slate-700 bg-slate-950/70 text-slate-100 hover:border-slate-600 hover:bg-slate-800',
                                    ].join(' ')}
                                >
                                    {tier.ctaLabel}
                                </a>
                            </div>
                        </article>
                    );
                })}
            </div>

            <p className="text-center text-xs leading-relaxed text-slate-400">
                Placeholder PHP rates shown above are editable in{' '}
                <code className="rounded border border-slate-800 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
                    src/data/pricing.ts
                </code>{' '}
                before launch. Final pricing and BIR billing details are
                confirmed prior to subscription activation.
            </p>
        </div>
    );
}
