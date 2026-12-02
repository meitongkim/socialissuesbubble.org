import Link from 'next/link';
import { PUBS } from '../../content/catalog';
import { routeToPath } from '../../lib/routes';

interface Entry { n: string; verb: string; title: string; detail: string; href: string }

/** Four entry points under the hero: read, explore, listen, participate. */
export default function EditorialPreviewStrip({ showCompetition }: { showCompetition: boolean }) {
  const latest = [...PUBS].sort((a, b) => (b.iso || '').localeCompare(a.iso || ''))[0];
  const essays = PUBS.filter((p) => p.kind === 'perspectives' || p.kind === 'dialogue').length;
  const research = PUBS.filter((p) => p.kind === 'research').length;
  const episodes = PUBS.filter((p) => p.kind === 'podcast').length;
  const entries: Entry[] = [
    { n: '01', verb: 'Read', title: 'Latest publications', detail: latest ? `New: ${latest.title}` : 'The full archive', href: routeToPath({ page: 'publications' }) },
    { n: '02', verb: 'Explore', title: 'Perspectives & Research', detail: `${essays} ${essays === 1 ? 'essay' : 'essays'}${research ? ` · ${research} research briefs` : ' · research briefs in preparation'}`, href: routeToPath({ page: 'perspectives' }) },
    { n: '03', verb: 'Listen', title: 'The Bubble Podcast', detail: episodes ? `${episodes} episodes` : 'In preparation for Spotify and YouTube', href: routeToPath({ page: 'podcast' }) },
    showCompetition
      ? { n: '04', verb: 'Participate', title: 'International Youth Essay Competition', detail: 'Across Borders, Unequal Futures · entries 1–31 December', href: routeToPath({ page: 'essay-competition-2026' }) }
      : { n: '04', verb: 'Participate', title: 'Get involved', detail: 'Volunteer, start a chapter or pitch a piece', href: routeToPath({ page: 'get-involved' }) },
  ];
  return (
    <nav className="eps" aria-label="Start exploring">
      <ul className="eps__list">
        {entries.map((e) => (
          <li key={e.n} className="eps__item">
            <Link href={e.href} className="eps__link">
              <span className="eps__kicker">{e.n} / {e.verb}</span>
              <span className="eps__title">{e.title}</span>
              <span className="eps__detail">{e.detail}</span>
              <span className="eps__more">Discover more <span aria-hidden="true">↗</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
