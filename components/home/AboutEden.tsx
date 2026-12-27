import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { getAgent, portraitOf } from '@/lib/data/agents';
import { antiStrats } from '@/lib/data/anti-strats';
import { FUNDAMENTALS } from '@/lib/data/fundamentals-nav';
import { mapSplash } from '@/lib/data/map-art';
import { vodReviews } from '@/lib/data/vod-reviews';

/** In order. Only real results: nothing is rounded up. */
const CAREER = [
  { result: '2 years', where: 'IGL player', detail: 'In-game leader before moving into coaching', when: '2024 to 2025' },
  { result: 'Top 8', where: 'Everlasting', detail: 'Game Changers EMEA, Cash Cup March', when: '2026, EMEA' },
  { result: 'Promo prep', where: 'Twisted Saints X', detail: 'Preparation for promotion and relegation', when: '2026, EMEA' },
  { result: 'Top 5–6', where: 'ROZ', detail: 'Game Changers SEA, Split 2 Main Event', when: '2026, APAC' },
];

const METHOD = [
  { title: 'Before the match', text: 'I study the opponent on each map: their setups, their habits, and the plan to beat them.', count: antiStrats.length, unit: 'anti-strats in this hub' },
  { title: 'During the round', text: 'Everyone calls, everyone trades. The team has one clear plan for each moment of the round.', count: FUNDAMENTALS.length, unit: 'fundamentals written down' },
  { title: 'After the match', text: 'We go through the game round by round and leave with the points to fix.', count: vodReviews.length, unit: 'full debriefs' },
];

/** Built like the first screen: one agent on a map, the results under it, then how the work goes. */
export function AboutEden() {
  return (
    <section id="eden1" aria-labelledby="eden1-title" className="border-t border-line">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 max-lg:bottom-auto max-lg:h-[300px] sm:max-lg:h-[400px]">
          <Image src={mapSplash('lotus')!} alt="" fill sizes="100vw" className="object-cover brightness-[.46]" />
        </div>
        <div className="page relative lg:flex lg:min-h-[680px] lg:items-center lg:py-16">
          <div aria-hidden className="relative h-[300px] overflow-hidden max-lg:-mx-4 sm:h-[400px] sm:max-lg:-mx-6 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2 lg:overflow-visible">
            <span className="absolute bottom-0 left-1/2 aspect-[2048/1860] h-[165%] -translate-x-1/2 translate-y-[43%]">
              <Image src={portraitOf(getAgent('Brimstone')!)} alt="" fill sizes="(min-width: 1024px) 1200px, 720px" className="object-contain" />
            </span>
          </div>
          <div className="relative max-lg:pb-10 max-lg:pt-6 lg:max-w-[640px]">
            <h2 id="eden1-title" className="poster text-[clamp(100px,34vw,220px)] lg:text-[clamp(200px,18vw,260px)]">Eden1</h2>
            <p className="poster mt-5 text-[34px] leading-[.95] sm:text-[46px] lg:max-w-[420px] lg:text-[42px] xl:max-w-none xl:text-[52px]">I called the rounds as an IGL. Now I coach teams in Valorant Game Changers.</p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a href="https://x.com/Edenn_FPS" target="_blank" rel="noopener noreferrer" className="btn btn-md btn-primary">Contact me on X <ArrowUpRight size={17} aria-hidden /></a>
              <a href="https://www.vlr.gg/player/4604/eden1" target="_blank" rel="noopener noreferrer" className="btn btn-md btn-secondary">VLR.gg profile <ArrowUpRight size={17} aria-hidden /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-y border-line bg-ground">
        <ol className="page grid grid-cols-2 gap-x-6 gap-y-9 py-10 sm:py-12 lg:grid-cols-[1fr_.8fr_1.35fr_1fr]">
          {CAREER.map(c => (
            <li key={c.where}>
              <p className="poster whitespace-nowrap text-[clamp(24px,7.7vw,60px)] text-brand lg:text-[clamp(44px,4.4vw,64px)]">{c.result}</p>
              <p className="poster mt-3 text-[22px] leading-none sm:text-[26px]">{c.where}</p>
              <p className="mt-2.5 text-soft">{c.detail}</p>
              <p className="mt-1 text-[15px] text-muted">{c.when}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="bg-panel">
        <div className="page py-14 sm:py-20">
          <h3 className="poster text-[56px] sm:text-[84px]">How I work</h3>
          <dl className="mt-8">
            {METHOD.map(m => (
              <div key={m.title} className="grid items-center gap-x-10 gap-y-3 border-t border-line py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_220px]">
                <dt className="poster text-[36px] leading-[.92] sm:text-[46px]">{m.title}</dt>
                <dd className="max-w-[46ch] text-lg text-soft">{m.text}</dd>
                <dd className="flex items-baseline gap-3 md:block">
                  <span className="poster text-[64px] tabular-nums md:block md:text-[84px]">{m.count}</span>
                  <span className="font-semibold md:mt-1 md:block">{m.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
