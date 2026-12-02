/**
 * Everything the Issue Universe shows is derived from the catalogue:
 * a bubble's size is its real publication count, and two topics are joined
 * only where an editor tagged one publication with both.
 */
import { CLUSTERS, LINKS, PUBS, T, TOPICS } from '../../content/catalog';
import type { ClusterId, Publication, Topic } from '../../content/catalog';
import { TOPIC_DESCRIPTIONS } from '../../content/topic-descriptions';

export type { ClusterId, Publication, Topic };

export const COUNT: Record<string, number> = Object.fromEntries(
  TOPICS.map((t) => [t.id, PUBS.filter((p) => p.topics.includes(t.id)).length]),
);

/** Publications tagged with both topics. */
export function sharedPubs(a: string, b: string): Publication[] {
  return PUBS.filter((p) => p.topics.includes(a) && p.topics.includes(b));
}

export function neighbours(id: string): string[] {
  const out = new Set<string>();
  for (const [a, b] of LINKS) {
    if (a === id) out.add(b);
    if (b === id) out.add(a);
  }
  // Strongest links first, then alphabetical.
  return [...out].sort((x, y) => sharedPubs(id, y).length - sharedPubs(id, x).length || T[x].label.localeCompare(T[y].label));
}

/** Newest first. */
export function pubsFor(id: string): Publication[] {
  return PUBS.filter((p) => p.topics.includes(id)).sort((a, b) => (b.iso || '').localeCompare(a.iso || ''));
}

export const CLUSTER_LIST = CLUSTERS.map(([id, label, topics]) => ({ id, label, topics }));

export function describe(id: string): string {
  return TOPIC_DESCRIPTIONS[id] || '';
}

/** The most-covered topic (ties go to the first in the topic list). */
export const DEFAULT_TOPIC = TOPICS.reduce((best, t) => (COUNT[t.id] > COUNT[best.id] ? t : best), TOPICS[0]).id;

export { LINKS, T, TOPICS };

/* ---------------------------------------------------------------- layout */

export interface NodePos { id: string; x: number; y: number; r: number }
export interface Layout { w: number; h: number; nodes: NodePos[]; byId: Record<string, NodePos> }

/**
 * Deterministic force layout: clusters start in their own sector of an ellipse,
 * linked topics pull together, every bubble pushes the others away (no overlaps)
 * and the whole map is kept inside the frame. Same input, same picture.
 */
function computeLayout(w: number, h: number, base: number, step: number, only?: (id: string) => boolean): Layout {
  const order = CLUSTERS.flatMap(([, , ids]) => ids).filter((id) => T[id] && (!only || only(id)));
  const n = order.length;
  const pad = 12;
  const charge = (w * h) / 12;
  const nodes: NodePos[] = order.map((id, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const ring = 0.7 + (i % 2) * 0.25;
    return { id, x: w / 2 + Math.cos(a) * (w / 2) * ring * 0.8, y: h / 2 + Math.sin(a) * (h / 2) * ring * 0.8, r: base + step * Math.min(COUNT[id], 6) };
  });
  const idx: Record<string, number> = {};
  nodes.forEach((d, i) => (idx[d.id] = i));
  const links = LINKS.filter(([a, b]) => idx[a] != null && idx[b] != null);
  for (let it = 0; it < 900; it++) {
    const cool = 1 - it / 900;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01;
        const min = a.r + b.r + 18;
        if (d < min) {
          const f = ((min - d) / d) * 0.5;
          a.x -= dx * f; a.y -= dy * f; b.x += dx * f; b.y += dy * f;
        }
        // Gentle charge between all bubbles, so the map fills its frame instead of clumping.
        const c = (charge * cool) / (d * d * d);
        a.x -= dx * c; a.y -= dy * c; b.x += dx * c; b.y += dy * c;
      }
    }
    for (const [ia, ib] of links.map(([a, b]) => [idx[a], idx[b]])) {
      const a = nodes[ia], b = nodes[ib];
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01;
      const want = a.r + b.r + 48;
      const f = ((d - want) / d) * 0.02 * cool;
      a.x += dx * f; a.y += dy * f; b.x -= dx * f; b.y -= dy * f;
    }
    for (const d of nodes) {
      d.x += (w / 2 - d.x) * 0.0012;
      d.y += (h / 2 - d.y) * 0.0012;
      d.x = Math.max(d.r + pad, Math.min(w - d.r - pad - 8, d.x));
      d.y = Math.max(d.r + pad, Math.min(h - d.r - pad - 8, d.y));
    }
  }
  const out = nodes.map((d) => ({ id: d.id, x: Math.round(d.x * 10) / 10, y: Math.round(d.y * 10) / 10, r: d.r }));
  return { w, h, nodes: out, byId: Object.fromEntries(out.map((d) => [d.id, d])) };
}

/** Wide frame for tablet and desktop: all 16 topics. */
export const LAYOUT_WIDE = computeLayout(1000, 620, 58, 8);
/**
 * Tall frame for phones: only topics with at least one publication, drawn larger
 * so labels stay readable. Every topic is still reachable from the chips below the map.
 */
export const LAYOUT_TALL = computeLayout(480, 700, 60, 7, (id) => COUNT[id] > 0);
