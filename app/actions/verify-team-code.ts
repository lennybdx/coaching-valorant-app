'use server';

import { cookies } from 'next/headers';
import { TEAMS, type TeamSlug } from '@/lib/data/teams';

const correctCode = (slug: string) => process.env[`CODE_${slug.toUpperCase()}`]?.trim();

function keep(name: string, value: string) {
  cookies().set(name, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
}

/** Finds the team this code belongs to and opens it. `only` limits the search to one team. */
export async function openTeam(code: string, only?: TeamSlug): Promise<TeamSlug | null> {
  const given = String(code).trim();
  const team = TEAMS.find(t => (!only || t.slug === only) && !!given && correctCode(t.slug) === given);
  if (!team) return null;
  keep('team_auth', `${team.slug}:${given}`);
  keep(`team_code_${team.slug}`, given); // lets this browser come back to the team without typing the code again
  return team.slug;
}

/** Goes back to a team whose code was already entered in this browser. */
export async function switchTeam(slug: TeamSlug): Promise<boolean> {
  const code = cookies().get(`team_code_${slug}`)?.value;
  return !!code && (await openTeam(code, slug)) === slug;
}
