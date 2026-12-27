import Image from 'next/image';
import { getAgent } from '@/lib/data/agents';
import { mapMinimap, proxied } from '@/lib/data/map-art';
import { spotsOf } from '@/lib/data/spots';
import type { Scene } from '@/lib/types';

const OPEN = '#6BD08A', DANGER = '#FF7480', SMOKE = '#C6CBD2', US = '#F2F3F5';
const TOKEN = 4.7;

type Point = readonly [number, number];

function Zone({ at, color }: { at: Point; color: string }) {
  return (
    <g>
      <circle cx={at[0]} cy={at[1]} r={8.5} fill={color} fillOpacity={0.32} stroke={color} strokeWidth={0.8} />
      <circle cx={at[0]} cy={at[1]} r={11} fill="none" stroke={color} strokeOpacity={0.35} strokeWidth={0.6} />
    </g>
  );
}

/** Names go under their zone, or above it when a player, another zone or another name is already there. */
function placeLabels(names: string[], spots: Record<string, Point>, players: string[]) {
  const busy: Point[] = [...names, ...players].map(p => spots[p]).filter(Boolean);
  const free = (p: Point) => p[1] < 98 && p[1] > 4 && busy.every(b => Math.abs(b[0] - p[0]) > 12 || Math.abs(b[1] - p[1]) > 7);
  // From the bottom up: the lowest zones have only one side to put their name.
  return names.filter(n => spots[n]).sort((a, b) => spots[b][1] - spots[a][1]).map(name => {
    const [x, y] = spots[name];
    const under: Point = [Math.min(Math.max(x, 11), 89), y + 14.3], above: Point = [under[0], y - 14.3];
    const at = free(under) || (!free(above) && y < 82) ? under : above;
    busy.push(at);
    return { name, at };
  });
}

function Label({ at, name }: { at: Point; name: string }) {
  return (
    <text
      x={at[0]} y={at[1]} dominantBaseline="central" textAnchor="middle" fontSize={5} fontWeight={700}
      fill="#fff" stroke="#15171A" strokeWidth={1.6} strokeLinejoin="round" paintOrder="stroke"
    >
      {name}
    </text>
  );
}

function Move({ points, color }: { points: Point[]; color: string }) {
  if (points.length < 2) return null;
  const [x2, y2] = points[points.length - 1], [x1, y1] = points[points.length - 2];
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = [a + 2.55, a - 2.55].map(t => `${x2 + 4.2 * Math.cos(t)},${y2 + 4.2 * Math.sin(t)}`).join(' ');
  // The line stops inside the arrow head, so that nothing sticks out of its tip.
  const line = [...points.slice(0, -1), [x2 - 2.6 * Math.cos(a), y2 - 2.6 * Math.sin(a)]].map(p => p.join()).join(' ');
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <polyline points={line} stroke="#15171A" strokeWidth={3} />
      <polyline points={line} stroke={color} strokeWidth={1.5} />
      <polygon points={`${x2},${y2} ${head}`} fill={color} stroke="#15171A" strokeWidth={0.5} />
    </g>
  );
}

function Tokens({ list, spots, color, id }: { list: [string | number, string][]; spots: Record<string, Point>; color: string; id: string }) {
  return (
    <>
      {list.map(([who, place], i) => {
        const at = spots[place];
        if (!at) return null;
        const mates = list.filter(t => t[1] === place);
        const shift = (mates.indexOf(list[i]) - (mates.length - 1) / 2) * TOKEN * 1.75;
        const agent = typeof who === 'string' ? getAgent(who) : undefined;
        return (
          <g key={`${id}${i}`} transform={`translate(${at[0] + shift} ${at[1]})`}>
            <circle r={TOKEN} fill="#15171A" />
            {agent
              ? <image href={proxied(agent.icon, 96)} x={-4} y={-4} width={8} height={8} style={{ clipPath: 'circle(50%)' }} />
              : <text textAnchor="middle" dominantBaseline="central" fontSize={5.6} fontWeight={800} fill="#fff">{who}</text>}
            <circle r={TOKEN - 0.4} fill="none" stroke={color} strokeWidth={0.9} />
          </g>
        );
      })}
    </>
  );
}

