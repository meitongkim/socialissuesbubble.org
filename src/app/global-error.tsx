'use client';

/**
 * Last-resort error page, used only if the root layout itself fails.
 * It replaces the whole document, so it carries its own minimal styling.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-GB">
      <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#3155FF', color: '#F4F1EA', fontFamily: 'Inter, system-ui, sans-serif' }}>
        <main style={{ maxWidth: 560, padding: 32 }}>
          <p style={{ font: '500 12px/1.4 ui-monospace, monospace', letterSpacing: '.05em', textTransform: 'uppercase' }}>Social Issues Bubble (SIB°)</p>
          <h1 style={{ font: '700 48px/0.95 system-ui, sans-serif', letterSpacing: '-.04em', margin: '12px 0 16px' }}>Something went wrong.</h1>
          <p style={{ fontSize: 18, lineHeight: 1.45 }}>The site couldn’t load. Please try again in a moment.</p>
          <p style={{ display: 'flex', gap: 16, marginTop: 24 }}>
            <button type="button" onClick={() => reset()} style={{ minHeight: 48, padding: '0 20px', border: '3px solid #111', background: '#DFFF52', color: '#111', font: '600 16px system-ui, sans-serif', cursor: 'pointer' }}>Try again</button>
            <a href="/" style={{ minHeight: 48, display: 'inline-flex', alignItems: 'center', color: '#F4F1EA' }}>Go to the homepage</a>
          </p>
        </main>
      </body>
    </html>
  );
}
