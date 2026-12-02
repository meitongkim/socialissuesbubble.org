'use client';

import type { KeyboardEvent } from 'react';
import type { ClusterId, NodePos } from './universe-data';

export type BubbleState = 'selected' | 'connected' | 'idle' | 'dim';

/** Split a label into at most two lines, breaking at the space nearest the middle. */
function labelLines(label: string): string[] {
  const words = label.toUpperCase().split(' ');
  if (words.length === 1) return words;
  let best = 1, diff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const d = Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length);
    if (d < diff) { diff = d; best = i; }
  }
  return [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}

interface Props {
  node: NodePos;
  label: string;
  tone: ClusterId;
  count: number;
  state: BubbleState;
  /** Small offset so bubbles don't all drift in step. */
  index: number;
  /** Base label size in viewBox units. */
  fontSize: number;
  accessibleLabel: string;
  onSelect: (id: string) => void;
  onKeyDown: (e: KeyboardEvent<SVGGElement>, id: string) => void;
  focusRef?: (el: SVGGElement | null) => void;
}

/** One topic on the Issue Universe: a keyboard-operable button drawn in SVG. */
export default function IssueBubble({ node, label, tone, count, state, index, fontSize, accessibleLabel, onSelect, onKeyDown, focusRef }: Props) {
  const lines = labelLines(label);
  const longest = Math.max(...lines.map((l) => l.length));
  // Shrink long words so they fit inside the bubble (monospace: ~0.62em per character).
  const fs = Math.max(fontSize * 0.72, Math.min(fontSize, (node.r * 1.62) / (longest * 0.62)));
  const lh = fs * 1.08;
  const countFs = fs * 0.74;
  const blockH = lines.length * lh + countFs * 1.3;
  const y0 = -blockH / 2 + lh * 0.78;
  const selected = state === 'selected';
  return (
    <g transform={`translate(${node.x} ${node.y})`}>
      <g className="iu-float" style={{ animationDelay: `${-index * 0.73}s`, animationDuration: `${7 + (index % 5)}s` }}>
        <g
          ref={focusRef}
          className={`iu-node iu-node--${state}${count === 0 ? ' iu-node--empty' : ''}`}
          role="button"
          tabIndex={0}
          aria-pressed={selected}
          aria-label={accessibleLabel}
          data-cursor="explore"
          onClick={() => onSelect(node.id)}
          onKeyDown={(e) => onKeyDown(e, node.id)}
        >
          <circle className="iu-node__focus" r={node.r + 14} />
          <circle className="iu-node__shadow" r={node.r} cx={6} cy={7} />
          {selected && <circle className="iu-node__ring" r={node.r + 7} />}
          <circle className={`iu-node__disc tone-fill-${tone}`} r={node.r} />
          <text className="iu-node__label" textAnchor="middle" fontSize={fs} aria-hidden="true">
            {lines.map((l, i) => (
              <tspan key={i} x={0} y={y0 + i * lh}>{l}</tspan>
            ))}
            <tspan className="iu-node__count" x={0} y={y0 + (lines.length - 1) * lh + countFs * 1.45} fontSize={countFs}>
              {`${count} ${count === 1 ? 'PIECE' : 'PIECES'}`}
            </tspan>
          </text>
        </g>
      </g>
    </g>
  );
}
