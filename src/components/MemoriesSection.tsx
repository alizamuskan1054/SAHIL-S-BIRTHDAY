import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  MemoryCategory,
  SAHIL_MEMORIES,
  THEN_NOW_PAIRS,
} from '../data/tributeData';

type FilterTab = 'all' | MemoryCategory;

export function MemoriesSection() {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [pairIdx, setPairIdx] = useState(0);

  const visibleMemories =
    filter === 'all'
      ? SAHIL_MEMORIES
      : SAHIL_MEMORIES.filter((m) => m.category === filter);

  const activeMemory =
    activeIndex !== null ? visibleMemories[activeIndex] ?? null : null;

  const currentPair = THEN_NOW_PAIRS[pairIdx];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleMemories.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleMemories.length) % visibleMemories.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visibleMemories.length]);

  const counts = {
    all: SAHIL_MEMORIES.length,
    childhood: SAHIL_MEMORIES.filter((m) => m.category === 'childhood').length,
    journeys: SAHIL_MEMORIES.filter((m) => m.category === 'journeys').length,
    moments: SAHIL_MEMORIES.filter((m) => m.category === 'moments').length,
  };

  return (
    <section id="gallery" className="border-b border-white/10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Then & Now Spotlight Comparison */}
        <div className="mb-12 rounded-3xl border border-white/10 bg-[#10131A] p-5 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs text-[#E8B954]">Then & Now Spotlight</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#F5F5F4] sm:text-3xl">
                {currentPair.label}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {THEN_NOW_PAIRS.map((pair, idx) => (
                <button
                  key={pair.id}
                  type="button"
                  onClick={() => setPairIdx(idx)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                    idx === pairIdx
                      ? 'bg-[#E8B954] text-[#07080B] font-semibold'
                      : 'border border-white/10 bg-[#07080B] text-zinc-400 hover:text-[#F5F5F4]'
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPair.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-6 grid grid-cols-2 gap-3 sm:gap-6"
            >
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07080B]">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={currentPair.thenImage}
                    alt={currentPair.thenCaption}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <p className="font-mono text-[11px] text-[#E8B954]">Childhood</p>
                  <p className="mt-0.5 text-xs text-zinc-200 sm:text-sm">
                    {currentPair.thenCaption}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E8B954]/30 bg-[#07080B]">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={currentPair.nowImage}
                    alt={currentPair.nowCaption}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <p className="font-mono text-[11px] text-[#E8B954]">Today</p>
                  <p className="mt-0.5 text-xs text-zinc-200 sm:text-sm">
                    {currentPair.nowCaption}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Full 18-Photo Memory Wall */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-[#E8B954]">
              Memory Album
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F5F4] sm:text-3xl md:text-4xl text-balance">
              Every Frame, From Then to Now
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Tap any photograph to open it full screen and read the note behind it.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Sahil's photos"
            className="flex items-center gap-1 overflow-x-auto rounded-xl border border-white/10 bg-[#10131A] p-1"
          >
            {(
              [
                { id: 'all', label: `All (${counts.all})` },
                { id: 'childhood', label: `Childhood (${counts.childhood})` },
                { id: 'journeys', label: `Journeys (${counts.journeys})` },
                { id: 'moments', label: `Moments (${counts.moments})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => {
                  setFilter(tab.id);
                  setActiveIndex(null);
                }}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#E8B954] text-[#07080B] font-semibold'
                    : 'text-zinc-400 hover:text-[#F5F5F4]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleMemories.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.03, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setActiveIndex(idx)}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#10131A] hover:border-[#E8B954]/50 transition-colors"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#171B23]">
                  <img
                    src={item.imageUrl}
                    alt={`${item.title} — ${item.eraLabel}`}
                    loading="lazy"
                    className={`h-full w-full object-cover ${item.objectPosition ?? 'object-top'} transition-transform duration-500 group-hover:scale-[1.04]`}
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                  <div className="absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-[#F5F5F4] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <p className="text-[11px] font-medium text-[#E8B954]">
                      {item.eraLabel}
                    </p>
                    <h3 className="mt-0.5 font-display text-sm font-medium text-[#F5F5F4] sm:text-base line-clamp-1">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Responsive Lightbox */}
      <AnimatePresence>
        {activeMemory && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#10131A] md:grid md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo viewer"
                className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/75 text-[#F5F5F4] hover:border-[#E8B954] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex items-center justify-center bg-[#07080B] md:col-span-7">
                <img
                  src={activeMemory.imageUrl}
                  alt={activeMemory.title}
                  className="max-h-[56vh] w-full object-contain md:max-h-[78vh]"
                />
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span className="text-[#E8B954]">{activeMemory.eraLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {activeIndex + 1} / {visibleMemories.length}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F5F4] sm:text-2xl">
                    {activeMemory.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {activeMemory.caption}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visibleMemories.length) %
                          visibleMemories.length,
                      )
                    }
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#07080B] px-3 py-2 text-xs font-medium text-[#F5F5F4] hover:border-[#E8B954]/60 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % visibleMemories.length)
                    }
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#E8B954] px-3 py-2 text-xs font-semibold text-[#07080B] hover:bg-[#F3CA6B] cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
