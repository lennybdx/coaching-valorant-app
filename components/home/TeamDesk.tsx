'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CodeForm } from '@/components/ui/CodeForm';
import { LoadError, Skeletons } from '@/components/ui/States';
import { StratThumb } from '@/components/strategy/StratThumb';
import { getAgent, portraitOf } from '@/lib/data/agents';
import { mapSplash } from '@/lib/data/map-art';
import { getMapBySlug } from '@/lib/data/maps';
import { teamName, type TeamSlug } from '@/lib/data/teams';
import { bestTimes } from '@/lib/best-times';
import { SIDE_LABEL, hour, shortDate } from '@/lib/format';
import { DAYS, useAvailability } from '@/lib/hooks/useAvailability';
import { getResult, useMatchNotes } from '@/lib/hooks/useMatchNotes';
import { useStrategies } from '@/lib/hooks/useStrategies';
import { unlockTeam, useActiveTeam } from '@/lib/team-access';

const WORD = { win: 'Win', loss: 'Loss', draw: 'Draw' } as const;
const TONE = { win: 'text-win', loss: 'text-loss', draw: 'text-soft' } as const;

/** The team space on the home page: what is new when it is open, the code when it is not. */
export function TeamDesk() {
  const team = useActiveTeam();
  if (team === null) return <div className="page min-h-[520px]" aria-busy="true" />;
  return team ? <Desk key={team} team={team} /> : <Locked />;
}

function Locked() {
  return (
    <section aria-labelledby="desk" className="relative isolate overflow-hidden">
      <Image src={mapSplash('haven')!} alt="" fill sizes="100vw" className="-z-10 object-cover brightness-[.4]" />
      <div className="page grid lg:grid-cols-2">
        <div className="py-14 sm:py-20 lg:py-24">
          <h2 id="desk" className="poster text-[56px] sm:text-[84px]">In the team? <br />Come in</h2>
          <p className="mt-5 max-w-[42ch] text-lg font-medium">Your code opens your own strats, compos, match notes and planning. This device stays unlocked for 7 days.</p>
          <div className="mt-7 max-w-md rounded-panel bg-ground p-5"><CodeForm label="Team code" submitLabel="Unlock" onSubmit={unlockTeam} /></div>
        </div>
        <div aria-hidden className="relative max-lg:hidden">
          <span className="absolute -bottom-[42%] left-1/2 aspect-[2048/1860] h-[150%] -translate-x-1/2"><Image src={portraitOf(getAgent('Cypher')!)} alt="" fill sizes="900px" className="object-contain" /></span>
        </div>
      </div>
    </section>
  );
}

function Desk({ team }: { team: TeamSlug }) {
  const matches = useMatchNotes(), strats = useStrategies(), week = useAvailability();
  const all = [matches, strats, week];
  const failed = all.some(s => s.status === 'error');

  return (
    <section aria-labelledby="desk" className="page py-14 sm:py-20">
      <h2 id="desk" className="poster text-[56px] sm:text-[84px]">{teamName(team)} right now</h2>
      {failed ? (
        <div className="mt-8"><LoadError onRetry={() => all.forEach(s => s.reload())} /></div>
      ) : (
        <div className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {matches.status === 'loading' ? <Skeletons count={1} className="h-[340px] sm:h-[440px]" /> : <LastMatch notes={matches.notes} />}
          <div className="grid content-between gap-y-8">
            {strats.status === 'loading' ? <Skeletons count={1} className="h-[200px]" /> : <LastStrat strats={strats.strategies} />}
            {week.status === 'loading' ? <Skeletons count={1} className="h-[200px]" /> : <NextSession all={week.all} />}
          </div>
        </div>
      )}
    </section>
  );
}