const say = (list: [string | number, string][]) =>
  list.map(([who, place]) => `${typeof who === 'number' ? `${who} player${who > 1 ? 's' : ''}` : getAgent(who)?.name ?? who} at ${place}`).join(', ');

/** The situation a text describes, drawn on the minimap: who stands where, what is open, what is dangerous. */
export function SituationMap({ map, scene, openLabel = 'Hit here', className = '' }: { map: string; scene: Scene; openLabel?: string; className?: string }) {
  const minimap = mapMinimap(map);
  const spots = spotsOf(map);
  if (!minimap) return null;
  const { them = [], us = [], open = [], danger = [], smoke = [], theirMove = [], ourMove = [], caption } = scene;
  const path = (places: string[]) => places.map(p => spots[p]).filter(Boolean);

  const zones = [...open, ...danger, ...smoke];
  const taken = [...zones, ...them.map(t => t[1]), ...us.map(t => t[1])];
  const sites = Object.keys(spots).filter(p => p.endsWith(' site') && !taken.includes(p));

  // Only what is on the picture is explained under it.
  const legend = [
    open.length && { label: openLabel, tone: 'bg-win/15 text-win' },
    danger.length && { label: 'Watch out', tone: 'bg-loss/15 text-loss' },
    smoke.length && { label: 'Smoke', tone: 'bg-raised text-soft' },
    (them.length || theirMove.length) && { label: theirMove.length ? 'Red: their move' : 'Red: them', tone: 'bg-loss/15 text-loss' },
    (us.length || ourMove.length) && { label: ourMove.length ? 'White: our move' : 'White: us', tone: 'bg-raised text-ink' },
  ].filter(Boolean) as { label: string; tone: string }[];

  const alt = [
    `${map} minimap`, caption, them.length && `opponents: ${say(them)}`, us.length && `us: ${say(us)}`,
    open.length && `${openLabel.toLowerCase()}: ${open.join(', ')}`, danger.length && `watch out: ${danger.join(', ')}`, smoke.length && `smoke: ${smoke.join(', ')}`,
    ...theirMove.map(m => `they go ${m.join(' to ')}`), ...ourMove.map(m => `we go ${m.join(' to ')}`),
  ].filter(Boolean).join('. ');

  return (
    <figure className={`overflow-hidden rounded-panel border border-line bg-panel ${className}`}>
      <div role="img" aria-label={alt} className="relative aspect-square">
        <Image src={minimap} alt="" fill sizes="(min-width: 768px) 420px, 100vw" className="object-contain brightness-[.62]" />
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full font-sans" aria-hidden>
          {sites.map(p => (
            <text key={p} x={spots[p][0]} y={spots[p][1]} textAnchor="middle" dominantBaseline="central" fontSize={8} fontWeight={800} fill="#fff" fillOpacity={0.8}>{p[0]}</text>
          ))}
          {smoke.map(p => spots[p] && <Zone key={p} at={spots[p]} color={SMOKE} />)}
          {danger.map(p => spots[p] && <Zone key={p} at={spots[p]} color={DANGER} />)}
          {open.map(p => spots[p] && <Zone key={p} at={spots[p]} color={OPEN} />)}
          {theirMove.map((m, i) => <Move key={i} points={path(m)} color={DANGER} />)}
          {ourMove.map((m, i) => <Move key={i} points={path(m)} color={US} />)}
          <Tokens list={them} spots={spots} color={DANGER} id="t" />
          <Tokens list={us} spots={spots} color={US} id="u" />
          {placeLabels(zones, spots, [...them, ...us].map(t => t[1])).map(l => <Label key={l.name} {...l} />)}
        </svg>
      </div>
      <figcaption className="flex flex-wrap items-center gap-1.5 border-t border-line p-3 text-sm">
        {caption && <span className="w-full font-medium text-ink">{caption}</span>}
        {legend.map(l => <span key={l.label} className={`rounded-chip px-2 py-0.5 font-semibold ${l.tone}`}>{l.label}</span>)}
      </figcaption>
    </figure>
  );
}
