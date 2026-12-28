import {
    AlertCircle,
    ArrowRight,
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

interface TurnstileRenderOptions {
    sitekey: string;
    theme?: 'light' | 'dark' | 'auto';
    size?: 'normal' | 'compact' | 'flexible';
    callback?: (token: string) => void;
    'expired-callback'?: () => void;
    'error-callback'?: () => void;
}

interface TurnstileApi {
    render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
    reset: (widgetId?: string) => void;
    remove: (widgetId?: string) => void;
}

declare global {
    interface Window {
        turnstile?: TurnstileApi;
    }
}

const TURNSTILE_SCRIPT_SRC =
    'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let turnstileScriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
    if (typeof window === 'undefined') {
        return Promise.reject(new Error('Window is not available.'));
    }

    if (window.turnstile) {
        return Promise.resolve();
    }

    if (turnstileScriptPromise) {
        return turnstileScriptPromise;
    }

    turnstileScriptPromise = new Promise<void>((resolve, reject) => {
        const existing = document.querySelector<HTMLScriptElement>(
            `script[src="${TURNSTILE_SCRIPT_SRC}"]`,
        );

        if (existing) {
            existing.addEventListener('load', () => resolve(), { once: true });
            existing.addEventListener(
                'error',
                () => {
                    turnstileScriptPromise = null;
                    reject(new Error('Failed to load verification widget.'));
                },
                { once: true },
            );
            return;
        }

        const script = document.createElement('script');
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.addEventListener('load', () => resolve(), { once: true });
        script.addEventListener(
            'error',
            () => {
                turnstileScriptPromise = null;
                script.remove();
                reject(new Error('Failed to load verification widget.'));
            },
            { once: true },
        );
        document.head.appendChild(script);
    });

    return turnstileScriptPromise;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

type FieldErrors = {
    name?: string;
    email?: string;
    business_name?: string;
    turnstile_token?: string;
};

interface TrialApiResponse {
    message?: string;
    email?: string;
    expires_in_hours?: number;
    login_url?: string;
    errors?: Record<string, string[] | undefined>;
}

export default function TrialRequestModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [source, setSource] = useState('Website CTA');
    const [plan, setPlan] = useState('');

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [businessName, setBusinessName] = useState('');

    const [submitState, setSubmitState] = useState<SubmitState>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [loginUrl, setLoginUrl] = useState<string | null>(null);
    const [isNetworkError, setIsNetworkError] = useState(false);

    const [confirmedEmail, setConfirmedEmail] = useState('');
    const [expiresInHours, setExpiresInHours] = useState(24);

    const [turnstileToken, setTurnstileToken] = useState('');
    const [turnstileStatus, setTurnstileStatus] = useState<
        'idle' | 'loading' | 'ready' | 'error'
    >('idle');

    const nameInputRef = useRef<HTMLInputElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);
    const turnstileContainerRef = useRef<HTMLDivElement>(null);
    const turnstileWidgetIdRef = useRef<string | null>(null);

    const hasTurnstileSiteKey = Boolean(siteConfig.turnstileSiteKey);

    const resetTurnstile = () => {
        setTurnstileToken('');
        if (turnstileWidgetIdRef.current && window.turnstile) {
            try {
                window.turnstile.reset(turnstileWidgetIdRef.current);
            } catch {
                // Ignore widget reset failures if the element is unmounting.
            }
        }
    };

    const openWith = (detail?: TrialModalDetail) => {
        if (document.activeElement instanceof HTMLElement) {
            previousFocusRef.current = document.activeElement;
        }
        setSource(detail?.source?.trim() || 'Website CTA');
        setPlan(detail?.plan?.trim() || '');
        setSubmitState('idle');
        setErrorMessage('');
        setFieldErrors({});
        setLoginUrl(null);
        setIsNetworkError(false);
        setTurnstileToken('');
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

    useEffect(() => {
        if (!isOpen || submitState === 'success' || !hasTurnstileSiteKey) {
            return;
        }

        let cancelled = false;
        setTurnstileStatus('loading');
        setTurnstileToken('');

        loadTurnstileScript()
            .then(() => {
                if (
                    cancelled ||
                    !turnstileContainerRef.current ||
                    !window.turnstile
                ) {
                    return;
                }

                turnstileContainerRef.current.innerHTML = '';

                const widgetId = window.turnstile.render(
                    turnstileContainerRef.current,
                    {
                        sitekey: siteConfig.turnstileSiteKey,
                        theme: 'dark',
                        size: 'flexible',
                        callback: (token: string) => {
                            if (!cancelled) {
                                setTurnstileToken(token);
                                setTurnstileStatus('ready');
                                setFieldErrors((prev) => ({
                                    ...prev,
                                    turnstile_token: undefined,
                                }));
                            }
                        },
                        'expired-callback': () => {
                            if (!cancelled) {
                                setTurnstileToken('');
                            }
                        },
                        'error-callback': () => {
                            if (!cancelled) {
                                setTurnstileToken('');
                                setTurnstileStatus('error');
                            }
                        },
                    },
                );

                turnstileWidgetIdRef.current = widgetId;
                setTurnstileStatus('ready');
            })
            .catch(() => {
                if (!cancelled) {
                    setTurnstileToken('');
                    setTurnstileStatus('error');
                }
            });

        return () => {
            cancelled = true;
            if (turnstileWidgetIdRef.current && window.turnstile) {
                try {
                    window.turnstile.remove(turnstileWidgetIdRef.current);
                } catch {
                    // Ignore removal failures if the widget was already detached.
                }
            }
            turnstileWidgetIdRef.current = null;
            setTurnstileToken('');
        };
    }, [isOpen, submitState, hasTurnstileSiteKey]);

    const fallbackMailto = (() => {
        const subject = `Folix Free Trial Request — ${businessName.trim() || 'New Business'}`;
        const lines = [
            `Name: ${name.trim()}`,
            `Email: ${email.trim()}`,
            `Business Name: ${businessName.trim()}`,
            `Source: ${source}`,
            plan ? `Plan / Interest: ${plan}` : null,
        ].filter(Boolean);
        return `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    })();

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedBusiness = businessName.trim();

        setErrorMessage('');
        setFieldErrors({});
        setLoginUrl(null);
        setIsNetworkError(false);

        const localErrors: FieldErrors = {};
        if (!trimmedName) {
            localErrors.name = 'Please enter your name.';
        }
        if (!trimmedEmail) {
            localErrors.email = 'Please enter your email address.';
        }
        if (!trimmedBusiness) {
            localErrors.business_name = 'Please enter your business name.';
        }
        if (!hasTurnstileSiteKey || !turnstileToken) {
            localErrors.turnstile_token =
                'Please complete the human verification check first.';
        }

        if (Object.keys(localErrors).length > 0) {
            setFieldErrors(localErrors);
            setSubmitState('error');
            setErrorMessage(
                localErrors.turnstile_token &&
                    Object.keys(localErrors).length === 1
                    ? localErrors.turnstile_token
                    : 'Please review the highlighted fields below.',
            );
            return;
        }

        setSubmitState('submitting');

        try {
            const response = await fetch(
                `${siteConfig.apiBaseUrl}/api/v1/public/trial-requests`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                    },
                    body: JSON.stringify({
                        name: trimmedName,
                        email: trimmedEmail,
                        business_name: trimmedBusiness,
                        turnstile_token: turnstileToken,
                        source: source || null,
                        plan: plan || null,
                    }),
                },
            );

            let data: TrialApiResponse = {};
            try {
                data = (await response.json()) as TrialApiResponse;
            } catch {
                data = {};
            }

            if (response.ok) {
                setConfirmedEmail(data.email || trimmedEmail);
                setExpiresInHours(
                    typeof data.expires_in_hours === 'number' &&
                        data.expires_in_hours > 0
                        ? data.expires_in_hours
                        : 24,
                );
                setSubmitState('success');
                return;
            }

            resetTurnstile();
            setSubmitState('error');

            if (response.status === 429) {
                setErrorMessage(
                    'Too many trial requests right now. Please wait a few minutes and try again.',
                );
                return;
            }

            if (response.status === 422) {
                if (data.login_url) {
                    setLoginUrl(data.login_url);
                    setErrorMessage(
                        data.message ||
                            'An account with this email already exists. Sign in to access your workspace.',
                    );
                    return;
                }

                const parsedFieldErrors: FieldErrors = {
                    name: data.errors?.name?.[0],
                    email: data.errors?.email?.[0],
                    business_name: data.errors?.business_name?.[0],
                    turnstile_token: data.errors?.turnstile_token?.[0],
                };
                setFieldErrors(parsedFieldErrors);
                setErrorMessage(
                    data.message || 'Please check your details and try again.',
                );
                return;
            }

            setIsNetworkError(true);
            setErrorMessage(
                data.message ||
                    'Could not submit your request right now. Please try again in a moment.',
            );
        } catch {
            resetTurnstile();
            setSubmitState('error');
            setIsNetworkError(true);
            setErrorMessage(
                'Network error while sending your request. Please check your connection and try again, or email us directly.',
            );
        }
    };

    if (!isOpen) {
        return null;
    }

    const inputClassName = (hasError: boolean) =>
        `min-h-11 w-full rounded-lg border bg-slate-950/70 px-3.5 py-2 text-base text-slate-50 placeholder:text-slate-500 focus:ring-2 focus:outline-none sm:text-sm ${
            hasError
                ? 'border-amber-500/70 focus:border-amber-400 focus:ring-amber-500/30'
                : 'border-slate-700 focus:border-emerald-500 focus:ring-emerald-500/30'
        }`;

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
                className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-700/90 bg-[#0d1424] p-6 text-slate-50 shadow-2xl shadow-black/60 sm:p-7"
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
                                Check your email!
                            </h2>
                            <p
                                id="trial-modal-description"
                                className="text-sm leading-relaxed text-slate-300"
                            >
                                We sent your{' '}
                                <strong className="font-semibold text-slate-100">
                                    &ldquo;Set Password &amp; Launch
                                    Workspace&rdquo;
                                </strong>{' '}
                                activation link to{' '}
                                <strong className="font-semibold text-emerald-300">
                                    {confirmedEmail}
                                </strong>
                                . It stays valid for {expiresInHours} hours.
                            </p>
                        </div>
                        <div className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-3.5 text-left text-xs leading-relaxed text-slate-300">
                            <p>
                                Don&apos;t see it after a minute? Check your
                                spam or promotions folder.
                            </p>
                            <p className="mt-1.5 text-slate-400">
                                You can also reply directly to that email if
                                you&apos;d like help setting up services,
                                inventory, or anything specific for your
                                business.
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
                                Start your free trial
                            </h2>
                            <p
                                id="trial-modal-description"
                                className="mt-1.5 text-sm leading-relaxed text-slate-400"
                            >
                                Enter your details and we&apos;ll email you a
                                link to set your password and launch your
                                workspace. No credit card required.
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
                                    aria-invalid={Boolean(fieldErrors.name)}
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        if (fieldErrors.name) {
                                            setFieldErrors((prev) => ({
                                                ...prev,
                                                name: undefined,
                                            }));
                                        }
                                    }}
                                    placeholder="e.g. Maria Santos"
                                    className={inputClassName(
                                        Boolean(fieldErrors.name),
                                    )}
                                />
                                {fieldErrors.name && (
                                    <p className="text-xs text-amber-300">
                                        {fieldErrors.name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <label
                                    htmlFor="trial-email"
                                    className="block text-sm font-medium text-slate-200"
                                >
                                    Work / Personal Email{' '}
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
                                    aria-invalid={Boolean(fieldErrors.email)}
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (fieldErrors.email) {
                                            setFieldErrors((prev) => ({
                                                ...prev,
                                                email: undefined,
                                            }));
                                        }
                                    }}
                                    placeholder="you@yourbusiness.ph"
                                    className={inputClassName(
                                        Boolean(fieldErrors.email),
                                    )}
                                />
                                {fieldErrors.email && (
                                    <p className="text-xs text-amber-300">
                                        {fieldErrors.email}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <label
                                    htmlFor="trial-business"
                                    className="block text-sm font-medium text-slate-200"
                                >
                                    Business Name{' '}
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
                                    aria-invalid={Boolean(
                                        fieldErrors.business_name,
                                    )}
                                    value={businessName}
                                    onChange={(e) => {
                                        setBusinessName(e.target.value);
                                        if (fieldErrors.business_name) {
                                            setFieldErrors((prev) => ({
                                                ...prev,
                                                business_name: undefined,
                                            }));
                                        }
                                    }}
                                    placeholder="e.g. Luxe Hair Studio, PawCare Vet, Bright Dental"
                                    className={inputClassName(
                                        Boolean(fieldErrors.business_name),
                                    )}
                                />
                                {fieldErrors.business_name && (
                                    <p className="text-xs text-amber-300">
                                        {fieldErrors.business_name}
                                    </p>
                                )}
                            </div>

                            <input type="hidden" name="source" value={source} />
                            <input type="hidden" name="plan" value={plan} />

                            <div className="space-y-1.5">
                                {hasTurnstileSiteKey ? (
                                    <div className="min-h-[65px] w-full">
                                        <div
                                            ref={turnstileContainerRef}
                                            className="w-full"
                                        />
                                        {turnstileStatus === 'loading' && (
                                            <p className="flex items-center justify-center gap-2 py-3 text-xs text-slate-400">
                                                <Loader2
                                                    className="h-3.5 w-3.5 animate-spin"
                                                    aria-hidden="true"
                                                />
                                                <span>
                                                    Loading human verification…
                                                </span>
                                            </p>
                                        )}
                                        {turnstileStatus === 'error' && (
                                            <p className="py-2 text-center text-xs text-amber-300">
                                                Could not load verification
                                                widget. Please disable content
                                                blockers or reload the page.
                                            </p>
                                        )}
                                    </div>
                                ) : (
                                    <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-100">
                                        {import.meta.env.DEV ? (
                                            <p>
                                                Set{' '}
                                                <code className="rounded bg-slate-950/70 px-1 py-0.5 text-amber-200">
                                                    PUBLIC_TURNSTILE_SITE_KEY
                                                </code>{' '}
                                                in your local{' '}
                                                <code className="rounded bg-slate-950/70 px-1 py-0.5 text-amber-200">
                                                    .env
                                                </code>{' '}
                                                (test key:{' '}
                                                <code className="rounded bg-slate-950/70 px-1 py-0.5 text-amber-200">
                                                    1x00000000000000000000AA
                                                </code>
                                                ) to enable trial submission.
                                            </p>
                                        ) : (
                                            <p>
                                                Online signup verification is
                                                temporarily unavailable. Please
                                                email{' '}
                                                <a
                                                    href={fallbackMailto}
                                                    className="font-medium text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
                                                >
                                                    {siteConfig.supportEmail}
                                                </a>{' '}
                                                to start your trial.
                                            </p>
                                        )}
                                    </div>
                                )}
                                {fieldErrors.turnstile_token && (
                                    <p className="text-xs text-amber-300">
                                        {fieldErrors.turnstile_token}
                                    </p>
                                )}
                            </div>

                            {submitState === 'error' && errorMessage && (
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
                                    {loginUrl && (
                                        <a
                                            href={loginUrl}
                                            className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
                                        >
                                            <span>Sign in to Folix</span>
                                            <ArrowRight
                                                className="h-3.5 w-3.5"
                                                aria-hidden="true"
                                            />
                                        </a>
                                    )}
                                    {isNetworkError && (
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
                                    )}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={
                                    submitState === 'submitting' ||
                                    !hasTurnstileSiteKey ||
                                    !turnstileToken
                                }
                                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm shadow-emerald-950/60 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitState === 'submitting' ? (
                                    <>
                                        <Loader2
                                            className="h-4 w-4 animate-spin"
                                            aria-hidden="true"
                                        />
                                        <span>Sending activation link...</span>
                                    </>
                                ) : (
                                    <>
                                        <Send
                                            className="h-4 w-4"
                                            aria-hidden="true"
                                        />
                                        <span>Send Activation Link</span>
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
