'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeftRight, Check, LockKeyhole } from 'lucide-react';
import { CodeForm } from '@/components/ui/CodeForm';
import { Dialog } from '@/components/ui/Dialog';
import { useToast } from '@/components/ui/Toast';
import { TEAMS, teamName, type TeamSlug } from '@/lib/data/teams';
import { leaveSafely } from '@/lib/hooks/useLeaveGuard';
import { goToTeam, unlockTeam, useActiveTeam, useTeamAccess } from '@/lib/team-access';

/** The team on screen, and the way to another one. */
export function TeamSwitch() {
  const router = useRouter();
  const pathname = usePathname();
  const toast = useToast();
  const access = useTeamAccess();
  const active = useActiveTeam();
  const [open, setOpen] = useState(false);
  const [asking, setAsking] = useState<TeamSlug | null>(null);
  const [busy, setBusy] = useState(false);

  function close() { setOpen(false); setAsking(null); }

  /** A strat or a compo exists for one team only: go back to its map. */
  function arrive(slug: TeamSlug) {
    const [section, map, item] = pathname.split('/').filter(Boolean);
    if (item && (section === 'strategies' || section === 'comp')) router.push(`/${section}/${map}`);
    toast(`You are now in the ${teamName(slug)} space`);
  }

  function pick(slug: TeamSlug) {
    if (slug === active) { close(); return; }
    close();
    leaveSafely(async () => {
      if (!access?.unlocked[slug]) { setAsking(slug); setOpen(true); return; }
      setBusy(true);
      try {
        if (await goToTeam(slug)) arrive(slug);
        else { setAsking(slug); setOpen(true); }
      } catch {
        toast('The team could not be changed. Check your connection and try again.', 'error');
      }
      setBusy(false);
    });
  }

  if (active === null) return null;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} disabled={busy} className={`btn h-9 px-3 coarse:h-11 xl:h-11 xl:px-4 ${active ? 'btn-secondary' : 'btn-primary'}`}>
        <span className="sr-only">Change team{active && ', now '}</span>
        {active ? <span className="poster text-xl leading-none">{teamName(active)}</span> : <span aria-hidden className="poster text-lg leading-none">Team code</span>}
        {active && <ArrowLeftRight size={16} className="text-muted" aria-hidden />}
      </button>

      <Dialog open={open} onClose={close} title="Change team">
        <p className="mb-4 text-soft">Strategies, compos, match notes and planning are separate for each team.</p>
        <ul className="grid gap-2">
          {TEAMS.map(t => {
            const unlocked = !!access?.unlocked[t.slug];
            return (
              <li key={t.slug} className={`rounded-ctl border ${t.slug === active ? 'border-edge bg-raised' : 'border-line'}`}>
                {asking === t.slug ? (
                  <div className="p-4">
                    <CodeForm
                      label={`${t.name} team code`}
                      submitLabel="Open"
                      autoFocus
                      onSubmit={async code => {
                        const ok = await unlockTeam(code, t.slug);
                        if (ok) { close(); arrive(t.slug); }
                        return ok;
                      }}
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => pick(t.slug)}
                    aria-current={t.slug === active || undefined}
                    className="flex min-h-14 w-full items-center justify-between gap-4 rounded-ctl px-4 text-left transition-colors duration-150 hover:bg-raised"
                  >
                    <span className="title text-xl">{t.name}</span>
                    <span className="flex items-center gap-2 text-sm font-medium text-muted">
                      {t.slug === active ? <>On screen <Check size={17} className="text-win" aria-hidden /></> : unlocked ? 'Open' : <>Enter the code <LockKeyhole size={16} aria-hidden /></>}
                    </span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </Dialog>
    </>
  );
}
