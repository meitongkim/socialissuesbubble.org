'use client';

import { useEffect } from 'react';
import SIB from '../legacy/sib-ds';

/** Shown inside the site's header and footer when a page fails to render. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="sec errpage" aria-labelledby="err-h">
      <div className="wrap">
        <p className="sib-meta">Something went wrong</p>
        <h1 id="err-h" className="phead__title">This page didn’t load.</h1>
        <p className="phead__intro">It’s our fault, not yours. Try again, or head back to the homepage.</p>
        <div className="hero2__ctas" style={{ marginTop: 24 }}>
          <SIB.Button onClick={() => reset()} iconEnd="arrow-right">Try again</SIB.Button>
          <SIB.Button href="/" variant="secondary">Go to the homepage</SIB.Button>
        </div>
        {error.digest && <p className="sib-meta" style={{ marginTop: 24 }}>Error reference: {error.digest}</p>}
      </div>
    </section>
  );
}
