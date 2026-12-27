'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SituationMap } from '@/components/situation/SituationMap';

export interface OpponentFile { slug: string; opponent: string; map: string; open: string[]; lines: string[] }

/** Pick an opponent, then a map: where they are weak, before opening the whole plan. */
export function OpponentBoard({ files }: { files: OpponentFile[] }) {
  const [slug, setSlug] = useState(files[0].slug);
  const file = files.find(f => f.slug === slug)!;
  const names = Array.from(new Set(files.map(f => f.opponent)));

  return (
    <section aria-labelledby="opponents" className="bg-panel">
      <div className="page grid gap-x-14 gap-y-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
        <div>
          <h2 id="opponents" className="poster text-[56px] sm:text-[84px]">Who do we play?</h2>
          <ul className="mt-7">
            {names.map(name => {
              const on = file.opponent === name, own = files.filter(f => f.opponent === name);
              return (
                <li key={name} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line py-4">
                  <button type="button" aria-pressed={on} onClick={() => { if (!on) setSlug(own[0].slug); }} className={`poster min-h-11 rounded-chip text-left text-[36px] leading-none transition-colors duration-150 sm:text-[46px] ${on ? 'text-brand' : 'hover:text-brand'}`}>{name}</button>
                  <span role="group" aria-label={`${name}, maps`} className="flex flex-wrap gap-1.5">
                    {own.map(f => (
                      <button key={f.slug} type="button" aria-pressed={f.slug === slug} onClick={() => setSlug(f.slug)} className={`btn h-11 px-4 text-[15px] ${f.slug === slug ? 'btn-primary' : 'btn-secondary'}`}>{f.map}</button>
                    ))}
                  </span>
                </li>
              );
            })}
          </ul>
          <div aria-live="polite" className="border-t border-line pt-6">
            <p className="max-w-[44ch] text-xl font-medium leading-snug sm:text-2xl lg:min-h-[4.2em]">{file.lines[0]}</p>
            <Link href={`/anti-strats/${file.slug}`} className="btn btn-md btn-primary mt-6">Plan vs {file.opponent} on {file.map} <ArrowRight size={17} aria-hidden /></Link>
          </div>
        </div>
        <SituationMap key={slug} map={file.map} scene={{ open: file.open, caption: `${file.opponent} on ${file.map}` }} className="!bg-ground motion-safe:animate-pop" />
      </div>
    </section>
  );
}
