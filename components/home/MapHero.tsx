'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { getAgent, portraitOf } from '@/lib/data/agents';
import { mapSplash } from '@/lib/data/map-art';
import { MAPS } from '@/lib/data/maps';
import { useCompos } from '@/lib/hooks/useCompos';

interface Opponent { name: string; files: { slug: string; map: string }[] }

/** Who stands on each map when the team has saved no compo for it. Scenery, not advice: no name is written. */
const CAST: Record<string, string[]> = {
  ascent: ['Killjoy', 'Sova', 'Jett', 'Omen', 'KAY/O'],
  haven: ['Phoenix', 'Sage', 'Breach', 'Astra', 'Cypher'],
  split: ['Raze', 'Skye', 'Cypher', 'Viper', 'Jett'],
  breeze: ['Viper', 'Yoru', 'Sova', 'Chamber', 'Jett'],
  fracture: ['Neon', 'Brimstone', 'Breach', 'Fade', 'Chamber'],
  pearl: ['Reyna', 'Killjoy', 'Harbor', 'Fade', 'Phoenix'],
  lotus: ['Raze', 'Omen', 'Fade', 'Killjoy', 'Viper'],
  bind: ['Raze', 'Brimstone', 'Skye', 'Viper', 'Gekko'],
  abyss: ['Jett', 'Deadlock', 'Sova', 'Astra', 'Yoru'],
  corrode: ['Yoru', 'Veto', 'Sova', 'Omen', 'Neon'],
  sunset: ['Gekko', 'Cypher', 'Neon', 'Omen', 'Breach'],
  icebox: ['Sage', 'Sova', 'Jett', 'Viper', 'Killjoy'],
  summit: ['Phoenix', 'Tejo', 'Deadlock', 'Miks', 'Skye'],
};

/**
 * Front row first: centre, then left, right, and the two at the back. `wide` leaves room for the title.
 * The height follows the smaller side of the frame, so that nobody hides the face next to them.
 */
const PLACES = [
  { x: '50%', wide: '57%', h: 'min(150cqh, 108cqw)', y: '37%', z: 30, dim: 1, phone: true },
  { x: '29%', wide: '37%', h: 'min(138cqh, 99cqw)', y: '36%', z: 20, dim: 0.88, phone: true },
  { x: '71%', wide: '76%', h: 'min(138cqh, 99cqw)', y: '36%', z: 20, dim: 0.88, phone: true },
  { x: '7%', wide: '19%', h: 'min(126cqh, 91cqw)', y: '35%', z: 10, dim: 0.68, phone: false },
  { x: '93%', wide: '95%', h: 'min(126cqh, 91cqw)', y: '35%', z: 10, dim: 0.68, phone: false },
];

