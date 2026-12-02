import type { ReactNode } from 'react';

export const HEADLINE_LINES = ['Social issues don’t', 'exist in isolation'] as const;

/**
 * The hero statement, set in two lines that span the full width on desktop and
 * wrap naturally on smaller screens. Size is fluid (container units with a clamp),
 * so the second, longer line fills the measure without stretching the letters.
 * `children` lets the homepage pass the animated version of the same words.
 */
export default function HeroHeadline({ id, children }: { id: string; children?: ReactNode }) {
  return (
    <div className="hh">
      <h1 id={id} className="hh__title">
        {children ?? (
          <>
            {HEADLINE_LINES.map((l, i) => (
              <span key={i} className="hh__line">{l}{i === HEADLINE_LINES.length - 1 && <span className="hh__dot">.</span>}</span>
            ))}
          </>
        )}
      </h1>
    </div>
  );
}
