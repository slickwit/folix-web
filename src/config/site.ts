const rawSiteUrl = import.meta.env.PUBLIC_SITE_URL as string | undefined;
const rawAppUrl = import.meta.env.PUBLIC_APP_URL as string | undefined;

const trimTrailingSlash = (url: string): string => url.replace(/\/+$/, '');

export const siteUrl = trimTrailingSlash(rawSiteUrl || 'https://folix.com');
export const appBaseUrl = trimTrailingSlash(
    rawAppUrl || 'https://app.folix.com',
);

export interface NavItem {
    label: string;
    href: string;
}

export const siteConfig = {
    name: 'Folix',
    tagline:
        'Front-desk tools for Philippine appointment and service businesses',
    description:
        'Manage QR intake, scheduled and walk-in queues, service records, and daily collections in one workspace built for Philippine appointment and service businesses.',
    siteUrl,
    appBaseUrl,
    loginUrl: `${appBaseUrl}/login`,
    registerUrl: `${appBaseUrl}/register`,
    trialDays: 30,
    locale: 'en_PH',
    currency: 'PHP',
    timezone: 'Asia/Manila',
    contact: {
        supportEmail: 'support@folix.com',
        salesEmail: 'hello@folix.com',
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
