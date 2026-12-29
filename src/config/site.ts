const rawSiteUrl = import.meta.env.PUBLIC_SITE_URL as string | undefined;
const rawAppUrl = import.meta.env.PUBLIC_APP_URL as string | undefined;
const rawApiBaseUrl = import.meta.env.PUBLIC_API_BASE_URL as string | undefined;
const rawSiteDomain = import.meta.env.PUBLIC_SITE_DOMAIN as string | undefined;
const rawSupportEmail = import.meta.env.PUBLIC_SUPPORT_EMAIL as
    string | undefined;
const rawHelloEmail = import.meta.env.PUBLIC_HELLO_EMAIL as string | undefined;
const rawTurnstileSiteKey = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY as
    string | undefined;

const trimTrailingSlash = (url: string): string => url.replace(/\/+$/, '');

export const domain = rawSiteDomain?.trim() || 'folixdesk.com';
export const supportEmail =
    rawSupportEmail?.trim() || `kennethryandy@${domain}`;
export const helloEmail = rawHelloEmail?.trim() || `kennethryandy@${domain}`;

export const siteUrl = trimTrailingSlash(
    rawSiteUrl?.trim() ||
        (rawSiteDomain?.trim()
            ? `https://${rawSiteDomain.trim()}`
            : 'https://folixdesk.com'),
);
export const appUrl = trimTrailingSlash(
    rawAppUrl?.trim() || 'https://app.folixdesk.com',
);
export const appBaseUrl = appUrl;
export const apiBaseUrl = trimTrailingSlash(rawApiBaseUrl?.trim() || appUrl);
export const turnstileSiteKey = rawTurnstileSiteKey?.trim() || '';

export interface NavItem {
    label: string;
    href: string;
}

export const siteConfig = {
    brandName: 'Folix',
    name: 'Folix',
    seoName: 'Folix Desk',
    ownerEmail: 'kennethryandy@folixdesk.com',
    domain,
    supportEmail,
    helloEmail,
    siteUrl,
    appUrl,
    appBaseUrl,
    apiBaseUrl,
    turnstileSiteKey,
    tagline:
        'Front-desk & counter system for Philippine appointment and service businesses',
    description:
        'Manage appointments, shareable online booking links for Facebook & Messenger, QR intake, service records, retail counter checkout slips, and offline desktop operations built for Philippine appointment and service businesses—including salons, spas, optical shops, dental, aesthetic, and vet practices.',
    loginUrl: `${appUrl}/login`,
    registerUrl: `${appUrl}/register`,
    trialDays: 30,
    locale: 'en_PH',
    currency: 'PHP',
    timezone: 'Asia/Manila',
    defaultOgImage: '/og-image-v2.png',
    defaultOgImageAlt:
        'Folix Desk — Appointments and online booking software for Philippine service businesses',
    contact: {
        supportEmail,
        salesEmail: helloEmail,
        supportLabel:
            'Support for Philippine appointment and service businesses',
        supportHours: 'Monday – Saturday, 8:00 AM to 6:00 PM PHT',
    },
    navigation: [
        { label: 'Pricing', href: '/#pricing' },
        { label: 'How It Works', href: '/#problem-solution' },
        { label: 'Industries', href: '/#verticals' },
        { label: 'Features', href: '/#features' },
        { label: 'FAQ', href: '/#faq' },
    ] satisfies NavItem[],
} as const;

export type SiteConfig = typeof siteConfig;
