'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, LockKeyhole, LockKeyholeOpen, Menu, Search, X } from 'lucide-react';
import { NavPanel, hasPanel } from '@/components/layout/NavPanel';
import { TeamSwitch } from '@/components/layout/TeamSwitch';
import { useCoach } from '@/components/ui/CoachMode';
import { mapSplash } from '@/lib/data/map-art';
import { NAV } from '@/lib/nav';

const CommandPalette = dynamic(() => import('@/components/layout/CommandPalette'), { ssr: false });

/** One landscape per section in the phone menu. */
const MENU_ART: Record<string, string> = {
  '/strategies': 'ascent', '/comp': 'lotus', '/match-notes': 'pearl', '/planning': 'sunset',
  '/anti-strats': 'haven', '/vod-reviews': 'icebox', '/fundamentals': 'bind',
};

function Logo() {
  return (
    <Link href="/" className="group flex h-full shrink-0 items-center gap-3" aria-label="Eden1 Coaching, home">
      <span className="slant grid h-9 w-[52px] place-items-center bg-brand transition-colors duration-150 group-hover:bg-ink xl:h-11 xl:w-16">
        <svg viewBox="14 18 72 66" className="h-[18px] w-auto xl:h-[22px]" aria-hidden><path d="M14 18h26l10 42 10-42h26L50 84Z" fill="#15171A" /></svg>
      </span>
      <span className="poster text-[26px] leading-none max-[359px]:hidden xl:text-[30px]">Eden1 <span className="text-soft max-[479px]:hidden xl:hidden 2xl:inline">Coaching</span></span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const coach = useCoach();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [panel, setPanel] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const bar = useRef<HTMLElement>(null);
  const closeSearch = useCallback(() => setSearch(false), []);

  /** A short wait, so that crossing the bar opens nothing and leaving it for a moment closes nothing. */
  const later = useCallback((next: string | null, wait: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPanel(next), wait);
  }, []);
  const now = useCallback((next: string | null) => { clearTimeout(timer.current); setPanel(next); }, []);

  useEffect(() => { setMenu(false); setSearch(false); now(null); }, [pathname, now]);
  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement;
      const typing = el.closest('input, textarea, select, [contenteditable]');
      if ((e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        now(null);
        setSearch(true);
      }
      if (e.key === 'Escape') {
        // Focus must not disappear with the panel it was in.
        if (bar.current?.querySelector('#nav-panel')?.contains(document.activeElement)) bar.current.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
        setMenu(false);
        now(null);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [now]);

  useEffect(() => {
    if (!panel) return;
    const outside = (e: Event) => { if (!bar.current?.contains(e.target as Node)) now(null); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [panel, now]);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menu]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const coachLabel = coach.on ? 'Leave coach mode' : 'Coach mode';
  const CoachIcon = coach.on ? LockKeyholeOpen : LockKeyhole;
  const opened = NAV.find(n => n.href === panel);

  return (
    <header
      ref={bar}
      onPointerLeave={e => { if (e.pointerType === 'mouse') later(null, 180); }}
      className="sticky top-0 z-50 border-b border-line bg-ground"
    >
      <a href="#content" className="btn btn-md btn-primary absolute left-4 top-2 z-10 -translate-y-20 focus:translate-y-0">Skip to content</a>

      <div className="flex h-nav items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Main" className="ml-2 hidden h-full items-center xl:flex min-[1440px]:ml-5">
          {NAV.map(({ href, label }) => {
            const active = isActive(href), open = panel === href, more = hasPanel(href);
            return (
              <div
                key={href}
                className="group relative flex h-full items-center"
                onPointerEnter={e => { if (e.pointerType === 'mouse') later(more ? href : null, panel ? 60 : 130); }}
              >
                <span aria-hidden className={`slant absolute inset-x-0 inset-y-3.5 transition-colors duration-150 ${active ? 'bg-brand' : open ? 'bg-lifted' : 'group-hover:bg-raised'}`} />
                <Link
                  href={href}
                  onClick={() => now(null)}
                  aria-current={active ? 'page' : undefined}
                  className={`poster relative flex h-11 items-center whitespace-nowrap rounded-chip pl-3 text-[17px] leading-none min-[1440px]:pl-[18px] min-[1440px]:text-[19px] ${more ? '' : 'pr-3 min-[1440px]:pr-[18px]'} ${active ? 'text-ground' : 'text-ink'}`}
                >
                  {label}
                </Link>
                {more && (
                  <button
                    type="button"
                    onClick={() => now(open ? null : href)}
                    aria-expanded={open}
                    aria-controls="nav-panel"
                    aria-label={`${label}: ${open ? 'close' : 'open'} the list`}
                    className={`relative grid h-11 w-[26px] place-items-center rounded-chip pr-1 ${active ? 'text-ground' : 'text-muted hover:text-ink'}`}
                  >
                    <ChevronDown size={16} className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                )}
              </div>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2" onPointerEnter={e => { if (e.pointerType === 'mouse') later(null, 120); }}>
          <button type="button" onClick={() => setSearch(true)} aria-label="Search" title="Search ( / )" className="btn btn-icon btn-ghost max-sm:hidden xl:size-11">
            <Search size={20} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => (coach.on ? coach.leave() : coach.request())}
            aria-pressed={coach.on}
            aria-label={coachLabel}
            title={coachLabel}
            className={`btn hidden h-9 px-2.5 text-sm xl:max-2xl:px-3 coarse:h-11 sm:inline-flex xl:h-11 ${coach.on ? 'border border-win/40 bg-win/10 text-win hover:bg-win/20' : 'btn-ghost'}`}
          >
            <CoachIcon size={19} aria-hidden /> <span className="xl:hidden 2xl:inline">{coach.on ? 'Coach mode on' : 'Coach mode'}</span>
          </button>
          <TeamSwitch />
          <button
            type="button"
            onClick={() => setMenu(m => !m)}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            className="btn btn-icon btn-ghost xl:hidden"
          >
            {menu ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>
        </div>
      </div>

      {opened && (
        <div id="nav-panel" onPointerEnter={() => clearTimeout(timer.current)} onClick={e => { if ((e.target as HTMLElement).closest('a')) now(null); }} className="absolute inset-x-0 top-full hidden border-y border-line bg-panel shadow-[0_24px_48px_rgb(0_0_0/.45)] motion-safe:animate-drop xl:block">
          <NavPanel item={opened} />
        </div>
      )}

      {menu && (
        <nav id="mobile-menu" aria-label="Main" className="fixed inset-x-0 bottom-0 top-nav z-50 overflow-y-auto bg-ground px-4 pb-8 pt-4 motion-safe:animate-drop sm:px-6 xl:hidden">
          <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-2.5">
            {NAV.map(({ href, label }, i) => (
              <li key={href} className={i === 0 ? 'col-span-2' : ''}>
                <Link
                  href={href}
                  onClick={() => setMenu(false)}
                  aria-current={isActive(href) ? 'page' : undefined}
                  className={`relative flex h-[116px] items-end overflow-hidden rounded-panel p-2.5 sm:h-32 ${isActive(href) ? 'outline outline-2 outline-offset-2 outline-brand' : ''}`}
                >
                  <Image src={mapSplash(MENU_ART[href])!} alt="" fill sizes={i === 0 ? '100vw' : '50vw'} className="object-cover brightness-75" />
                  <span className={`poster relative rounded-chip px-2.5 py-2 text-[21px] sm:text-[23px] leading-none ${isActive(href) ? 'bg-brand text-ground' : 'bg-ground'}`}>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2.5 sm:hidden">
            <button type="button" onClick={() => { setMenu(false); setSearch(true); }} className="btn btn-md btn-secondary w-full">
              <Search size={18} aria-hidden /> Search
            </button>
            <button
              type="button"
              onClick={() => { setMenu(false); if (coach.on) coach.leave(); else coach.request(); }}
              className="btn btn-md btn-secondary w-full"
            >
              <CoachIcon size={18} aria-hidden /> {coachLabel}
            </button>
          </div>
        </nav>
      )}

      {search && <CommandPalette onClose={closeSearch} />}
    </header>
  );
}
