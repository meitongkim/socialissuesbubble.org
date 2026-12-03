'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';
import { Shell } from '../legacy/site';
import { setNavigator } from '../lib/links';
import { hashNameToPath, pathToRoute } from '../lib/routes';

type DocWithVT = Document & { startViewTransition?: (cb: () => Promise<void> | void) => unknown };

/**
 * Header, footer, search and cursor around every page, plus the client-side
 * behaviour the prototype had: instant in-site navigation with the bubble
 * view transition, focus moved to the page on navigation, and redirects for
 * old `/#about`-style links.
 */
export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const route = pathToRoute(pathname) ?? { page: 'not-found' as const };
  const pending = useRef<(() => void) | null>(null);
  const first = useRef(true);

  // Marks the first load as done, so the homepage intro only plays on full page loads.
  useEffect(() => { window.__sibHydrated = true; }, []);

  // Old hash links (socialissuesbubble.org/#about) go to their new URL.
  useEffect(() => {
    if (pathname !== '/' || !location.hash) return;
    const to = hashNameToPath(decodeURIComponent(location.hash.slice(1)));
    if (to && to !== '/') router.replace(to);
  }, [pathname, router]);

  // Navigate inside the site without a full reload, using the view transition where supported.
  useEffect(() => {
    const go = (href: string) => {
      const doc = document as DocWithVT;
      const calm = false; // motion plays for every visitor (owner's decision, Dec 2026)
      if (!doc.startViewTransition || calm) { router.push(href); return; }
      doc.startViewTransition(() => new Promise<void>((resolve) => {
        const done = () => { pending.current = null; resolve(); };
        pending.current = done;
        router.push(href);
        setTimeout(() => { if (pending.current === done) done(); }, 1200);
      }));
    };
    setNavigator(go);
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || a.target && a.target !== '_self' || a.hasAttribute('download')) return;
      const raw = a.getAttribute('href');
      if (!raw || raw.charAt(0) === '#') return; // in-page anchors: let the browser scroll
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      e.preventDefault();
      go(url.pathname + url.search + url.hash);
    }
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('click', onClick); setNavigator(null); };
  }, [router]);

  // After each navigation: finish the transition and move focus to the new page.
  useEffect(() => {
    pending.current?.();
    if (first.current) { first.current = false; return; }
    if (location.hash) return;
    const main = document.getElementById('main');
    main?.focus({ preventScroll: true });
  }, [pathname]);

  return <Shell route={route}>{children}</Shell>;
}
