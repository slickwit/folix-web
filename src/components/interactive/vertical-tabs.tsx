import {
    ArrowUpRight,
    CheckCircle2,
    ChevronRight,
    Lock,
    SlidersHorizontal,
} from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type {
    VerticalPreviewItem,
    VerticalProfile,
} from '../../data/verticals';
import { openTrialRequestModal } from './trial-request-modal';

interface VerticalTabsProps {
    verticals: VerticalProfile[];
}

const TONE_CLASSES: Record<VerticalPreviewItem['tone'], string> = {
    emerald: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
    sky: 'border-sky-500/30 bg-sky-500/15 text-sky-300',
    amber: 'border-amber-500/30 bg-amber-500/15 text-amber-300',
    slate: 'border-slate-700 bg-slate-800/90 text-slate-300',
};

export default function VerticalTabs({ verticals }: VerticalTabsProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [failedImages, setFailedImages] = useState<Record<string, boolean>>(
        {},
    );
    const [indicator, setIndicator] = useState<{
        left: number;
        top: number;
        width: number;
        height: number;
    } | null>(null);
    const tabListRef = useRef<HTMLDivElement>(null);
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const activeVertical = verticals[activeIndex] ?? verticals[0];

    useEffect(() => {
        const updateIndicator = () => {
            const activeTab = tabRefs.current[activeIndex];
            if (!activeTab) {
                return;
            }
            setIndicator({
                left: activeTab.offsetLeft,
                top: activeTab.offsetTop,
                width: activeTab.offsetWidth,
                height: activeTab.offsetHeight,
            });
        };

        updateIndicator();

        const listEl = tabListRef.current;
        if (!listEl || typeof ResizeObserver === 'undefined') {
            return;
        }

        const observer = new ResizeObserver(updateIndicator);
        observer.observe(listEl);

        return () => observer.disconnect();
    }, [activeIndex]);

    const activateAndFocus = (nextIndex: number) => {
        const clamped =
            ((nextIndex % verticals.length) + verticals.length) %
            verticals.length;
        setActiveIndex(clamped);
        tabRefs.current[clamped]?.focus();
    };

    const handleTabKeyDown = (
        event: KeyboardEvent<HTMLButtonElement>,
        index: number,
    ) => {
        switch (event.key) {
            case 'ArrowRight':
            case 'ArrowDown':
                event.preventDefault();
                activateAndFocus(index + 1);
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
                event.preventDefault();
                activateAndFocus(index - 1);
                break;
            case 'Home':
                event.preventDefault();
                activateAndFocus(0);
                break;
            case 'End':
                event.preventDefault();
                activateAndFocus(verticals.length - 1);
                break;
            default:
                break;
        }
    };

    if (!activeVertical) {
        return null;
    }

    const showScreenshot =
        Boolean(activeVertical.preview.screenshotSrc) &&
        !failedImages[activeVertical.id];

    return (
        <div className="space-y-6">
            <div
                ref={tabListRef}
                role="tablist"
                aria-label="Service business verticals"
                className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-wrap"
            >
                {indicator && (
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 rounded-lg border border-emerald-500/60 bg-emerald-500/15 shadow-sm shadow-emerald-950/50 transition-[transform,width,height] duration-300 ease-out motion-reduce:transition-none"
                        style={{
                            width: `${indicator.width}px`,
                            height: `${indicator.height}px`,
                            transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
                        }}
                    />
                )}
                {verticals.map((vertical, index) => {
                    const isActive = index === activeIndex;
                    return (
                        <button
                            key={vertical.id}
                            ref={(el) => {
                                tabRefs.current[index] = el;
                            }}
                            type="button"
                            role="tab"
                            id={`vertical-tab-${vertical.id}`}
                            aria-selected={isActive}
                            aria-controls={`vertical-panel-${vertical.id}`}
                            tabIndex={isActive ? 0 : -1}
                            onClick={() => setActiveIndex(index)}
                            onKeyDown={(event) =>
                                handleTabKeyDown(event, index)
                            }
                            className={[
                                'relative z-10 min-h-11 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors sm:text-sm lg:text-center',
                                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
                                isActive
                                    ? indicator
                                        ? 'border-transparent bg-transparent text-emerald-300'
                                        : 'border-emerald-500/60 bg-emerald-500/15 text-emerald-300 shadow-sm shadow-emerald-950/50'
                                    : 'border-slate-800 bg-slate-900/75 text-slate-300 hover:border-slate-700 hover:bg-slate-900 hover:text-slate-100',
                            ].join(' ')}
                        >
                            <span className="block truncate">
                                {vertical.shortName}
                            </span>
                        </button>
                    );
                })}
            </div>

            <div
                role="tabpanel"
                id={`vertical-panel-${activeVertical.id}`}
                aria-labelledby={`vertical-tab-${activeVertical.id}`}
                tabIndex={0}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:p-6 lg:p-8"
            >
                <div
                    key={activeVertical.id}
                    className="folix-panel-enter grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
                >
                    <div className="min-w-0 space-y-6 lg:col-span-6">
                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                                    {activeVertical.presetBadge}
                                </span>
                                <span className="text-xs text-slate-400">
                                    {activeVertical.setupPreset.name}
                                </span>
                            </div>

                            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-50">
                                {activeVertical.name}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                                {activeVertical.summary}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-800 bg-[#0b1120] p-4">
                            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                                <SlidersHorizontal
                                    className="h-3.5 w-3.5 text-emerald-400"
                                    aria-hidden="true"
                                />
                                <span>Starter /setup preset preview</span>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-200">
                                <span className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-medium">
                                    {
                                        activeVertical.terminologyPreview
                                            .organization
                                    }
                                </span>
                                <ChevronRight
                                    className="h-3.5 w-3.5 text-slate-500"
                                    aria-hidden="true"
                                />
                                <span className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-medium">
                                    {activeVertical.terminologyPreview.client}
                                </span>
                                <ChevronRight
                                    className="h-3.5 w-3.5 text-slate-500"
                                    aria-hidden="true"
                                />
                                <span className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-medium">
                                    {activeVertical.terminologyPreview.record}
                                </span>
                            </div>

                            <div className="mt-3 flex flex-wrap gap-1.5">
                                {activeVertical.setupPreset.catalogSample.map(
                                    (entry) => (
                                        <span
                                            key={entry}
                                            className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-1 font-mono text-[11px] text-slate-300 tabular-nums"
                                        >
                                            {entry}
                                        </span>
                                    ),
                                )}
                            </div>

                            <p className="mt-2.5 text-xs text-slate-400">
                                Default payment methods:{' '}
                                <span className="text-slate-300">
                                    {activeVertical.setupPreset.defaultPayments}
                                </span>
                            </p>
                        </div>

                        <ul className="space-y-3.5">
                            {activeVertical.dailyWorkflows.map((workflow) => (
                                <li
                                    key={workflow.title}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2
                                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                                        aria-hidden="true"
                                    />
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-slate-100">
                                            {workflow.title}
                                        </p>
                                        <p className="mt-0.5 text-sm leading-relaxed text-slate-400">
                                            {workflow.detail}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                            <a
                                href={`/for/${activeVertical.slug}`}
                                className="folix-cta-sheen inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm shadow-emerald-950/60 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                            >
                                <span>
                                    Explore Folix for {activeVertical.shortName}
                                </span>
                                <ArrowUpRight
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                            </a>

                            <button
                                type="button"
                                onClick={() =>
                                    openTrialRequestModal({
                                        source: `Vertical Tab - ${activeVertical.shortName}`,
                                        plan: activeVertical.name,
                                    })
                                }
                                className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-slate-700/90 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-slate-600 hover:bg-slate-800/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                            >
                                Try this preset free
                            </button>
                        </div>
                    </div>

                    <div className="min-w-0 lg:col-span-6">
                        <figure className="w-full">
                            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/95 shadow-2xl shadow-black/50">
                                <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-[#0b1120] px-3.5 py-2.5 sm:px-4">
                                    <div
                                        className="flex items-center gap-1.5"
                                        aria-hidden="true"
                                    >
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                                    </div>

                                    <div className="flex min-w-0 flex-1 items-center justify-center sm:max-w-xs">
                                        <div className="flex min-w-0 max-w-full items-center gap-1.5 truncate rounded-md border border-slate-800/90 bg-slate-900/90 px-2.5 py-1 text-xs text-slate-400">
                                            <Lock
                                                className="h-3 w-3 shrink-0 text-emerald-400"
                                                aria-hidden="true"
                                            />
                                            <span className="truncate font-mono text-[11px] text-slate-300">
                                                {activeVertical.preview.urlPath}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="hidden items-center gap-1.5 sm:flex">
                                        <span
                                            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                                            aria-hidden="true"
                                        />
                                        <span className="text-[11px] font-medium text-slate-400">
                                            Asia/Manila · PHT
                                        </span>
                                    </div>
                                </div>

                                <div className="bg-[#090d16]">
                                    {showScreenshot ? (
                                        <img
                                            src={
                                                activeVertical.preview
                                                    .screenshotSrc
                                            }
                                            alt={`${activeVertical.name} workspace preview in Folix Desk`}
                                            width={960}
                                            height={640}
                                            loading="lazy"
                                            decoding="async"
                                            className="block h-auto w-full object-cover"
                                            onError={() =>
                                                setFailedImages((prev) => ({
                                                    ...prev,
                                                    [activeVertical.id]: true,
                                                }))
                                            }
                                        />
                                    ) : (
                                        <div className="space-y-4 p-4 sm:p-5">
                                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 pb-3">
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-semibold text-slate-100">
                                                        {
                                                            activeVertical
                                                                .preview
                                                                .workspaceTitle
                                                        }
                                                    </p>
                                                    <p className="text-xs text-slate-400">
                                                        Live preset workspace
                                                        preview
                                                    </p>
                                                </div>
                                                <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                                                    {
                                                        activeVertical.preview
                                                            .badge
                                                    }
                                                </span>
                                            </div>

                                            <div className="rounded-lg border border-slate-800/90 bg-[#0b1120] px-3 py-2.5 text-xs text-slate-300">
                                                {
                                                    activeVertical.preview
                                                        .highlightBanner
                                                }
                                            </div>

                                            <div className="space-y-2.5">
                                                {activeVertical.preview.items.map(
                                                    (item) => (
                                                        <div
                                                            key={item.primary}
                                                            className="flex flex-col justify-between gap-2 rounded-lg border border-slate-800/90 bg-slate-900/80 p-3 sm:flex-row sm:items-center"
                                                        >
                                                            <div className="min-w-0">
                                                                <p className="truncate text-sm font-medium text-slate-100">
                                                                    {
                                                                        item.primary
                                                                    }
                                                                </p>
                                                                <p className="mt-0.5 text-xs text-slate-400">
                                                                    {
                                                                        item.secondary
                                                                    }
                                                                </p>
                                                            </div>
                                                            <span
                                                                className={[
                                                                    'inline-flex w-fit shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
                                                                    TONE_CLASSES[
                                                                        item
                                                                            .tone
                                                                    ],
                                                                ].join(' ')}
                                                            >
                                                                {item.status}
                                                            </span>
                                                        </div>
                                                    ),
                                                )}
                                            </div>

                                            <div className="border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                                                Payments focus:{' '}
                                                <span className="text-slate-300">
                                                    {
                                                        activeVertical.paymentFocus
                                                    }
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <figcaption className="mt-2.5 text-xs text-slate-400">
                                Representative workspace view for{' '}
                                {activeVertical.name}. All labels and intake
                                questions remain editable after setup.
                            </figcaption>
                        </figure>
                    </div>
                </div>
            </div>
        </div>
    );
}
