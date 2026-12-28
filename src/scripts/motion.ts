let cleanupController: AbortController | null = null;
let revealObserver: IntersectionObserver | null = null;
let scrollRafId: number | null = null;

function initNavbarAndScrollProgress(signal: AbortSignal): void {
    const header = document.querySelector<HTMLElement>('[data-site-header]');
    const progressBar = document.querySelector<HTMLElement>(
        '[data-scroll-progress]',
    );

    if (!header && !progressBar) {
        return;
    }

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
    ).matches;

    const update = () => {
        scrollRafId = null;
        const scrollY = window.scrollY;

        if (header) {
            header.dataset.scrolled = scrollY > 24 ? 'true' : 'false';
        }

        if (progressBar && !prefersReducedMotion) {
            const doc = document.documentElement;
            const scrollable = doc.scrollHeight - window.innerHeight;
            const ratio =
                scrollable > 0
                    ? Math.min(1, Math.max(0, scrollY / scrollable))
                    : 0;
            progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }
    };

    const scheduleUpdate = () => {
        if (scrollRafId !== null) {
            return;
        }
        scrollRafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, {
        passive: true,
        signal,
    });
    window.addEventListener('resize', scheduleUpdate, {
        passive: true,
        signal,
    });
}

function initFaqAccordions(signal: AbortSignal): void {
    const triggers =
        document.querySelectorAll<HTMLButtonElement>('[data-faq-trigger]');

    for (const trigger of triggers) {
        trigger.addEventListener(
            'click',
            () => {
                const item = trigger.closest<HTMLElement>('[data-faq-item]');
                if (!item) {
                    return;
                }
                const nextOpen = item.dataset.open !== 'true';
                item.dataset.open = nextOpen ? 'true' : 'false';
                trigger.setAttribute(
                    'aria-expanded',
                    nextOpen ? 'true' : 'false',
                );
            },
            { signal },
        );
    }
}

function initScrollReveals(): void {
    const elements = Array.from(
        document.querySelectorAll<HTMLElement>('[data-reveal]'),
    );
    if (elements.length === 0) {
        return;
    }

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
        for (const el of elements) {
            el.dataset.revealState = 'visible';
        }
        return;
    }

    const viewportFold = window.innerHeight * 0.96;
    const toObserve: HTMLElement[] = [];

    for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportFold) {
            el.dataset.revealState = 'visible';
        } else {
            el.dataset.revealState = 'hidden';
            toObserve.push(el);
        }
    }

    if (toObserve.length === 0) {
        return;
    }

    revealObserver = new IntersectionObserver(
        (entries, observer) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) {
                    continue;
                }
                const target = entry.target as HTMLElement;
                target.dataset.revealState = 'visible';
                observer.unobserve(target);
            }
        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px',
        },
    );

    for (const el of toObserve) {
        revealObserver.observe(el);
    }
}

function initCardSpotlights(signal: AbortSignal): void {
    const supportsHover = window.matchMedia(
        '(hover: hover) and (pointer: fine)',
    ).matches;
    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
    ).matches;

    if (!supportsHover || prefersReducedMotion) {
        return;
    }

    const cards = document.querySelectorAll<HTMLElement>('[data-spotlight]');
    for (const card of cards) {
        card.addEventListener(
            'pointermove',
            (event: PointerEvent) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty(
                    '--spot-x',
                    `${event.clientX - rect.left}px`,
                );
                card.style.setProperty(
                    '--spot-y',
                    `${event.clientY - rect.top}px`,
                );
            },
            { passive: true, signal },
        );
    }
}

function initSiteMotion(): void {
    cleanupController?.abort();
    revealObserver?.disconnect();
    revealObserver = null;
    if (scrollRafId !== null) {
        window.cancelAnimationFrame(scrollRafId);
        scrollRafId = null;
    }

    cleanupController = new AbortController();
    const { signal } = cleanupController;

    initNavbarAndScrollProgress(signal);
    initFaqAccordions(signal);
    initScrollReveals();
    initCardSpotlights(signal);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSiteMotion, {
        once: true,
    });
} else {
    initSiteMotion();
}

document.addEventListener('astro:page-load', initSiteMotion);
