'use client';

import { useEffect, useRef } from 'react';
import SIB_DS from '../../legacy/sib-ds';

/**
 * 01. The Bubble Portal: the homepage intro.
 * The SIB° logo sits inside concentric rings; a circular mask then contracts to reveal the
 * homepage, which settles into place. It plays once per browser session, only on a direct visit
 * to the homepage, never with reduced motion, and any click or key skips it.
 * The inline script in the root layout decides before first paint (html[data-portal]), so the
 * homepage never flashes first and visitors who skip it never see it at all.
 */
const Logo = (SIB_DS as unknown as { Logo: (p: Record<string, unknown>) => React.ReactElement }).Logo;
const TOTAL_MS = 2700;

export default function BubblePortal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute('data-portal')) return;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      try { sessionStorage.setItem('sib-portal', '1'); } catch { /* storage off: it simply plays again */ }
      root.removeAttribute('data-portal');
      root.removeAttribute('data-portal-skip');
    };
    const skip = () => {
      if (done) return;
      root.setAttribute('data-portal-skip', '');
      window.setTimeout(finish, 450);
    };
    const t = window.setTimeout(finish, TOTAL_MS);
    const onKey = (e: KeyboardEvent) => { if (!e.metaKey && !e.ctrlKey) skip(); };
    window.addEventListener('keydown', onKey);
    const el = ref.current;
    el?.addEventListener('click', skip);
    return () => { window.clearTimeout(t); window.removeEventListener('keydown', onKey); el?.removeEventListener('click', skip); finish(); };
  }, []);

  return (
    <div ref={ref} className="portal" aria-hidden="true">
      <div className="portal__top"><span>SIB° — Digital edition</span><span>01 / Entering</span></div>
      <svg className="portal__rings" viewBox="0 0 600 600">
        <circle className="portal__ring portal__ring--3" cx="300" cy="300" r="280" />
        <circle className="portal__ring portal__ring--2" cx="300" cy="300" r="225" />
        <circle className="portal__ring portal__ring--1" cx="300" cy="300" r="170" />
      </svg>
      <div className="portal__logo"><Logo height={120} decorative tone="reversed-blue" /></div>
      <p className="portal__line">A world of interconnected issues.</p>
      <div className="portal__foot"><span>Entering the bubble</span><i className="portal__bar" /><button type="button" className="portal__skip">Skip intro</button></div>
    </div>
  );
}
