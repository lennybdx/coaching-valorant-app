import { SituationMap } from '@/components/situation/SituationMap';
import { AgentAvatar } from '@/components/ui/AgentAvatar';
import { getAgent } from '@/lib/data/agents';
import { clean } from '@/lib/format';
import type { AntiStrat, AntiStratSection } from '@/lib/types';

function Cast({ agents }: { agents?: string[] }) {
  if (!agents?.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
      {agents.map(name => {
        const a = getAgent(name);
        return (
          <li key={name} className="flex items-center gap-2.5 font-medium text-soft">
            {a && <AgentAvatar icon={a.icon} role={a.role} size={44} />}
            {a?.name ?? name}
          </li>
        );
      })}
    </ul>
  );
}

/** The two or three things to remember, with the places to hit on a large map. */
export function WeakSpots({ id, strat }: { id: string; strat: AntiStrat }) {
  return (
    <section id={id} className="scroll-mt-8 pt-6 lg:scroll-mt-0 lg:pt-1">
      <h2 className="title mb-4 text-[26px] leading-tight sm:text-3xl">Where they are weak</h2>
      <div className="grid gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
        <SituationMap map={strat.map} scene={{ open: strat.flaws.open }} />
        <ol className="grid gap-6">
          {strat.flaws.lines.map((line, i) => (
            <li key={i} className="grid grid-cols-[36px_minmax(0,1fr)] items-baseline gap-x-2">
              <span className="score text-4xl leading-none text-win" aria-hidden>{i + 1}</span>
              <p className="text-lg font-medium leading-snug text-ink sm:text-xl sm:leading-snug">{line}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** One topic of an anti-strat, read like a briefing: where, what, why. */
export function Briefing({ id, map, section }: { id: string; map: string; section: AntiStratSection }) {
  return (
    <section id={id} className="scroll-mt-8 pt-12 lg:scroll-mt-0">
      <h2 className="title mb-4 text-[26px] leading-tight sm:text-3xl">{section.title}</h2>
      {section.kind === 'cards' ? (
        <dl className="divide-y divide-line border-y border-line">
          {section.cards.map((c, i) => (
            <div key={i} className="grid gap-x-8 gap-y-1.5 py-6 xl:grid-cols-[130px_minmax(0,1fr)]">
              <dt className="font-semibold text-muted xl:pt-0.5">{clean(c.label)}</dt>
              <dd className={c.scene ? 'grid gap-x-8 gap-y-5 md:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_340px]' : ''}>
                <div>
                  <h3 className="title text-lg leading-snug sm:text-xl">{c.heading}</h3>
                  <p className="mt-1.5 max-w-read leading-relaxed text-soft">{c.text}</p>
                  <Cast agents={c.agents} />
                </div>
                {c.scene && <SituationMap map={map} scene={c.scene} />}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="flex flex-col gap-10">
          {section.blocks.map((b, i) => (
            <div key={i} className={b.scene ? 'grid gap-x-8 gap-y-5 md:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_400px]' : ''}>
              <div>
                {!section.title.endsWith(clean(b.blockTitle)) && <h3 className="title mb-3 text-lg sm:text-xl">{clean(b.blockTitle)}</h3>}
                <ul className="max-w-read list-disc space-y-2.5 pl-5 leading-relaxed text-soft marker:text-muted">
                  {b.items.map((item, j) => <li key={j}>{item}</li>)}
                </ul>
                <Cast agents={b.agents} />
              </div>
              {b.scene && <SituationMap map={map} scene={b.scene} className="self-start" />}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
