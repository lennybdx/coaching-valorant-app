import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAgent, portraitOf } from '@/lib/data/agents';
import { FUNDAMENTALS } from '@/lib/data/fundamentals-nav';
import { mapSplash } from '@/lib/data/map-art';
import { teamReviews } from '@/lib/data/vod-reviews';
import { plural } from '@/lib/format';

const PART = 'group relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden px-4 py-8 sm:min-h-[640px] sm:px-6 lg:min-h-[600px] lg:px-8 lg:py-12';
const FIGURE = 'absolute -z-10 aspect-[2048/1860] transition-transform duration-500 motion-safe:group-hover:scale-[1.03]';

/** The two places to learn from, side by side. */
export function LearnBand() {
  return (
    <div className="grid md:grid-cols-2">
      <Link href="/vod-reviews" className={`${PART} min-[1360px]:pl-[calc((100vw-1296px)/2)]`}>
        <Image src={mapSplash('icebox')!} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-20 object-cover brightness-[.45]" />
        <span aria-hidden className={`${FIGURE} -right-[12%] top-3 h-[52%] sm:right-0 sm:h-[60%] md:-right-[8%] md:h-[50%] lg:-right-[24%] lg:top-[-4%] lg:h-[104%] xl:-right-[17%] min-[1700px]:-right-[2%]`}><Image src={portraitOf(getAgent('Sova')!)} alt="" fill sizes="700px" className="object-contain" /></span>
        <h2 className="poster text-[64px] sm:text-[84px] lg:text-[112px]">Watch <br />it back</h2>
        <span className="mt-4 max-w-[30ch] text-lg lg:max-w-[24ch] font-semibold">{plural(teamReviews.length, 'debrief')}, round by round: what was good, what to fix.</span>
        <span className="btn btn-md btn-primary mt-6 self-start">Open VOD reviews <ArrowRight size={17} aria-hidden /></span>
      </Link>
      <Link href="/fundamentals" className={`${PART} bg-brand text-ground`}>
        <span aria-hidden className={`${FIGURE} -right-[12%] top-3 h-[52%] sm:right-0 sm:h-[60%] md:-right-[8%] md:h-[50%] lg:-right-[24%] lg:top-[-4%] lg:h-[104%] xl:-right-[17%] min-[1700px]:-right-[2%]`}><Image src={portraitOf(getAgent('Jett')!)} alt="" fill sizes="700px" className="object-contain" /></span>
        <h2 className="poster text-[64px] sm:text-[84px] lg:text-[112px]">Back to <br />basics</h2>
        <span className="mt-4 max-w-[30ch] text-lg lg:max-w-[24ch] font-semibold">{plural(FUNDAMENTALS.length, 'topic')} to play as five: comms, trading, economy, roles.</span>
        <span className="btn btn-md btn-secondary mt-6 self-start">Open fundamentals <ArrowRight size={17} aria-hidden /></span>
      </Link>
    </div>
  );
}
