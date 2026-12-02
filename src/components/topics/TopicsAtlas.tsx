'use client';

import { useMemo, useState } from 'react';
import IssueUniverse from '../hero/IssueUniverse';
import TopicDiscoveryPanel from '../hero/TopicDiscoveryPanel';
import { COUNT, DEFAULT_TOPIC, T, TOPICS, describe, neighbours, type ClusterId } from '../hero/universe-data';

/**
 * Topics page: the Issue Universe as a full knowledge atlas, with search
 * and the discovery panel as a sidebar. All counts and links are real.
 */
export default function TopicsAtlas() {
  const [selected, setSelected] = useState<string | null>(DEFAULT_TOPIC);
  const [filter, setFilter] = useState<ClusterId | null>(null);
  const [q, setQ] = useState('');

  const matches = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return TOPICS.filter((t) => t.label.toLowerCase().includes(term) || describe(t.id).toLowerCase().includes(term));
  }, [q]);

  function choose(id: string) {
    setSelected(id);
    if (filter && T[id]?.tone !== filter) setFilter(null);
  }

  return (
    <div className="atlas">
      <div className="atlas__search">
        <label htmlFor="atlas-q" className="atlas__label">Search the atlas</label>
        <div className="atlas__field">
          <input
            id="atlas-q"
            type="search"
            className="sib-input atlas__input"
            placeholder="Try “care”, “borders” or “media”"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && matches[0]) { e.preventDefault(); choose(matches[0].id); } }}
            autoComplete="off"
          />
        </div>
        {q.trim() && (
          <div className="atlas__results" aria-live="polite">
            {matches.length === 0 ? (
              <p className="atlas__none">No topic matches “{q.trim()}”.</p>
            ) : (
              <ul>
                {matches.map((t) => (
                  <li key={t.id}>
                    <button type="button" className="atlas__hit" aria-pressed={t.id === selected} onClick={() => choose(t.id)}>
                      <span className={`iu-chip__sw tone-fill-${t.tone}`} aria-hidden="true" />
                      <span className="atlas__hit-name">{t.label}</span>
                      <span className="atlas__hit-n">{COUNT[t.id]} {COUNT[t.id] === 1 ? 'piece' : 'pieces'} · {neighbours(t.id).length} links</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      <div className="atlas__main">
        <IssueUniverse
          selected={selected}
          onSelect={choose}
          filter={filter}
          onFilter={(c) => { setFilter(c); if (c && selected && T[selected]?.tone !== c) { const first = TOPICS.filter((t) => t.tone === c).sort((a, b) => COUNT[b.id] - COUNT[a.id])[0]; setSelected(first ? first.id : null); } }}
          onReset={() => { setFilter(null); setSelected(DEFAULT_TOPIC); setQ(''); }}
          canReset={filter !== null || selected !== DEFAULT_TOPIC || q !== ''}
        />
        <TopicDiscoveryPanel id={selected} onSelect={choose} />
      </div>
    </div>
  );
}
