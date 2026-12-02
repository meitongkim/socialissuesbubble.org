'use client';

import { CLUSTER_LIST, COUNT, type ClusterId } from './universe-data';

interface Props {
  filter: ClusterId | null;
  onFilter: (c: ClusterId | null) => void;
  onReset: () => void;
  canReset: boolean;
}

/** Map key that doubles as the category filter, plus a reset control. */
export default function IssueLegend({ filter, onFilter, onReset, canReset }: Props) {
  return (
    <div className="iu-legend">
      <div className="iu-legend__filters" role="group" aria-label="Filter the map by category">
        <button type="button" className="iu-filter" aria-pressed={filter === null} onClick={() => onFilter(null)}>
          All
        </button>
        {CLUSTER_LIST.map((c) => {
          const n = c.topics.reduce((s, id) => s + (COUNT[id] > 0 ? 1 : 0), 0);
          return (
            <button
              key={c.id}
              type="button"
              className="iu-filter"
              aria-pressed={filter === c.id}
              onClick={() => onFilter(filter === c.id ? null : c.id)}
            >
              <span className={`iu-filter__sw tone-fill-${c.id}`} aria-hidden="true" />
              {c.label}
              <span className="iu-filter__n" aria-label={`${n} of ${c.topics.length} topics covered`}>{n}/{c.topics.length}</span>
            </button>
          );
        })}
        <button type="button" className="iu-reset" onClick={onReset} disabled={!canReset}>
          Reset view
        </button>
      </div>
      <p className="iu-legend__key">
        <span className="iu-legend__line" aria-hidden="true" /> Topics tagged together on a publication
        <span className="iu-legend__sep" aria-hidden="true">·</span>
        Bubble size = pieces published
      </p>
    </div>
  );
}
