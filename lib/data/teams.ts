/**
 * One code per team: a team called `atlas` here needs the variable CODE_ATLAS on the host.
 * Strategies, compos, match notes and planning belong to the team whose code was entered.
 */
export const TEAMS = [
  { name: 'ROZ', slug: 'roz' },
  { name: 'Atlas', slug: 'atlas' },
] as const;

export type TeamSlug = typeof TEAMS[number]['slug'];

export const teamName = (slug: string) => TEAMS.find(t => t.slug === slug)?.name ?? '';
