import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, EyeOff, RefreshCw, Sparkles } from 'lucide-react';
import { PERSONAL_TRAIT_NOTES } from '../data/tributeData';

const SURPRISE_DUAS = [
  'May Allah grant you peace in your heart, barakah in your rizq, and joy in every step of year 29.',
  'May every bug you face resolve fast, every journey bring you home safely, and every prayer of yours be answered.',
  'May your parents always remain proud and smiling because of you, and may your own smile never fade.',
  'May this year invite you back to Makkah and Madinah with ease, health, and a grateful heart.',
  'May you always find good company, warm chai, and calm nights after busy days.',
];

export function PersonalNotesSection() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [duaIdx, setDuaIdx] = useState(0);

  const toggleReveal = (id: string) => {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const nextDua = () => {
    setDuaIdx((prev) => (prev + 1) % SURPRISE_DUAS.length);
  };

  return (
    <section id="notes" className="border-b border-white/10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium tracking-wide text-[#E8B954]">
            The Person Behind the Smile
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F5F4] sm:text-3xl md:text-4xl text-balance">
            Little Things That Make You, You
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Tap any card below to reveal a personal note tucked inside.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
          {PERSONAL_TRAIT_NOTES.map((item, idx) => {
            const isOpen = Boolean(revealed[item.id]);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -5, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => toggleReveal(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleReveal(item.id);
                  }
                }}
                className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-colors ${
                  isOpen
                    ? 'card-luxury-gold border-[#E8B954]/55'
                    : 'card-luxury border-white/10 hover:border-[#E8B954]/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#E8B954]">
                      {item.codeTag}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors">
                      {isOpen ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5 text-[#E8B954]" aria-hidden="true" />
                          Hide note
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5 text-[#E8B954]" aria-hidden="true" />
                          Tap to reveal
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-medium text-[#F5F5F4] group-hover:text-[#E8B954] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-400">{item.subtitle}</p>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {item.frontNote}
                  </p>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="mt-5 rounded-xl border border-[#E8B954]/35 bg-[#07080B]/90 p-4"
                    >
                      <p className="text-sm italic leading-relaxed text-[#E8B954]">
                        {item.secretNote}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Stylish Interactive Birthday Dua Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          whileHover={{ y: -3 }}
          className="card-luxury-gold mt-6 flex flex-col justify-between gap-5 rounded-2xl border border-[#E8B954]/30 p-6 sm:flex-row sm:items-center sm:p-7"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs text-[#E8B954]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Birthday Dua {duaIdx + 1} of {SURPRISE_DUAS.length}</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={duaIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-2 font-display text-lg leading-relaxed text-[#F5F5F4] sm:text-xl"
              >
                “{SURPRISE_DUAS[duaIdx]}”
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={nextDua}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E8B954]/45 bg-[#07080B]/90 px-5 py-2.5 text-xs font-semibold text-[#E8B954] hover:bg-[#E8B954]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Next Birthday Dua
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
