import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Cake,
  Camera,
  Gift,
  Heart,
  Lock,
  Mail,
  Menu,
  NotebookPen,
  PartyPopper,
  X,
} from 'lucide-react';

interface HeaderProps {
  onCelebrate: () => void;
  onLock?: () => void;
}

const NAV_ITEMS = [
  { href: '#notes', id: 'notes', label: 'Notes', icon: NotebookPen },
  { href: '#gallery', id: 'gallery', label: 'Photos', icon: Camera },
  { href: '#wishes-wall', id: 'wishes-wall', label: 'Wishes', icon: Heart },
  { href: '#surprise', id: 'surprise', label: 'Surprise', icon: Gift },
  { href: '#letter', id: 'letter', label: 'Letter', icon: Mail },
  { href: '#cake', id: 'cake', label: 'Cake', icon: Cake },
] as const;

export function Header({ onCelebrate, onLock }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('notes');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080B]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:gap-8">
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2 whitespace-nowrap shrink-0"
        >
          <span className="font-display text-lg font-semibold tracking-tight text-[#F5F5F4] sm:text-xl">
            Sahil Ali
          </span>
          <span className="rounded-md border border-[#E8B954]/30 bg-[#E8B954]/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#E8B954]">
            29th
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-zinc-400"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#E8B954]' : 'hover:text-[#F5F5F4]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#E8B954]"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Celebrate + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onCelebrate();
              setMobileOpen(false);
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#E8B954] px-3 py-2 text-xs font-semibold text-[#07080B] hover:bg-[#F3CA6B] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer sm:px-3.5"
          >
            <PartyPopper className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Celebrate</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-white/15 bg-[#12151B] text-[#F5F5F4] hover:border-[#E8B954]/50 active:scale-95 transition-all md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4 text-[#E8B954]" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-x-0 top-[63px] bottom-0 z-30 bg-black/65 backdrop-blur-xs md:hidden"
            />

            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-full z-40 border-b border-white/12 bg-[#0B0D12]/98 px-4 py-4 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto max-w-6xl">
                <div className="grid grid-cols-2 gap-2.5">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={() => handleNavClick(item.id)}
                        className={`flex min-h-[46px] items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'border-[#E8B954]/50 bg-[#E8B954]/12 text-[#E8B954]'
                            : 'border-white/10 bg-[#12151C] text-zinc-200 hover:border-[#E8B954]/35 hover:text-[#F5F5F4]'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-[#E8B954]' : 'text-zinc-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-zinc-400">
                  <span className="font-mono text-[11px] text-zinc-400">
                    09 Dec 1997 · Chapter 29
                  </span>
                  {onLock && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onLock();
                      }}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#12151C] px-3 py-1.5 font-medium text-[#E8B954] hover:border-[#E8B954]/40 cursor-pointer"
                    >
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      Lock Vault
                    </button>
                  )}
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
