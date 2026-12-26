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
        'Clinic and appointment operations built for Philippine front desks',
    description:
        'Manage QR patient intake with RA 10173 consent signatures, scheduled and walk-in queues, treatment records, Cash/GCash collections, and HMO receivables in one multi-tenant workspace.',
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
        phoneDisplay: '+63 (02) 8555 0194',
        phoneHref: 'tel:+63285550194',
        mobileDisplay: '+63 917 555 0194',
        location: 'Metro Manila, Philippines',
        supportHours: 'Monday – Saturday, 8:00 AM to 6:00 PM PHT',
    },
    navigation: [
        { label: 'How It Works', href: '/#problem-solution' },
        { label: 'Features', href: '/#features' },
        { label: 'Clinics & Verticals', href: '/#verticals' },
        { label: 'Pricing', href: '/#pricing' },
        { label: 'FAQ', href: '/#faq' },
    ] satisfies NavItem[],
} as const;

export type SiteConfig = typeof siteConfig;
