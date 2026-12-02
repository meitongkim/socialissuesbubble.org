import type { Layout } from './universe-data';

interface Props {
  layout: Layout;
  links: [string, string][];
  selected: string | null;
  /** Topics currently shown at full strength (the active category filter). */
  visible: (id: string) => boolean;
}

/**
 * The lines between topics. A line exists only where editors tagged a publication
 * with both topics; the selected topic's lines are drawn solid and bright.
 */
export default function IssueConnections({ layout, links, selected, visible }: Props) {
  return (
    <g className="iu-links" aria-hidden="true">
      {links.map(([a, b]) => {
        const A = layout.byId[a], B = layout.byId[b];
        if (!A || !B) return null;
        const on = selected != null && (a === selected || b === selected);
        const shown = visible(a) && visible(b);
        return (
          <line
            key={a + '|' + b}
            className={`iu-link${on ? ' is-on' : ''}${!shown || (selected && !on) ? ' is-dim' : ''}`}
            x1={A.x} y1={A.y} x2={B.x} y2={B.y}
          />
        );
      })}
    </g>
  );
}
