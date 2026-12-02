'use client';

import { useState } from 'react';
import SIB_DS from '../../legacy/sib-ds';

/**
 * 01. The Bubble Portal: the homepage intro.
 * The SIB° logo sits inside concentric rings; a circular mask then contracts to reveal the
 * homepage, which settles into place (about 2.6 seconds).
 *
 * It is pure CSS animation on server-rendered markup, so it starts with the first paint and
 * always plays in full; nothing in the page's scripts can cut it short. Only the Skip button
 * ends it early. It plays on every full load of the homepage; when a visitor clicks back to
 * Home from another page (client-side navigation) it is not shown.
 */
const Logo = (SIB_DS as unknown as { Logo: (p: Record<string, unknown>) => React.ReactElement }).Logo;

declare global { interface Window { __sibHydrated?: boolean } }

export default function BubblePortal() {
  // True on the first, server-rendered load; false when Home is reached by in-site navigation.
  const [show, setShow] = useState(() => typeof window === 'undefined' || !window.__sibHydrated);
  const [skipping, setSkipping] = useState(false);
  if (!show) return null;
  return (
    <div
      className={'portal' + (skipping ? ' is-skipping' : '')}
      aria-hidden="true"
      onAnimationEnd={(e) => { if (e.target === e.currentTarget) setShow(false); }}
    >
      <div className="portal__top"><span>SIB° — Digital edition</span><span>01 / Entering</span></div>
      <svg className="portal__rings" viewBox="0 0 600 600">
        <circle className="portal__ring portal__ring--3" cx="300" cy="300" r="280" />
        <circle className="portal__ring portal__ring--2" cx="300" cy="300" r="225" />
        <circle className="portal__ring portal__ring--1" cx="300" cy="300" r="170" />
      </svg>
      <div className="portal__logo"><Logo height={120} decorative tone="reversed-blue" /></div>
      <p className="portal__line">A world of interconnected issues.</p>
      <div className="portal__foot">
        <span>Entering the bubble</span><i className="portal__bar" />
        <button type="button" className="portal__skip" tabIndex={-1} onClick={() => setSkipping(true)}>Skip intro</button>
      </div>
    </div>
  );
}
