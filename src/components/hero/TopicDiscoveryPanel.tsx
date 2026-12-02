'use client';

import Link from 'next/link';
import { KIND } from '../../content/catalog';
import { routeToPath } from '../../lib/routes';
import { COUNT, T, describe, neighbours, pubsFor, sharedPubs, type Publication } from './universe-data';

interface Props {
  id: string | null;
  onSelect: (id: string) => void;
}

function pubHref(p: Publication): string {
  if (p.kind === 'research') return routeToPath({ page: 'report', id: p.id });
  if (p.kind === 'podcast') return routeToPath({ page: 'episode', id: p.id });
  if (p.kind === 'review') return routeToPath({ page: 'review' });
  return routeToPath({ page: 'article', id: p.id });
}

/** Formats shown in the panel, in order. Each lists what exists or says honestly that nothing does yet. */
const FORMATS: { kinds: Publication['kind'][]; label: string; empty: string }[] = [
  { kinds: ['perspectives', 'dialogue'], label: 'Perspectives', empty: 'No essays on this topic yet.' },
  { kinds: ['research'], label: 'Research', empty: 'No research briefs yet. SIB Research is in preparation.' },
  { kinds: ['podcast'], label: 'Podcast', empty: 'No episodes yet. The Bubble Podcast is in preparation.' },
];

/** What a visitor can read, watch or follow on the selected topic. */
export default function TopicDiscoveryPanel({ id, onSelect }: Props) {
  const t = id ? T[id] : null;
  if (!t) {
    return (
      <aside className="tdp tdp--empty" aria-label="Selected issue">
        <p className="tdp__tag">No issue selected</p>
        <p className="tdp__hint">Choose a bubble on the map, or a topic from the list, to see how it connects and what we have published on it.</p>
      </aside>
    );
  }
  const near = neighbours(t.id);
  const pubs = pubsFor(t.id);
  const n = COUNT[t.id];
  return (
    <aside className="tdp" aria-label={`Selected issue: ${t.label}`}>
      <div className="tdp__top">
        <p className="tdp__tag">Selected issue · {t.n}</p>
        <p className="tdp__n">{n} {n === 1 ? 'piece' : 'pieces'}</p>
      </div>
      <h2 className="tdp__name" aria-live="polite">{t.label}<span className="tdp__dot">.</span></h2>
      <p className="tdp__desc">{describe(t.id)}</p>

      <div className="tdp__block">
        <p className="tdp__label">Explore the connections</p>
        {near.length === 0 ? (
          <p className="tdp__empty">No connections yet: nothing on {t.label.toLowerCase()} has been tagged with another topic.</p>
        ) : (
          <ul className="tdp__links">
            {near.slice(0, 4).map((o) => {
              const s = sharedPubs(t.id, o).length;
              return (
                <li key={o}>
                  <button type="button" className="tdp__link" onClick={() => onSelect(o)}>
                    <span>{t.label} <span aria-hidden="true">×</span><span className="sib-vh"> and </span> {T[o].label}</span>
                    <span className="tdp__shared">{s} shared <span aria-hidden="true">↗</span></span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        {near.length > 4 && <p className="tdp__more">+ {near.length - 4} more on the topic page</p>}
      </div>

      <div className="tdp__block tdp__formats">
        {FORMATS.map((f) => {
          const items = pubs.filter((p) => f.kinds.includes(p.kind));
          return (
            <div key={f.label} className="tdp__format">
              <p className="tdp__label">{f.label}{items.length > 0 && <span className="tdp__fn"> · {items.length}</span>}</p>
              {items.length === 0 ? (
                <p className="tdp__empty">{f.empty}</p>
              ) : (
                <ul className="tdp__pubs">
                  {items.slice(0, 2).map((p) => (
                    <li key={p.id}>
                      <Link href={pubHref(p)} className="tdp__pub" data-cursor="read">
                        <span className="tdp__kind">{[p.format || KIND[p.kind], p.date, p.mins ? `${p.mins} min` : ''].filter(Boolean).join(' · ')}</span>
                        <span className="tdp__title">{p.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <Link href={routeToPath({ page: 'topic', id: t.id })} className="tdp__cta">
        Explore {t.label} <span aria-hidden="true">↗</span>
      </Link>
    </aside>
  );
}
