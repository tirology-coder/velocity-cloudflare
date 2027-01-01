import { SITE_URL, GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION } from 'astro:env/server';

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  author: string;
  email?: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  socialLinks: string[];
  twitter?: {
    site: string;
    creator: string;
  };
  verification?: {
    google?: string;
    bing?: string;
  };
  /**
   * Branding configuration
   * Logo files: Replace SVGs in src/assets/branding/
   * Favicon: Replace in public/favicon.svg
   */
  /**
   * Theme for visitors who haven't chosen one with the toggle: 'system' follows
   * their operating system, 'light' or 'dark' fixes it.
   */
  defaultTheme?: 'system' | 'light' | 'dark';
  /**
   * Prerender a same-site page in Chromium when a visitor hovers or presses a
   * link to it (speculation rules), so it opens instantly. Off by default:
   * prerendered pages run their scripts before anyone sees them. Google
   * Analytics and Tag Manager wait until the page is shown, but other
   * analytics, ad pixels and call-tracking tags may count a visit that never
   * happened. Check the tags your site loads before turning this on. Astro's
   * hover prefetch stays on either way. Mark a link with data-no-prerender to
   * leave it out.
   */
  speculation?: 'off' | 'prerender';
  branding: {
    /** Logo alt text for accessibility */
    logo: {
      alt: string;
    };
    /** Favicon path (lives in public/) */
    favicon: {
      svg: string;
    };
    /** Theme colors for manifest and browser UI */
    colors: {
      /** Browser toolbar color (hex) */
      themeColor: string;
      /** PWA splash screen background (hex) */
      backgroundColor: string;
    };
  };
}

const siteConfig: SiteConfig = {
  name: 'Velocity',
  description: 'A modern website built with Astro and Tailwind CSS',
  url: SITE_URL || 'https://velocity-cloudflare.tirology.workers.dev',
  // The demo opens in dark mode; visitors can still switch with the toggle
  defaultTheme: 'dark',
  author: 'Velocity',
  // Contact details are intentionally unset in this public demo.
  socialLinks: [],
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
    bing: BING_SITE_VERIFICATION,
  },
  // Branding: Logo files live in src/assets/branding/
  // Replace the SVG files there with your own branding
  branding: {
    logo: {
      alt: 'Velocity',
    },
    favicon: {
      svg: '/favicon.svg',
    },
    colors: {
      themeColor: '#F94C10',
      backgroundColor: '#ffffff',
    },
  },
};

export default siteConfig;
