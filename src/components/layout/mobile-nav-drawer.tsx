import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { NavItem } from '../../config/site';
import { openTrialRequestModal } from '../interactive/trial-request-modal';

interface MobileNavDrawerProps {
    navigation: readonly NavItem[];
    loginUrl: string;
    trialDays: number;
}

export default function MobileNavDrawer({
    navigation,
    loginUrl,
    trialDays,
}: MobileNavDrawerProps) {
    const [isOpen, setIsOpen] = useState(false);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                toggleRef.current?.focus();
            }
        };

        const handlePointerDown = (event: MouseEvent) => {
            if (
                containerRef.current &&
                event.target instanceof Node &&
                !containerRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('mousedown', handlePointerDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('mousedown', handlePointerDown);
        };
    }, [isOpen]);

    return (
        <div ref={containerRef} className="lg:hidden">
            <button
                ref={toggleRef}
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 text-slate-200 transition-colors hover:border-slate-700 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                aria-expanded={isOpen}
                aria-controls="mobile-menu-drawer"
                aria-label={
                    isOpen ? 'Close navigation menu' : 'Open navigation menu'
                }
            >
                {isOpen ? (
                    <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                    <Menu className="h-5 w-5" aria-hidden="true" />
                )}
            </button>

            {isOpen && (
                <div
                    id="mobile-menu-drawer"
                    className="absolute inset-x-0 top-full overscroll-contain border-b border-slate-800 bg-slate-950/95 shadow-2xl shadow-black/60 backdrop-blur-md"
                >
                    <nav
                        aria-label="Mobile navigation"
                        className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6"
                    >
                        {navigation.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="flex min-h-11 items-center rounded-lg px-3 py-2.5 text-base font-medium text-slate-200 transition-colors hover:bg-slate-900 hover:text-emerald-400"
                            >
                                {item.label}
                            </a>
                        ))}

                        <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-800/90 pt-4 sm:grid-cols-2">
                            <a
                                href={loginUrl}
                                onClick={() => setIsOpen(false)}
                                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-slate-700/90 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-slate-600 hover:bg-slate-800/90"
                            >
                                Log in to workspace
                            </a>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsOpen(false);
                                    openTrialRequestModal({
                                        source: 'Mobile Navbar CTA',
                                    });
                                }}
                                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm shadow-emerald-950/60 transition-colors hover:bg-emerald-400"
                            >
                                Start {trialDays}-day free trial
                            </button>
                        </div>
                    </nav>
                </div>
            )}
        </div>
    );
}
