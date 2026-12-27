import { DAYS, HOURS, type AllAvailability } from '@/lib/hooks/useAvailability';

export interface Window { day: string; from: number; to: number; names: string[] }

/** Longest stretches with the most players online. */
export function bestTimes(all: AllAvailability): { count: number; windows: Window[] } {
  const players = Object.keys(all);
  const at = (day: string, h: number) => players.filter(p => all[p][day]?.includes(h));
  const count = Math.max(0, ...DAYS.flatMap(d => HOURS.map(h => at(d, h).length)));
  if (!count) return { count, windows: [] };

  const windows: Window[] = [];
  for (const day of DAYS) {
    let open: Window | null = null;
    for (const h of HOURS) {
      const names = at(day, h);
      if (names.length === count && open && open.names.join() === names.join()) open.to = h + 1;
      else if (names.length === count) { open = { day, from: h, to: h + 1, names }; windows.push(open); }
      else open = null;
    }
  }
  return { count, windows: windows.sort((a, b) => (b.to - b.from) - (a.to - a.from)).slice(0, 5) };
}
