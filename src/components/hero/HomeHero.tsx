'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import SIB from '../../legacy/sib-ds';
import { routeToPath } from '../../lib/routes';
import EditorialPreviewStrip from './EditorialPreviewStrip';
import HeroHeadline from './HeroHeadline';
import IssueUniverse from './IssueUniverse';
import TopicDiscoveryPanel from './TopicDiscoveryPanel';
import { COUNT, DEFAULT_TOPIC, T, TOPICS, type ClusterId } from './universe-data';

interface Props {
  /** Animated headline from the design system (falls back to plain text). */
  headline?: ReactNode;
  /** Animated eyebrow label (falls back to plain text). */
  eyebrow?: ReactNode;
  /** False while the essay competition page is held back from the public site. */
  showCompetition?: boolean;
}

/**
 * Homepage hero, "The Issue Universe 2.0": a two-line statement, the interactive
 * issue map with its discovery panel, and four entry points into the publication.
 */
export default function HomeHero({ headline, eyebrow, showCompetition = false }: Props) {
  const [selected, setSelected] = useState<string | null>(DEFAULT_TOPIC);
  const [filter, setFilter] = useState<ClusterId | null>(null);

  function choose(id: string) {
    setSelected(id);
    if (filter && T[id]?.tone !== filter) setFilter(null);
  }
  function applyFilter(c: ClusterId | null) {
    setFilter(c);
    if (c && selected && T[selected]?.tone !== c) {
      // Keep a topic selected: the first one in the category, preferring one with publications.
      const inC = TOPICS.filter((t) => t.tone === c).sort((a, b) => COUNT[b.id] - COUNT[a.id]);
      setSelected(inC[0] ? inC[0].id : null);
    }
  }
  function reset() { setFilter(null); setSelected(DEFAULT_TOPIC); }

  return (
    <>
      <section className="hero2 sib-band" aria-labelledby="hero-h">
        <div className="wrap hero2__wrap">
          <div className="hero2__meta">
            <p className="sib-meta hero2__eyebrow">{eyebrow ?? <><span className="ringnum">01</span> The Issue Universe</>}</p>
            <p className="sib-meta hero2__id">An independent youth publication</p>
          </div>
          <HeroHeadline id="hero-h">{headline}</HeroHeadline>
          <div className="hero2__intro">
            <p className="hero2__sub">Explore the connections shaping our world. Read across issues, disciplines and borders.</p>
            <div className="hero2__ctas">
              <SIB.Button href={routeToPath({ page: 'publications' })} size="l" variant="band" iconEnd="arrow-right">
                Explore publications
              </SIB.Button>
              <SIB.Button href={routeToPath({ page: 'get-involved' })} size="l" variant="band-outline" iconEnd="arrow-right" className="hero2__join">
                Join us
              </SIB.Button>
              <Link href={routeToPath({ page: 'topics' })} className="sib-meta hero2__alt">Or browse all {TOPICS.length} topics →</Link>
            </div>
          </div>
          <div className="hero2__main">
            <IssueUniverse
              selected={selected}
              onSelect={choose}
              filter={filter}
              onFilter={applyFilter}
              onReset={reset}
              canReset={filter !== null || selected !== DEFAULT_TOPIC}
            />
            <TopicDiscoveryPanel id={selected} onSelect={choose} />
          </div>
        </div>
      </section>
      <EditorialPreviewStrip showCompetition={showCompetition} />
    </>
  );
}
