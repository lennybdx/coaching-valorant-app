import Link from 'next/link';
import { AboutEden } from '@/components/home/AboutEden';
import { LearnBand } from '@/components/home/LearnBand';
import { MapHero } from '@/components/home/MapHero';
import { OpponentBoard } from '@/components/home/OpponentBoard';
import { TeamDesk } from '@/components/home/TeamDesk';
import { antiStrats, opponentFiles } from '@/lib/data/anti-strats';
import { NAV } from '@/lib/nav';

const FILES = antiStrats.map(a => ({ slug: a.slug, opponent: a.opponent ?? 'Other', map: a.map, open: a.flaws.open, lines: a.flaws.lines }));

const FOOTER = [
  { title: 'Team space', links: NAV.slice(0, 4) },
  { title: 'Prepare', links: NAV.slice(4) },
];

export default function HomePage() {
  return (
    <>
      <main id="content">
        <MapHero opponents={opponentFiles} />
        <TeamDesk />
        <OpponentBoard files={FILES} />
        <LearnBand />
        <AboutEden />
      </main>
      <footer className="border-t border-line">
        <div className="page grid grid-cols-2 gap-x-8 gap-y-10 py-12 sm:py-16 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <p className="poster col-span-2 text-[44px] sm:text-[56px] lg:col-span-1">Eden1 <br />Coaching Hub</p>
          {FOOTER.map(c => (
            <nav key={c.title} aria-label={c.title}>
              <p className="poster mb-2 text-2xl text-brand">{c.title}</p>
              <ul>{c.links.map(l => <li key={l.href}><Link href={l.href} className="flex min-h-11 items-center text-soft hover:text-ink">{l.label}</Link></li>)}</ul>
            </nav>
          ))}
          <nav aria-label="Eden1">
            <p className="poster mb-2 text-2xl text-brand">Eden1</p>
            <ul>
              <li><a href="https://x.com/Edenn_FPS" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-soft hover:text-ink">X</a></li>
              <li><a href="https://www.vlr.gg/player/4604/eden1" target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-soft hover:text-ink">VLR.gg profile</a></li>
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}
