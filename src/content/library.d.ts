/** Types for library.js. */
export interface Policy {
  title: string;
  kicker: string;
  updated: string;
  html: string;
  toc: [string, string][];
}
export const REAL_ESSAYS: Record<string, { title: string; standfirst?: string; byline?: string; date?: string; [k: string]: unknown }>;
export const POLICIES: Record<string, Policy>;
