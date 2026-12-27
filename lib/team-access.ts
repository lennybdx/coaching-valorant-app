import { useSyncExternalStore } from 'react';
import { openTeam, switchTeam } from '@/app/actions/verify-team-code';
import { TEAMS, type TeamSlug } from '@/lib/data/teams';

/**
 * Front-side memory of which team codes were entered.
 *
 * The server answers for one team at a time, the one in its `team_auth` cookie (7 days).
 * `cookieTeam` mirrors that cookie, so the app never shows one team's pages while
 * the server answers for another.
 */
const KEY = 'team_access';
const WEEK = 7 * 24 * 60 * 60 * 1000;

interface Access {
  unlocked: Record<string, number>; // team slug -> expiry timestamp
  cookieTeam: string;
}

const EMPTY: Access = { unlocked: {}, cookieTeam: '' };
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cached: Access = EMPTY;

function read(): Access {
  let raw: string | null = null;
  try { raw = localStorage.getItem(KEY); } catch { return cached; }
  if (raw === cachedRaw) return cached;
  cachedRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(raw) as Partial<Access>) : EMPTY;
    const now = Date.now();
    cached = {
      unlocked: Object.fromEntries(Object.entries(parsed.unlocked ?? {}).filter(([, exp]) => exp > now)),
      cookieTeam: parsed.cookieTeam ?? '',
    };
  } catch {
    cached = EMPTY;
  }
  return cached;
}

function write(next: Access) {
  const raw = JSON.stringify(next);
  try { localStorage.setItem(KEY, raw); } catch { /* private mode: keep it in memory */ }
  cachedRaw = raw;
  cached = next;
  listeners.forEach(l => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

/** Opens the team this code belongs to. With `only`, the code of another team is refused. */
export async function unlockTeam(code: string, only?: TeamSlug): Promise<boolean> {
  const slug = await openTeam(code, only);
  if (slug) write({ unlocked: { ...read().unlocked, [slug]: Date.now() + WEEK }, cookieTeam: slug });
  return !!slug;
}

/** Shows another team already opened on this device. False when its code has to be entered again. */
export async function goToTeam(slug: TeamSlug): Promise<boolean> {
  const ok = await switchTeam(slug);
  const { unlocked, cookieTeam } = read();
  if (ok) {
    write({ unlocked, cookieTeam: slug });
  } else {
    const rest = { ...unlocked };
    delete rest[slug];
    write({ unlocked: rest, cookieTeam });
  }
  return ok;
}

/** The server refused the cookie: ask for the code again. */
export function endTeamAccess() {
  const { unlocked, cookieTeam } = read();
  const rest = { ...unlocked };
  delete rest[cookieTeam];
  write({ unlocked: rest, cookieTeam: '' });
}

/** null until the browser has answered (server render and hydration). */
export function useTeamAccess(): Access | null {
  return useSyncExternalStore<Access | null>(subscribe, read, () => null);
}

/** null while loading, '' when locked, or the team slug. */
export function useActiveTeam(): TeamSlug | '' | null {
  const access = useTeamAccess();
  if (!access) return null;
  const { cookieTeam, unlocked } = access;
  return TEAMS.find(t => t.slug === cookieTeam && unlocked[t.slug])?.slug ?? '';
}
