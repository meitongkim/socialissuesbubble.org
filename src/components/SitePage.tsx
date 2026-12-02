'use client';

import { PageView } from '../legacy/site';
import type { Route } from '../lib/routes';

/** Renders the page for a route with the SIB° design system. Used by every route in src/app. */
export default function SitePage({ route }: { route: Route }) {
  return <PageView route={route} />;
}
