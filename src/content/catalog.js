/**
 * The SIB° catalogue: topics and their editorial clusters, contributors and publications.
 * Add a publication to PUBS (and its essay text to library.js) and it appears everywhere:
 * archive pages, topic pages, the Issue Universe, search, the sitemap and link previews.
 */
import { REAL_ESSAYS } from './library';

var CLUSTERS = [['power', 'Power', ['governance', 'politics', 'law', 'human-rights', 'international-affairs']], ['wellbeing', 'Wellbeing', ['healthcare', 'education', 'youth', 'community']], ['livelihoods', 'Livelihoods', ['economics', 'inequality', 'climate']], ['culture', 'Culture & tech', ['technology', 'media', 'culture', 'identity']]];
var CLUSTER_OF = {}; CLUSTERS.forEach(function (c) { c[2].forEach(function (id) { CLUSTER_OF[id] = c[0]; }); });
var TOPICS = [
  ['healthcare', 'Healthcare'], ['education', 'Education'], ['inequality', 'Inequality'], ['climate', 'Climate'],
  ['technology', 'Technology'], ['identity', 'Identity'], ['culture', 'Culture'], ['governance', 'Governance'],
  ['politics', 'Politics'], ['law', 'Law'], ['economics', 'Economics'], ['human-rights', 'Human Rights'],
  ['youth', 'Youth'], ['community', 'Community'], ['international-affairs', 'International Affairs'], ['media', 'Media']
].map(function (t, i) { return { id: t[0], label: t[1], icon: t[0], n: String(i + 1).padStart(2, '0'), tone: CLUSTER_OF[t[0]] }; });
var T = {}; TOPICS.forEach(function (t) { T[t.id] = t; });

