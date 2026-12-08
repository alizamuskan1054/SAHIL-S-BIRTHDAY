import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Cake,
  Camera,
  ChevronRight,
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
  const [sidebarOpen, setSidebarOpen] = useState(false);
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
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setSidebarOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#07080B]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:gap-8">
          <a
            href="#top"
            onClick={() => setSidebarOpen(false)}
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

          {/* Right Actions: Celebrate + Mobile Sidebar Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onCelebrate();
                setSidebarOpen(false);
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#E8B954] px-3 py-2 text-xs font-semibold text-[#07080B] hover:bg-[#F3CA6B] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer sm:px-3.5"
            >
              <PartyPopper className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Celebrate</span>
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation sidebar"
              aria-expanded={sidebarOpen}
              aria-controls="mobile-sidebar"
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-white/15 bg-[#12151B] text-[#F5F5F4] hover:border-[#E8B954]/50 active:scale-95 transition-all md:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Dark Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Full-Height Slide-In Sidebar Panel */}
            <motion.aside
              id="mobile-sidebar"
              aria-label="Mobile navigation sidebar"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              className="fixed inset-y-0 right-0 flex w-[285px] max-w-[84vw] flex-col border-l border-[#E8B954]/20 bg-gradient-to-b from-[#12151E] to-[#080A0F] shadow-2xl"
            >
              {/* Sidebar Top Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="font-display text-lg font-semibold text-[#F5F5F4]">
                    Sahil Ali
                  </p>
                  <p className="font-mono text-[11px] text-[#E8B954]">
                    09 Dec 1997 · Chapter 29
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close navigation sidebar"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#171B24] text-zinc-300 hover:border-[#E8B954]/50 hover:text-[#F5F5F4] active:scale-95 transition-all cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Vertical Sidebar Links */}
              <nav className="flex-1 overflow-y-auto px-3.5 py-4">
                <p className="mb-2.5 px-2 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Sections
                </p>
                <div className="space-y-1.5">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={() => handleNavClick(item.id)}
                        className={`flex min-h-[46px] items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all ${
                          isActive
                            ? 'border-[#E8B954]/50 bg-[#E8B954]/12 text-[#E8B954]'
                            : 'border-transparent bg-transparent text-zinc-300 hover:border-white/10 hover:bg-white/[0.04] hover:text-[#F5F5F4]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-[#E8B954]' : 'text-zinc-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-[#E8B954]' : 'text-zinc-600'
                          }`}
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </nav>

              {/* Sidebar Bottom Actions */}
              <div className="border-t border-white/10 p-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSidebarOpen(false);
                    onCelebrate();
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#E8B954] px-4 py-2.5 text-xs font-semibold text-[#07080B] hover:bg-[#F3CA6B] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <PartyPopper className="h-4 w-4" aria-hidden="true" />
                  Celebrate Sahil
                </button>

                {onLock && (
                  <button
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false);
                      onLock();
                    }}
                    className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#12151C] px-4 py-2 text-xs font-medium text-zinc-300 hover:border-[#E8B954]/40 hover:text-[#E8B954] transition-all cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    Lock Vault
                  </button>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
