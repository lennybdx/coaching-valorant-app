'use client';

import { Fragment } from 'react';
import { LockKeyhole } from 'lucide-react';
import { CodeForm } from '@/components/ui/CodeForm';
import { unlockTeam, useActiveTeam } from '@/lib/team-access';

/** Asks for the team code in place, so a shared link opens the right page once unlocked. The code tells which team. */
export function TeamGate({ children }: { children: React.ReactNode }) {
  const team = useActiveTeam();

  if (team === null) {
    return <main className="page min-h-[70dvh] py-10" aria-busy="true"><span className="sr-only">Loading</span></main>;
  }
  // The key starts the page again when the team changes: nothing of one team stays on screen for the other.
  if (team) return <Fragment key={team}>{children}</Fragment>;

  return (
    <main className="page grid min-h-[calc(100dvh-var(--nav))] place-items-center py-10">
      <div className="w-full max-w-md">
        <LockKeyhole size={28} className="mb-5 text-brand" aria-hidden />
        <h1 className="title text-3xl">Team space</h1>
        <p className="mb-7 mt-3 text-soft">
          Your team code opens your own strategies, compos, match notes and planning. This device stays unlocked for 7 days.
        </p>
        <CodeForm label="Team code" submitLabel="Unlock" autoFocus onSubmit={unlockTeam} />
      </div>
    </main>
  );
}