var ESSAY = REAL_ESSAYS['grammar-of-power'];
function realPub(id, o) {
  var d = REAL_ESSAYS[id];
  return Object.assign({ id: id, kind: 'perspectives', pub: 'perspectives', title: d.title, standfirst: d.standfirst || undefined, author: o.authors[0], mins: d.mins, date: d.date, iso: d.iso, format: d.format, real: true, body: d.sections, res: d.resources, refs: d.refs, pdf: d.pdf,
    caption: 'From the SIB° Issue Universe: ' + o.art + '.', source: 'First published in the SIB° newsletter on Substack, ' + d.date + '.' }, o);
}
var PEOPLE = [
  // Real contributors (from SIB°'s Substack).
  { id: 'contributor-harman', name: 'Harman', role: 'Director of Interviews & Audio', bio: 'Harman is a law student with a strong interest in public policy, governance, and sustainability. Her work focuses on building structured learning experiences that make policy accessible and practical for young people. She is particularly interested in law and policy, and in enabling youth to engage with real world challenges through research, collaboration, and storytelling.', topics: ['human-rights', 'media', 'technology'], real: true,
    links: [{ label: 'Links', href: 'https://push.fm/fl/qcbij9jz' }] },
  { id: 'contributor-edith', name: 'Edith', role: 'Director of Partnerships & Outreach', bio: 'Edith is a high school senior with a keen interest in international relations, social inequalities and the ways political and social systems shape everyday lives. As Director of Partnerships & Outreach at SIB°, she builds meaningful connections with organisations, initiatives and young changemakers who share a commitment to social impact. Beyond her work, she explores different perspectives through writing, volunteering and learning about the world around her. In her free time she can often be found reading, crocheting or watching dramas alongside her five dogs. For partnerships and enquiries, she can be reached at edith.hoeijaya@gmail.com.', topics: ['international-affairs', 'inequality', 'community'], real: true,
    links: [{ label: 'Interlinia on Substack', href: 'https://thequietmusings.substack.com/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/in/edith-hoeijaya' }, { label: 'Resume', href: 'https://docs.google.com/document/d/1nacA5LefOHs_HTtzth3HJ2pDWdh4Ve84/edit?usp=sharing&ouid=100889284940095542491&rtpof=true&sd=true' }, { label: 'Email', href: 'mailto:edith.hoeijaya@gmail.com' }] },
  { id: 'contributor-leila', name: 'Leila', role: 'Social Media & Marketing', bio: 'Leila is a high school student with a strong interest in finance, business, entrepreneurship and marketing. She enjoys exploring where business, creativity and leadership meet, and connecting with others who share similar ambitions. Through SIB°, she hopes to contribute fresh perspectives, creative ideas and thoughtful insights while helping make business and finance more accessible to young people. She is especially passionate about encouraging other students to pursue opportunities, build confidence and think beyond traditional career paths.', topics: ['economics', 'youth', 'media'], real: true },
  { id: 'contributor-naya', name: 'Naya', role: 'TikTok Lead', bio: 'Naya leads TikTok development at SIB°, where she works on content strategy, creative concepts and campaigns. Interested in social inequality, youth engagement and digital communication, she focuses on making complex social issues and research accessible to younger audiences through short-form video. She enjoys exploring how everyday experiences connect to wider social structures, and believes digital platforms can help young people engage with important questions, discover different perspectives and take part in meaningful conversations.', topics: ['inequality', 'youth', 'media'], real: true,
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/anastasiia-tomchenko-6581ab281' }, { label: 'TikTok', href: 'https://www.tiktok.com/@mybestlife66' }] },
  { id: 'contributor-ryna', name: 'Ryna', role: 'Director of Editorial & Zine', bio: 'Ryna writes and reads about subjects that inspire curiosity and reflection — from psychology and social justice to media influence and art. Her work explores personal experiences, societal patterns, and the human psyche. Through her writing and projects, Ryna aims to create spaces where young people feel seen, heard, and supported, using creativity and research to foster understanding and positive change.', topics: ['human-rights', 'media', 'culture'], real: true,
    links: [{ label: 'Substack', href: 'https://substack.com/@starrynight99' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kateryna-khokhlova-a4a7132b1/' }] },
  { id: 'contributor-mei-tong', name: 'Mei Tong', role: 'Founder and Editor-in-Chief', bio: 'I have a habit of turning intellectual rabbit holes into actual projects. Based between Singapore and Shenzhen in outlook and interests, I am building Youth for Sustainable Policy, Social Issues Bubble (SIB°) and The Little Letters Club, initiatives spanning policy research, independent editorial work and community engagement. My interests lie at the intersection of comparative political economy and public governance, particularly developmental states, healthcare reform, demographic transition and institutional innovation across Singapore and China. Through my work, I have accumulated 425K+ digital impressions and content views across marketing campaigns, alongside 800+ hours of community engagement. Current rabbit holes: institutional economics, algorithmic governance in medicine and paediatric care. Fluent in English, Mandarin and chronic overcommitment. 行胜于言: actions speak louder than words.', quote: 'No matter what anybody tells you, words and ideas can change the world.', quoteBy: 'John Keating, Dead Poets Society (1989)', topics: ['human-rights', 'media', 'technology'], real: true, links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/meitongkim-ysp/' }, { label: 'Youth for Sustainable Policy', href: 'https://youthforsustainablepolicy.org' }] }
];
var P = {}; PEOPLE.forEach(function (p) { P[p.id] = p; });

var PUBS = [
  // Real posts from SIB°'s Substack, newest first. Text as published; Substack sign-up and invitation blocks removed.
  realPub('more-complicated-than-men-are-bad', { topics: ['inequality', 'human-rights', 'culture', 'governance'], authors: ['contributor-mei-tong'], img: { tone: 'lilac' }, art: 'Inequality', source: 'Published on socialissuesbubble.org, 2 January 2027. A PDF edition with the original page layout is available to download.' }),
  realPub('where-words-breathe', { topics: ['culture', 'identity', 'education'], authors: ['contributor-mei-tong'], img: { tone: 'lilac' }, art: 'Culture', source: 'Published on socialissuesbubble.org, 6 December 2026.' }),
  realPub('end-of-wonder', { topics: ['education', 'technology', 'media', 'youth', 'culture'], authors: ['contributor-mei-tong'], img: { tone: 'blue' }, art: 'Education', source: 'Published on socialissuesbubble.org, 6 December 2026.' }),
  realPub('spirituality', { topics: ['identity', 'culture', 'healthcare'], authors: ['contributor-ryna', 'contributor-mei-tong'], img: { tone: 'blue' }, art: 'Identity' }),
  realPub('things-we-dont-pause-on', { topics: ['technology', 'media', 'human-rights', 'international-affairs'], authors: ['contributor-harman', 'contributor-mei-tong'], img: { tone: 'blue' }, art: 'Technology' }),
  realPub('women-for-women', { topics: ['healthcare', 'inequality', 'community', 'economics'], authors: ['contributor-ryna', 'contributor-mei-tong'], img: { tone: 'lilac' }, art: 'Healthcare' }),
  realPub('solving-procrastination', { topics: ['education', 'youth', 'healthcare', 'culture'], authors: ['contributor-ryna', 'contributor-mei-tong'], img: { tone: 'lilac' }, art: 'Education' }),
  realPub('letters-to-humanity-1', { topics: ['identity', 'culture', 'youth'], authors: ['contributor-mei-tong'], img: { tone: 'canvas' }, art: 'Identity', source: 'First published in Palimpsest, Letters to Humanity, 20 February 2026.' }),
  { id: 'grammar-of-power', kind: 'perspectives', pub: 'perspectives', title: ESSAY.title, standfirst: ESSAY.standfirst, topics: ['human-rights', 'media', 'technology', 'youth'], author: 'contributor-harman', authors: ['contributor-harman', 'contributor-mei-tong'], mins: ESSAY.mins, date: '19 February 2026', iso: '2026-02-19', format: 'Essay', caption: 'From the SIB° Issue Universe: Human rights.', img: { tone: 'red' }, real: true, body: ESSAY.sections, refs: ESSAY.references, note: ESSAY.editor_note, source: 'First published in the SIB° newsletter on Substack, 19 February 2026.' },
];
var PB = {}; PUBS.forEach(function (p) { PB[p.id] = p; });
// Batch 02 covers: generated concept illustrations for the sample pieces, badged "Sample image" until commissioned art replaces them.
var COVERS = {
  'end-of-wonder': 'A museum visitor looks up from her phone and meets the gaze of a bust of Plato while others keep scrolling.',
  'where-words-breathe': 'A bilingual writer pauses with her brush above Chinese calligraphy, an open English book beside her.',
  'who-gets-to-be-sick': 'Cut-paper illustration: two people wait on a row of clinic chairs beneath a wall clock, on Lilac.',
  'feed-not-town-square': 'Cut-paper illustration: overlapping Blue, Red and Lilac bubbles crowd a phone screen and spill out towards an empty bench, on Acid.',
  'rights-and-rules': 'Cut-paper illustration: two hands reach across ruled lines towards an Acid document on a lectern, on Canvas.',
  'borders-and-weather': 'Cut-paper illustration: a figure with an umbrella stands in rain falling across a skyline of towers and cranes, on Blue.',
  'festival-of-small-things': 'Cut-paper illustration: three neighbours at a long table under lanterns and string lights between housing blocks.',
  'between-languages': 'Cut-paper illustration: a Blue profile and a Red profile face each other, their speech bubbles overlapping in between, on Lilac.',
  'clinic-queue': 'Cut-paper illustration: two people sit side by side on a bench inside a large circle of floating bubbles, on Red.',
  'spirituality': 'Illustration from the SIB° Issue Universe: Acid, Lilac, Red and Canvas bubbles gather inside an oval mirror within a Blue disc, on Canvas.',
  'things-we-dont-pause-on': 'Illustration from the SIB° Issue Universe: a hand-held phone with a Lilac screen and an Acid cursor inside a Blue disc, on Canvas.',
  'women-for-women': 'Illustration from the SIB° Issue Universe: a stethoscope wraps around a Red heart inside a Blue disc, on Lilac.',
  'solving-procrastination': 'Illustration from the SIB° Issue Universe: an open book with an Acid paper plane taking off inside a Blue disc, on Lilac.',
  'grammar-of-power': 'Illustration from the SIB° Issue Universe: an outlined Canvas disc with a sun and two hands meeting, on Red.',
  'first-vote': 'Illustration: four young people holding papers stand in a ring beneath a row of Acid, Red, Canvas and Blue bubbles, on Lilac.',
  // Batch 03: Research covers. Concept art only; they carry no data, so no figure here is a finding.
  'brief-00': 'Illustration: small figures step across a row of coloured bubbles from a house to an office tower, on Blue.',
  'brief-01': 'Illustration: overlapping Red and Acid circles sit over a tilted street map of housing blocks, on Blue.',
  'brief-02': 'Illustration: a young person holds up a cluster of bubbles containing a pass card, a clock, a bag and a shirt, on Blue.'
};

var KIND = { perspectives: 'Perspectives', research: 'Research', dialogue: 'Dialogues', podcast: 'Podcast', review: 'The SIB Review' };

// Topic links come only from editorial metadata: two topics link when a publication is tagged with both.
var LINKS = (function () {
  var seen = {}, out = [];
  PUBS.forEach(function (p) { for (var i = 0; i < p.topics.length; i++) for (var j = i + 1; j < p.topics.length; j++) { var k = [p.topics[i], p.topics[j]].sort().join('|'); if (!seen[k]) { seen[k] = 1; out.push([p.topics[i], p.topics[j]]); } } });
  return out;
})();

export { CLUSTERS, CLUSTER_OF, TOPICS, T, ESSAY, PEOPLE, P, PUBS, PB, COVERS, KIND, LINKS };
