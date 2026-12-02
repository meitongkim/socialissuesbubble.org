/** Types for the catalogue in catalog.js. */
export type ClusterId = 'power' | 'wellbeing' | 'livelihoods' | 'culture';
export type PubKind = 'perspectives' | 'research' | 'dialogue' | 'podcast' | 'review';

export interface Topic {
  id: string;
  label: string;
  icon: string;
  /** Two-digit index, "01" … "16". */
  n: string;
  tone: ClusterId;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  bio: string;
  topics: string[];
  real?: boolean;
  links?: { label: string; href: string }[];
  quote?: string;
}

export interface Publication {
  id: string;
  kind: PubKind;
  pub: string;
  title: string;
  standfirst?: string;
  topics: string[];
  author: string;
  authors?: string[];
  mins?: number;
  date?: string;
  iso?: string;
  format?: string;
  caption?: string;
  real?: boolean;
}

/** [id, label, topic ids] */
export type Cluster = [ClusterId, string, string[]];

export const CLUSTERS: Cluster[];
export const CLUSTER_OF: Record<string, ClusterId>;
export const TOPICS: Topic[];
export const T: Record<string, Topic>;
export const ESSAY: Record<string, unknown>;
export const PEOPLE: Person[];
export const P: Record<string, Person>;
export const PUBS: Publication[];
export const PB: Record<string, Publication>;
export const COVERS: Record<string, string>;
export const KIND: Record<PubKind, string>;
/** Pairs of topic ids tagged together on at least one publication. */
export const LINKS: [string, string][];
