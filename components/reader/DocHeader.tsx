import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getAgent, portraitOf } from '@/lib/data/agents';
import { mapSplash } from '@/lib/data/map-art';

interface Props {
  map: string;
  title: string;
  text: string;
  /** Their line-up, shown on the right of the picture. */
  agents?: string[];
  backHref: string;
  backLabel: string;
}

/** Header of an anti-strat or a debrief, over a picture of its map. */
export function DocHeader({ map, title, text, agents = [], backHref, backLabel }: Props) {
  const splash = mapSplash(map);
  return (
    <header className="page pb-6 pt-4 sm:pt-5">
      <Link href={backHref} className="btn btn-sm btn-ghost -ml-3 mb-2"><ArrowLeft size={17} aria-hidden /> {backLabel}</Link>
      <div className="relative flex min-h-[180px] flex-col justify-end overflow-hidden rounded-panel bg-panel p-5 sm:min-h-[260px] sm:p-8">
        {splash && <Image src={splash} alt="" fill priority sizes="(min-width: 1360px) 1296px, 100vw" className="object-cover brightness-[.42]" />}
        {agents.length > 0 && (
          <div className="pointer-events-none absolute inset-y-0 right-0 flex w-[62%] justify-end max-md:hidden lg:w-[58%]" aria-hidden>
            {agents.map(name => {
              const a = getAgent(name);
              return a && (
                <span key={name} className="relative -ml-10 h-full min-w-0 flex-1">
                  <Image src={portraitOf(a)} alt="" fill sizes="420px" className="scale-[1.9] object-contain [transform-origin:50%_12%]" />
                </span>
              );
            })}
          </div>
        )}
        <h1 className="title relative text-4xl leading-[1.05] sm:text-5xl">{title}</h1>
        <p className="relative mt-3 text-[17px] font-medium text-ink">{text}</p>
      </div>
    </header>
  );
}