/** Shown once loaded, so that a slow image never leaves a hole: what was there before stays under it. */
function Backdrop({ map, first }: { map: string; first: boolean }) {
  const [ready, setReady] = useState(first);
  return (
    <Image
      src={mapSplash(map)!} alt="" fill priority={first} sizes="100vw" onLoad={() => setReady(true)}
      className={`object-cover brightness-[.46] transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}

function Figure({ name, place, i, first }: { name: string; place: typeof PLACES[number]; i: number; first: boolean }) {
  const [ready, setReady] = useState(first);
  const agent = getAgent(name);
  if (!agent) return null;
  return (
    <span
      className={`absolute bottom-0 left-[--x] aspect-[2048/1860] lg:left-[--wide] ${place.phone ? '' : 'max-sm:hidden'}`}
      style={{ '--x': place.x, '--wide': place.wide, height: place.h, transform: `translate(-50%, ${place.y})`, zIndex: place.z } as React.CSSProperties}
    >
      <span className={`absolute inset-0 transition-opacity duration-300 ${ready ? 'opacity-100 motion-safe:animate-step' : 'opacity-0'}`} style={{ animationDelay: `${i * 35}ms`, animationFillMode: 'backwards' }}>
        <Image src={portraitOf(agent)} alt="" fill sizes="(min-width: 1024px) 900px, 520px" priority={first && i === 0} onLoad={() => setReady(true)} className="object-contain" style={{ filter: `brightness(${place.dim})` }} />
      </span>
    </span>
  );
}

/** Choose a map on the first screen: the scene changes, and every page of that map is one click away. */
export function MapHero({ opponents }: { opponents: Opponent[] }) {
  const [slug, setSlug] = useState(MAPS[0].slug);
  const [layers, setLayers] = useState([MAPS[0].slug]);
  const { compos } = useCompos(); // stays empty while the team space is locked
  const strip = useRef<HTMLUListElement>(null);
  const map = MAPS.find(m => m.slug === slug)!;

  const compo = compos.find(c => c.mapSlug === slug && c.agents.length >= 3);
  const cast = compo ? compo.agents.map(a => a.agentName) : CAST[slug];
  const files = opponents.flatMap(o => o.files.filter(f => f.map === map.name).map(f => ({ slug: f.slug, name: o.name })));

  function show(next: string) {
    setSlug(next);
    setLayers(prev => [...prev.filter(s => s !== next).slice(-1), next]);
  }

  // Keep the chosen map in view on the phone strip, without moving the page.
  useEffect(() => {
    const list = strip.current, el = list?.querySelector<HTMLElement>('[aria-pressed="true"]')?.parentElement;
    if (list && el && list.scrollWidth > list.clientWidth) list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [slug]);

  return (
    <section aria-label="Choose a map" className="relative isolate overflow-hidden border-b border-line">
      <div className="absolute inset-0 -z-10 max-lg:bottom-auto max-lg:h-[300px] sm:max-lg:h-[400px]">
        {layers.map((s, i) => <Backdrop key={s} map={s} first={i === 0 && s === MAPS[0].slug && layers.length === 1} />)}
      </div>

      <div className="page relative lg:flex lg:h-[clamp(500px,calc(100dvh-var(--nav)-132px),760px)] lg:items-center">
        <div aria-hidden style={{ containerType: 'size' }} className="relative h-[300px] overflow-hidden max-lg:-mx-4 sm:h-[400px] sm:max-lg:-mx-6 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%] lg:overflow-visible">
          {cast.slice(0, 5).map((name, i) => <Figure key={`${slug}-${name}`} name={name} place={PLACES[i]} i={i} first={slug === MAPS[0].slug && !compo} />)}
        </div>

        <div className="relative z-40 max-lg:pb-7 max-lg:pt-6 lg:max-w-[600px]">
          <h1 className="poster text-[clamp(60px,19.5vw,120px)] lg:text-[clamp(104px,10.2vw,158px)]">Eden1 <br />Coaching <br />Hub</h1>
          <p className="mt-5 max-w-[34ch] text-lg font-medium lg:text-xl">Strats, compos, anti-strats and debriefs. All the team&apos;s work in one place.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href={`/strategies/${slug}`} className="btn btn-md btn-primary">{map.name} strats <ArrowRight size={17} aria-hidden /></Link>
            <Link href={`/comp/${slug}`} className="btn btn-md btn-secondary">Compos</Link>
            <Link href={`/match-notes/${slug}`} className="btn btn-md btn-secondary">Match notes</Link>
            {files.map(f => <Link key={f.slug} href={`/anti-strats/${f.slug}`} className="btn btn-md btn-secondary">Beat {f.name}</Link>)}
          </div>
        </div>

        {compo && (
          <Link href={`/comp/${slug}`} className="absolute z-40 flex min-h-11 items-center rounded-ctl bg-ground px-4 font-semibold hover:bg-raised max-lg:right-4 max-lg:top-4 lg:bottom-5 lg:right-8">Our compo: {compo.name}</Link>
        )}
      </div>

      <div className="relative z-40 border-t border-line bg-ground">
        <ul ref={strip} aria-label="Maps" className="relative mx-auto flex max-w-[1480px] gap-0 overflow-x-auto px-4 py-4 [scrollbar-width:none] sm:px-6 lg:px-8">
          {MAPS.map(m => {
            const on = m.slug === slug;
            return (
              <li key={m.slug} className="min-w-[108px] flex-1 lg:min-w-[92px]">
                <button type="button" aria-pressed={on} onClick={() => show(m.slug)} className="group block h-[88px] w-full rounded-chip lg:h-[98px]">
                  <span className="slant relative -mx-[3px] flex h-full items-end overflow-hidden bg-panel">
                    <Image src={mapSplash(m.name)!} alt="" fill sizes="200px" className={`object-cover transition-[filter,transform] duration-200 ${on ? 'brightness-100' : 'brightness-[.5] group-hover:brightness-90 motion-safe:group-hover:scale-105'}`} />
                    <span className={`poster relative w-full py-2 pl-3 pr-2 text-left text-[19px] leading-none transition-colors duration-200 ${on ? 'bg-brand text-ground' : 'text-ink'}`}>{m.name}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