function LastMatch({ notes }: { notes: ReturnType<typeof useMatchNotes>['notes'] }) {
  const recent = [...notes].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)).slice(0, 5);
  const last = recent[0];
  const result = last && getResult(last);
  return (
    <Link href={last ? `/match-notes/${last.mapSlug}` : '/match-notes'} className="group relative isolate flex min-h-[340px] flex-col justify-between overflow-hidden rounded-panel p-5 sm:min-h-[440px] sm:p-8">
      <Image src={mapSplash(last?.mapName ?? 'fracture') ?? mapSplash('fracture')!} alt="" fill sizes="(min-width: 1024px) 760px, 100vw" className="-z-10 object-cover brightness-[.42] transition-[filter,transform] duration-300 group-hover:brightness-[.55] motion-safe:group-hover:scale-[1.02]" />
      {last && result ? (
        <>
          <span>
            <span className="block text-lg font-semibold">Last match, {last.mapName}</span>
            <span className="block font-medium">{shortDate(last.date)}</span>
          </span>
          <span>
            <span className="poster block text-[clamp(104px,31vw,200px)] leading-[.8] tabular-nums">{last.atkScore + last.defScore}<span className="px-[.08em]">:</span><span className="sr-only"> to </span>{last.oppScore}</span>
            <span className="poster mt-5 block break-words text-[32px] leading-none sm:text-[44px]"><span className={TONE[result]}>{WORD[result]}</span> vs {last.opponent}</span>
            {recent.length > 1 && (
              <span className="mt-5 flex flex-wrap items-center gap-1.5">
                <span className="mr-1.5 font-medium">Last {recent.length}, newest first</span>
                {recent.map(n => { const r = getResult(n); return <span key={n.id} className={`rounded-chip bg-ground px-2.5 py-1 font-semibold ${TONE[r]}`}>{WORD[r]}</span>; })}
              </span>
            )}
          </span>
        </>
      ) : (
        <span className="mt-auto">
          <span className="poster block text-[52px] sm:text-[72px]">No match yet</span>
          <span className="mt-4 block max-w-[36ch] text-lg font-medium">Write the first score down and it shows up here in big.</span>
        </span>
      )}
    </Link>
  );
}

function LastStrat({ strats }: { strats: ReturnType<typeof useStrategies>['strategies'] }) {
  const last = [...strats].sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
  const map = last && getMapBySlug(last.mapSlug);
  return (
    <Link href={last ? `/strategies/${last.mapSlug}/${last.id}` : '/strategies'} className="group grid grid-cols-[minmax(0,1fr)_150px] items-center gap-5 sm:grid-cols-[minmax(0,1fr)_210px]">
      <span className="min-w-0">
        <span className="block font-medium text-soft">{last ? 'Newest strat' : 'Strat book'}</span>
        <span className="poster mt-2 block break-words text-[34px] leading-[.95] group-hover:text-brand sm:text-[42px]">{last ? last.name : 'Draw the first strat'}</span>
        <span className="mt-2.5 block text-soft">{last ? `${last.mapName}, ${SIDE_LABEL[last.side].toLowerCase()}` : 'Pick a map, place the agents, save.'}</span>
      </span>
      <span className="block rounded-panel bg-panel p-2 transition-colors duration-150 group-hover:bg-raised">
        <StratThumb mapImage={(map ?? getMapBySlug('ascent')!).displayIcon} shapes={last?.shapes ?? []} />
      </span>
    </Link>
  );
}

function NextSession({ all }: { all: ReturnType<typeof useAvailability>['all'] }) {
  const { count, windows } = bestTimes(all);
  const players = Object.keys(all).length;
  // The next one from today, not the longest of the week.
  const today = (new Date().getDay() + 6) % 7;
  const away = (day: string) => (DAYS.indexOf(day) - today + 7) % 7;
  const next = count > 1 ? [...windows].sort((a, b) => away(a.day) - away(b.day) || a.from - b.from)[0] : undefined;
  return (
    <Link href="/planning" className="group block border-t border-line pt-7">
      <span className="block font-medium text-soft">{next ? 'Best time to play' : 'Planning'}</span>
      <span className="poster mt-2 block text-[52px] group-hover:text-brand sm:text-[72px]">{next ? <>{away(next.day) === 0 ? 'Today' : next.day} <br />{hour(next.from)} to {hour(next.to)}</> : 'When do we play?'}</span>
      <span className="mt-3 block text-lg text-soft">
        {next ? (count === players ? `All ${players} players are available` : `${count} of ${players} players are available`) : 'Add your hours, and the best time for everyone shows up here.'}
      </span>
    </Link>
  );
}
