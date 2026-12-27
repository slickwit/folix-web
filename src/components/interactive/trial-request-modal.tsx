import {
    AlertCircle,
    CheckCircle2,
    Loader2,
    Mail,
    Send,
    X,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { siteConfig } from '../../config/site';

export const TRIAL_MODAL_EVENT = 'folix:open-trial-modal';

export interface TrialModalDetail {
    source?: string;
    plan?: string;
}

export function openTrialRequestModal(detail: TrialModalDetail = {}): void {
    if (typeof window === 'undefined') {
        return;
    }
    window.dispatchEvent(
        new CustomEvent<TrialModalDetail>(TRIAL_MODAL_EVENT, { detail }),
    );
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export default function TrialRequestModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [source, setSource] = useState('Website CTA');
    const [plan, setPlan] = useState('');

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [businessName, setBusinessName] = useState('');
    const [botcheck, setBotcheck] = useState(false);

    const [submitState, setSubmitState] = useState<SubmitState>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const nameInputRef = useRef<HTMLInputElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);

    const openWith = (detail?: TrialModalDetail) => {
        if (document.activeElement instanceof HTMLElement) {
            previousFocusRef.current = document.activeElement;
        }
        setSource(detail?.source?.trim() || 'Website CTA');
        setPlan(detail?.plan?.trim() || '');
        setSubmitState('idle');
        setErrorMessage('');
        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
        const toRestore = previousFocusRef.current;
        previousFocusRef.current = null;
        if (toRestore) {
            window.requestAnimationFrame(() => toRestore.focus());
        }
    };

    useEffect(() => {
        const handleCustomOpen = (event: Event) => {
            const customEvent = event as CustomEvent<TrialModalDetail>;
            openWith(customEvent.detail);
        };

        const handleDelegatedClick = (event: MouseEvent) => {
            if (!(event.target instanceof Element)) {
                return;
            }
            const trigger = event.target.closest<HTMLElement>(
                '[data-open-trial-modal]',
            );
            if (!trigger) {
                return;
            }
            event.preventDefault();
            openWith({
                source: trigger.dataset.trialSource || 'Website CTA',
                plan: trigger.dataset.trialPlan || '',
            });
        };

        window.addEventListener(TRIAL_MODAL_EVENT, handleCustomOpen);
        document.addEventListener('click', handleDelegatedClick);

        return () => {
            window.removeEventListener(TRIAL_MODAL_EVENT, handleCustomOpen);
            document.removeEventListener('click', handleDelegatedClick);
        };
    }, []);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const focusTimer = window.setTimeout(() => {
            nameInputRef.current?.focus();
        }, 30);

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closeModal();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            window.clearTimeout(focusTimer);
            document.body.style.overflow = originalOverflow;
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    const fallbackMailto = (() => {
        const subject = `Folix Free Trial Request — ${businessName.trim() || 'New Business'}`;
        const lines = [
            `Name: ${name.trim()}`,
            `Work Email: ${email.trim()}`,
            `Business / Clinic Name: ${businessName.trim()}`,
            `Source: ${source}`,
            plan ? `Plan / Interest: ${plan}` : null,
        ].filter(Boolean);
        return `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    })();

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (botcheck) {
            setSubmitState('success');
            return;
        }

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedBusiness = businessName.trim();

        if (!trimmedName || !trimmedEmail || !trimmedBusiness) {
            setSubmitState('error');
            setErrorMessage('Please complete all required fields.');
            return;
        }

        if (!siteConfig.web3formsKey) {
            setSubmitState('error');
            setErrorMessage(
                'Direct form delivery is not configured yet in this environment (missing PUBLIC_WEB3FORMS_ACCESS_KEY). You can still send your request by email below.',
            );
            return;
        }

        setSubmitState('submitting');
        setErrorMessage('');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    access_key: siteConfig.web3formsKey,
                    subject: `Folix Free Trial Request — ${trimmedBusiness}`,
                    from_name: 'Folix Website',
                    replyto: trimmedEmail,
                    name: trimmedName,
                    email: trimmedEmail,
                    business_name: trimmedBusiness,
                    source,
                    plan: plan || 'All-Inclusive Plan',
                    page_url: window.location.href,
                    botcheck: false,
                }),
            });

            const data = (await response.json()) as {
                success?: boolean;
                message?: string;
            };

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message ||
                        'Could not submit your request right now. Please try again.',
                );
            }

            setSubmitState('success');
        } catch (err) {
            setSubmitState('error');
            setErrorMessage(
                err instanceof Error
                    ? err.message
                    : 'Network error while sending your request. Please try again or email us directly.',
            );
        }
    };

    if (!isOpen) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
            role="presentation"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    closeModal();
                }
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="trial-modal-title"
                aria-describedby="trial-modal-description"
                className="relative w-full max-w-md rounded-2xl border border-slate-700/90 bg-[#0d1424] p-6 text-slate-50 shadow-2xl shadow-black/60 sm:p-7"
            >
                <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close free trial request modal"
                    className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-transparent text-slate-400 transition-colors hover:border-slate-700 hover:bg-slate-800/80 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                    <X className="h-4 w-4" aria-hidden="true" />
                </button>

                {submitState === 'success' ? (
                    <div className="space-y-4 py-2 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
                            <CheckCircle2
                                className="h-6 w-6"
                                aria-hidden="true"
                            />
                        </div>
                        <div className="space-y-2">
                            <h2
                                id="trial-modal-title"
                                className="text-xl font-semibold tracking-tight text-slate-50"
                            >
                                Request received!
                            </h2>
                            <p
                                id="trial-modal-description"
                                className="text-sm leading-relaxed text-slate-300"
                            >
                                We&apos;ll review your details and send your
                                personal free trial invite to{' '}
                                <strong className="font-semibold text-emerald-300">
                                    {email.trim()}
                                </strong>{' '}
                                shortly.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={closeModal}
                            className="mt-2 inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                        >
                            Back to {siteConfig.brandName}
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="pr-8">
                            <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                                {siteConfig.trialDays}-Day Free Trial
                            </span>
                            <h2
                                id="trial-modal-title"
                                className="mt-3 text-xl font-semibold tracking-tight text-slate-50"
                            >
                                Request your free trial invite
                            </h2>
                            <p
                                id="trial-modal-description"
                                className="mt-1.5 text-sm leading-relaxed text-slate-400"
                            >
                                Share a few quick details and we&apos;ll send
                                your workspace setup link. No credit card
                                required.
                            </p>
                            {plan && (
                                <p className="mt-2 text-xs text-slate-300">
                                    Selected:{' '}
                                    <span className="font-medium text-emerald-300">
                                        {plan}
                                    </span>
                                </p>
                            )}
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="mt-5 space-y-4"
                            noValidate={false}
                        >
                            <div className="space-y-1.5">
                                <label
                                    htmlFor="trial-name"
                                    className="block text-sm font-medium text-slate-200"
                                >
                                    Your Name{' '}
                                    <span
                                        className="text-emerald-400"
                                        aria-hidden="true"
                                    >
                                        *
                                    </span>
                                </label>
                                <input
                                    ref={nameInputRef}
                                    id="trial-name"
                                    name="name"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g. Maria Santos"
                                    className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2 text-base text-slate-50 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 focus:outline-none sm:text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label
                                    htmlFor="trial-email"
                                    className="block text-sm font-medium text-slate-200"
                                >
                                    Work Email{' '}
                                    <span
                                        className="text-emerald-400"
                                        aria-hidden="true"
                                    >
                                        *
                                    </span>
                                </label>
                                <input
                                    id="trial-email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@yourbusiness.ph"
                                    className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2 text-base text-slate-50 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 focus:outline-none sm:text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label
                                    htmlFor="trial-business"
                                    className="block text-sm font-medium text-slate-200"
                                >
                                    Business / Clinic Name{' '}
                                    <span
                                        className="text-emerald-400"
                                        aria-hidden="true"
                                    >
                                        *
                                    </span>
                                </label>
                                <input
                                    id="trial-business"
                                    name="business_name"
                                    type="text"
                                    required
                                    autoComplete="organization"
                                    value={businessName}
                                    onChange={(e) =>
                                        setBusinessName(e.target.value)
                                    }
                                    placeholder="e.g. Tala Salon & Spa"
                                    className="min-h-11 w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2 text-base text-slate-50 placeholder:text-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 focus:outline-none sm:text-sm"
                                />
                            </div>

                            {/* Hidden metadata & spam honeypot */}
                            <input type="hidden" name="source" value={source} />
                            <input type="hidden" name="plan" value={plan} />
                            <input
                                type="checkbox"
                                name="botcheck"
                                checked={botcheck}
                                onChange={(e) => setBotcheck(e.target.checked)}
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                                className="sr-only"
                            />

                            {submitState === 'error' && (
                                <div
                                    role="alert"
                                    className="space-y-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-100"
                                >
                                    <div className="flex items-start gap-2">
                                        <AlertCircle
                                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                                            aria-hidden="true"
                                        />
                                        <p className="leading-relaxed">
                                            {errorMessage}
                                        </p>
                                    </div>
                                    <a
                                        href={fallbackMailto}
                                        className="inline-flex items-center gap-1.5 font-medium text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
                                    >
                                        <Mail
                                            className="h-3.5 w-3.5"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            Email {siteConfig.supportEmail}{' '}
                                            instead
                                        </span>
                                    </a>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={submitState === 'submitting'}
                                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm shadow-emerald-950/60 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 disabled:cursor-not-allowed disabled:opacity-65"
                            >
                                {submitState === 'submitting' ? (
                                    <>
                                        <Loader2
                                            className="h-4 w-4 animate-spin"
                                            aria-hidden="true"
                                        />
                                        <span>Sending request...</span>
                                    </>
                                ) : (
                                    <>
                                        <Send
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                        <span>Request Free Trial</span>
                                    </>
                                )}
                            </button>

                            <p className="text-center text-[11px] text-slate-400">
                                Prefer email? Reach us at{' '}
                                <a
                                    href={`mailto:${siteConfig.supportEmail}`}
                                    className="text-slate-300 underline-offset-2 hover:text-emerald-300 hover:underline"
                                >
                                    {siteConfig.supportEmail}
                                </a>
                            </p>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
