const rawSiteUrl = import.meta.env.PUBLIC_SITE_URL as string | undefined;
const rawAppUrl = import.meta.env.PUBLIC_APP_URL as string | undefined;
const rawSiteDomain = import.meta.env.PUBLIC_SITE_DOMAIN as string | undefined;
const rawSupportEmail = import.meta.env.PUBLIC_SUPPORT_EMAIL as
    string | undefined;
const rawHelloEmail = import.meta.env.PUBLIC_HELLO_EMAIL as string | undefined;
const rawWeb3FormsKey = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY as
    string | undefined;

const trimTrailingSlash = (url: string): string => url.replace(/\/+$/, '');

export const domain = rawSiteDomain?.trim() || 'YOUR_FINAL_DOMAIN';
export const supportEmail = rawSupportEmail?.trim() || `support@${domain}`;
export const helloEmail = rawHelloEmail?.trim() || `hello@${domain}`;
export const web3formsKey = rawWeb3FormsKey?.trim() || '';

export const siteUrl = trimTrailingSlash(
    rawSiteUrl ||
        (rawSiteDomain
            ? `https://${rawSiteDomain.trim()}`
            : 'https://folix.com'),
);
export const appBaseUrl = trimTrailingSlash(
    rawAppUrl || 'https://app.folix.com',
);

export interface NavItem {
    label: string;
    href: string;
}

export const siteConfig = {
    brandName: 'Folix',
    name: 'Folix',
    domain,
    supportEmail,
    helloEmail,
    web3formsKey,
    tagline:
        'Front-desk & counter system for Philippine appointment and service businesses',
    description:
        'Manage QR intake, scheduled and walk-in queues, service records, retail inventory, counter checkout slips, and offline desktop operations built for Philippine clinics, salons, spas, vet shops, optical stores, and appointment businesses.',
    siteUrl,
    appBaseUrl,
    loginUrl: `${appBaseUrl}/login`,
    registerUrl: `${appBaseUrl}/register`,
    trialDays: 30,
    locale: 'en_PH',
    currency: 'PHP',
    timezone: 'Asia/Manila',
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
