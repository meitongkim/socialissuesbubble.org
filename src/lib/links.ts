/**
 * Glue between the SIB° design-system code and Next.js routing.
 *
 * The design system builds elements with `h(type, props, ...children)` and
 * links with `href: '#about'`. `createElement` below is a drop-in for
 * React.createElement that rewrites those hash names to real URLs, so every
 * component keeps working unchanged.
 */
import * as React from 'react';
import { resolveHref } from './routes';

type AnyProps = Record<string, unknown> | null | undefined;

export function createElement(type: unknown, props?: AnyProps, ...children: unknown[]): React.ReactElement {
  if (props && typeof props.href === 'string' && props.href.charAt(0) === '#') {
    const href = resolveHref(props.href);
    if (href !== props.href) props = { ...props, href };
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (React.createElement as any)(type, props, ...children);
}

let navigator: ((href: string) => void) | null = null;

/** Called by <SiteShell> with the Next.js router, so code outside React can navigate. */
export function setNavigator(fn: ((href: string) => void) | null): void {
  navigator = fn;
}

/** Client-side navigation from plain functions (e.g. a map click). Accepts `#name` or `/path`. */
export function navigate(href: string): void {
  const to = resolveHref(href);
  if (navigator) navigator(to);
  else if (typeof window !== 'undefined') window.location.assign(to);
}
