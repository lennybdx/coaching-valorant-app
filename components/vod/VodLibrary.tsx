'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { CodeForm } from '@/components/ui/CodeForm';
import { mapSplash } from '@/lib/data/map-art';
import { plural } from '@/lib/format';
import type { TeamSlug } from '@/lib/data/teams';
import { unlockTeam, useTeamAccess } from '@/lib/team-access';

export interface VodEntry { slug: string; map: string; date?: string; rounds: number; good: number; fix: number }
export interface VodTeam { name: string; slug: TeamSlug; reviews: VodEntry[] }

export function VodLibrary({ teams }: { teams: VodTeam[] }) {
  const access = useTeamAccess();
  const [asking, setAsking] = useState<string | null>(null);

  return (
    <div className="mt-8 flex flex-col">
      {teams.map(team => {
        const open = !!access?.unlocked[team.slug];
        return (
          <section key={team.name} className="grid gap-x-8 gap-y-4 border-t border-line py-7 lg:grid-cols-[220px_minmax(0,1fr)]">
            <div>
              <h2 className="title text-2xl">{team.name}</h2>
              <p className="mt-1 text-muted">{plural(team.reviews.length, 'debrief')}</p>
            </div>

            {!access ? <div className="h-11" /> : !open ? (
              asking === team.name ? (
                <div className="max-w-md">
                  <CodeForm label={`${team.name} code`} submitLabel="Unlock" autoFocus onSubmit={code => unlockTeam(code, team.slug)} />
                </div>
              ) : (
                <button type="button" onClick={() => setAsking(team.name)} className="btn btn-md btn-secondary justify-self-start">Enter the team code</button>
              )
            ) : !team.reviews.length ? (
              <p className="text-soft">No debrief yet. The first one will show up here.</p>
            ) : (
              <ul className="grid grid-cols-1 gap-3 min-[440px]:grid-cols-2 sm:gap-4 md:grid-cols-3">
                {team.reviews.map(v => {
                  const splash = mapSplash(v.map);
                  return (
                    <li key={v.slug}>
                      <Link href={`/vod-reviews/${v.slug}`} className="group relative flex h-44 flex-col justify-end overflow-hidden rounded-panel bg-panel p-3.5 sm:h-52 sm:p-4">
                        {splash && <Image src={splash} alt="" fill sizes="(min-width: 768px) 330px, (min-width: 440px) 50vw, 100vw" className="object-cover brightness-[.5] transition-[filter,transform] duration-300 group-hover:brightness-[.7] motion-safe:group-hover:scale-[1.03]" />}
                        <span className="title relative text-2xl leading-none">{v.map}</span>
                        <span className="relative mt-1.5 text-[15px] font-medium">{v.date ? `${v.date}, ` : ''}{plural(v.rounds, 'round')}</span>
                        <span className="relative mt-3 flex flex-wrap gap-1.5 text-sm font-semibold">
                          <span className="rounded-chip bg-ground/85 px-2 py-0.5 text-warn">{v.fix} to fix</span>
                          <span className="rounded-chip bg-ground/85 px-2 py-0.5 text-win">{v.good} good</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
