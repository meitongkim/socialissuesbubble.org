import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';

// Self-hosted brand fonts (no request to Google at runtime).
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/400-italic.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';

import '../styles/sib.css';
import '../styles/hero.css';
import '../styles/editorial.css';
import '../styles/base.css';

import SiteShell from '../components/SiteShell';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL } from '../lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} (SIB°)`, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ['Social Issues Bubble', 'SIB', 'youth publication', 'social issues', 'essays', 'research', 'youth voices'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_GB',
    url: '/',
    title: `${SITE_NAME} (SIB°)`,
    description: SITE_DESCRIPTION,
    images: [{ url: '/og/default.png', width: 1200, height: 630, alt: 'Social Issues Bubble (SIB°): social issues don’t exist in isolation.' }],
  },
  twitter: { card: 'summary_large_image', title: `${SITE_NAME} (SIB°)`, description: SITE_DESCRIPTION, images: ['/og/default.png'] },
  robots: { index: true, follow: true },
  formatDetection: { email: false, telephone: false, address: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4F1EA' },
    { media: '(prefers-color-scheme: dark)', color: '#111111' },
  ],
};

// Sets the saved or system theme before first paint, so dark mode never flashes light.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('sib-theme');if(!t){t=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}})();`;

// Decides, before first paint, whether the homepage intro plays: direct visit to "/", first time this
// session, and no reduced-motion preference. See src/components/portal/BubblePortal.tsx.
const PORTAL_SCRIPT = `(function(){try{if(location.pathname!=='/'||location.search.indexOf('search=')>-1)return;if(sessionStorage.getItem('sib-portal'))return;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.documentElement.setAttribute('data-portal','')}catch(e){}})();`;

const ORG_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: 'SIB°',
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  email: 'hello@socialissuesbubble.org',
  sameAs: [SOCIAL.instagram, SOCIAL.tiktok, SOCIAL.substack],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: PORTAL_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
      </head>
      <body>
        <div id="app" style={{ minHeight: '100vh' }}>
          <SiteShell>{children}</SiteShell>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
