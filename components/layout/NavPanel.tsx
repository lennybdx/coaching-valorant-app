import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FUNDAMENTALS } from '@/lib/data/fundamentals-nav';
import { mapSplash } from '@/lib/data/map-art';
import { MAPS } from '@/lib/data/maps';
import type { NavItem } from '@/lib/nav';

export interface NavOpponent { name: string; files: { slug: string; map: string }[] }

const ALL: Record<string, string> = {
  '/strategies': 'All strategies', '/comp': 'All compos', '/match-notes': 'All match notes',
  '/anti-strats': 'All anti-strats', '/fundamentals': 'Read from the start',
};

/** Sections that open a panel. The others are a single page: a plain link is enough. */
export const hasPanel = (href: string) => href in ALL;

function MapTile({ href, map, className }: { href: string; map: string; className: string }) {
  return (
    <Link href={href} prefetch={false} className={`group relative flex items-end overflow-hidden rounded-ctl p-2.5 ${className}`}>
      <Image src={mapSplash(map)!} alt="" fill sizes="220px" className="object-cover brightness-[.6] transition-[filter,transform] duration-200 group-hover:brightness-100 motion-safe:group-hover:scale-[1.05]" />
      <span className="poster relative rounded-chip bg-ground px-2 py-1.5 text-lg leading-none">{map}</span>
    </Link>
  );
}

/** Already on the page: a real hash change, so that the reader can follow it. */
function follow(e: React.MouseEvent, id: string) {
  if (window.location.pathname !== '/fundamentals' || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  window.location.hash = id;
}

/** What opens under a section of the top bar: go straight to a map, an opponent or a topic. */
export function NavPanel({ item, opponents }: { item: NavItem; opponents: NavOpponent[] }) {
  const groups = Array.from(new Set(FUNDAMENTALS.map(f => f.group)));
  return (
    <div className="page grid grid-cols-[230px_minmax(0,1fr)] gap-10 py-8">
      <div className="flex flex-col items-start">
        <p className="poster text-[38px]">{item.label}</p>
        <p className="mt-3 text-soft">{item.hint}</p>
        <Link href={item.href} className="btn btn-md btn-primary mt-6">{ALL[item.href]} <ArrowRight size={17} aria-hidden /></Link>
      </div>

      {item.href === '/anti-strats' ? (
        <ul className="grid grid-cols-3 gap-8">
          {opponents.map(o => (
            <li key={o.name}>
              <p className="poster mb-3 text-2xl">{o.name}</p>
              <ul className="grid gap-2">
                {o.files.map(f => <li key={f.slug}><MapTile href={`/anti-strats/${f.slug}`} map={f.map} className="h-16" /></li>)}
              </ul>
            </li>
          ))}
        </ul>
      ) : item.href === '/fundamentals' ? (
        <ul className="grid grid-cols-4 gap-6">
          {groups.map(g => (
            <li key={g}>
              <p className="poster mb-2 text-2xl">{g}</p>
              <ul>
                {FUNDAMENTALS.filter(f => f.group === g).map(f => (
                  <li key={f.id}><Link href={`/fundamentals#${f.id}`} onClick={e => follow(e, f.id)} className="-mx-3 flex min-h-10 items-center rounded-ctl px-3 font-medium text-soft hover:bg-raised hover:text-ink">{f.label}</Link></li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid grid-cols-7 gap-2.5">
          {MAPS.map((m, i) => <li key={m.slug} className={i === 0 ? 'col-span-2' : ''}><MapTile href={`${item.href}/${m.slug}`} map={m.name} className="h-[104px]" /></li>)}
        </ul>
      )}
    </div>
  );
}
