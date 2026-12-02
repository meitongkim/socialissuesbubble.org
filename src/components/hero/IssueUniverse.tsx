'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import IssueBubble, { type BubbleState } from './IssueBubble';
import IssueConnections from './IssueConnections';
import IssueLegend from './IssueLegend';
import { CLUSTER_LIST, COUNT, LAYOUT_TALL, LAYOUT_WIDE, LINKS, T, TOPICS, neighbours, type ClusterId, type Layout } from './universe-data';

interface Props {
  selected: string | null;
  onSelect: (id: string) => void;
  filter: ClusterId | null;
  onFilter: (c: ClusterId | null) => void;
  onReset: () => void;
  canReset: boolean;
}

/** Below this width the map switches to the tall phone layout. */
const TALL_BELOW = 560;

/**
 * The Issue Universe: every topic as a bubble, sized by what SIB° has published
 * on it and joined to the topics it has been tagged with. Click, tap or use the
 * keyboard (Tab, arrow keys, Enter, Escape) to explore.
 */
export default function IssueUniverse({ selected, onSelect, filter, onFilter, onReset, canReset }: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout>(LAYOUT_WIDE);
  const nodeRefs = useRef<Record<string, SVGGElement | null>>({});

  useEffect(() => {
    const el = frameRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(([entry]) => {
      setLayout(entry.contentRect.width < TALL_BELOW ? LAYOUT_TALL : LAYOUT_WIDE);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const inFilter = (id: string) => !filter || T[id]?.tone === filter;
  const near = selected ? new Set(neighbours(selected)) : new Set<string>();
  const stateOf = (id: string): BubbleState => {
    if (id === selected) return 'selected';
    if (!inFilter(id)) return 'dim';
    if (selected && near.has(id)) return 'connected';
    return selected ? 'dim' : 'idle';
  };

  // Arrow keys move to the nearest bubble in that direction; Escape resets.
  function onKeyDown(e: KeyboardEvent<SVGGElement>, id: string) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(id); return; }
    if (e.key === 'Escape') { e.preventDefault(); onReset(); return; }
    const dir = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
    if (!dir) return;
    e.preventDefault();
    const from = layout.byId[id];
    let best: string | null = null, bestScore = Infinity;
    for (const n of layout.nodes) {
      if (n.id === id) continue;
      const dx = n.x - from.x, dy = n.y - from.y;
      const along = dx * dir[0] + dy * dir[1];
      if (along <= 0) continue;
      const across = Math.abs(dx * dir[1] - dy * dir[0]);
      const score = along + across * 2;
      if (score < bestScore) { bestScore = score; best = n.id; }
    }
    if (best) nodeRefs.current[best]?.focus();
  }

  const isTall = layout === LAYOUT_TALL;
  const fontSize = isTall ? 15 : 17;

  return (
    <div className="iu">
      <div className="iu__bar">
        <p className="iu__label">Interactive issue map <span aria-hidden="true">/</span> select a topic</p>
        <p className="iu__count">{TOPICS.filter((t) => COUNT[t.id] > 0).length} of {TOPICS.length} topics covered</p>
      </div>
      <div className="iu__frame" ref={frameRef}>
        <svg
          className="iu__svg"
          viewBox={`0 0 ${layout.w} ${layout.h}`}
          role="group"
          aria-label="The Issue Universe. Each bubble is a topic; use Tab and the arrow keys to move between topics, Enter to select and Escape to reset."
        >
          <IssueConnections layout={layout} links={LINKS} selected={selected} visible={inFilter} />
          <g className="iu-nodes">
            {layout.nodes.map((n, i) => {
              const t = T[n.id];
              const links = neighbours(n.id).length;
              return (
                <IssueBubble
                  key={n.id}
                  node={n}
                  index={i}
                  label={t.label}
                  tone={t.tone}
                  count={COUNT[n.id]}
                  state={stateOf(n.id)}
                  fontSize={fontSize}
                  accessibleLabel={`${t.label}: ${COUNT[n.id]} ${COUNT[n.id] === 1 ? 'publication' : 'publications'}, linked to ${links} ${links === 1 ? 'topic' : 'topics'}`}
                  onSelect={onSelect}
                  onKeyDown={onKeyDown}
                  focusRef={(el) => { nodeRefs.current[n.id] = el; }}
                />
              );
            })}
          </g>
        </svg>
      </div>
      {/* Every topic as a plain button: the quickest way to choose on a phone, and a list for screen readers. */}
      <ul className="iu-chips" aria-label="All topics">
        {CLUSTER_LIST.flatMap((c) => c.topics).filter((id) => T[id] && inFilter(id)).map((id) => (
          <li key={id}>
            <button type="button" className="iu-chip" aria-pressed={id === selected} onClick={() => onSelect(id)}>
              <span className={`iu-chip__sw tone-fill-${T[id].tone}`} aria-hidden="true" />
              {T[id].label}
              <span className="iu-chip__n">{COUNT[id]}</span>
            </button>
          </li>
        ))}
      </ul>
      <IssueLegend filter={filter} onFilter={onFilter} onReset={onReset} canReset={canReset} />
    </div>
  );
}
