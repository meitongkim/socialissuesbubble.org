/**
 * Site-wide constants: the production URL, organisation details and the
 * official contact addresses. Change them here and every page follows.
 */

/** Canonical origin. Override per environment with NEXT_PUBLIC_SITE_URL (no trailing slash). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://socialissuesbubble.org').replace(/\/+$/, '');

export const SITE_NAME = 'Social Issues Bubble';
export const SITE_SHORT_NAME = 'SIB°';
export const SITE_TAGLINE = 'See the connections. Question the obvious.';
export const SITE_DESCRIPTION =
  'Social Issues Bubble (SIB°) is a youth-led publication and social observatory. Essays, research, dialogues and events that explore society beyond your own bubble.';

/** Official public contact addresses (all on socialissuesbubble.org). */
export const CONTACT = {
  general: 'hello@socialissuesbubble.org',
  editorial: 'editorial@socialissuesbubble.org',
  submissions: 'submissions@socialissuesbubble.org',
  partnerships: 'partnerships@socialissuesbubble.org',
  newsletter: 'newsletter@socialissuesbubble.org',
  competitions: 'competitions@socialissuesbubble.org',
  careers: 'careers@socialissuesbubble.org',
  privacy: 'privacy@socialissuesbubble.org',
} as const;

export type ContactKey = keyof typeof CONTACT;

/** How each address is described on the Contact page, in display order. */
export const CONTACT_DIRECTORY: ReadonlyArray<{ key: ContactKey; label: string; use: string }> = [
  { key: 'general', label: 'General', use: 'Questions and anything else' },
  { key: 'editorial', label: 'Editorial', use: 'Corrections and editorial questions' },
  { key: 'submissions', label: 'Submissions', use: 'Pitches and finished pieces' },
  { key: 'partnerships', label: 'Partnerships', use: 'Collaborations and chapters' },
  { key: 'newsletter', label: 'Newsletter', use: 'Subscriptions and newsletter questions' },
  { key: 'competitions', label: 'Competitions', use: 'Essay competitions and entries' },
  { key: 'careers', label: 'Recruitment', use: 'Volunteering, ambassadors and team roles' },
  { key: 'privacy', label: 'Privacy', use: 'Data protection and privacy requests' },
];

export const SOCIAL = {
  instagram: 'https://www.instagram.com/socialissuesbubble/',
  tiktok: 'https://www.tiktok.com/@socialissuesbubble',
  substack: 'https://socialissuesbubble.substack.com',
  linkedin: 'https://www.linkedin.com/company/socialissuesbubble/',
} as const;

/**
 * Production build hides editor tools and pages that are still being prepared
 * (see HELD_PAGES in ./routes). Set NEXT_PUBLIC_SIB_PREVIEW=true on a Preview
 * deployment to see them.
 */
export const PREVIEW = process.env.NEXT_PUBLIC_SIB_PREVIEW === 'true';
