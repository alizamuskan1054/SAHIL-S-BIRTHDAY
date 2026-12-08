import { FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Plus, Send, X } from 'lucide-react';
import { PersonalWish } from '../data/tributeData';

interface MultipleWishesSectionProps {
  wishes: PersonalWish[];
  onAddWish: (title: string, theme: string, message: string) => void;
}

export function MultipleWishesSection({
  wishes,
  onAddWish,
}: MultipleWishesSectionProps) {
  const [showForm, setShowForm] = useState(false);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [title, setTitle] = useState('');
  const [theme, setTheme] = useState('');
  const [message, setMessage] = useState('');

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    const nextNum = String(wishes.length + 1).padStart(2, '0');
    onAddWish(
      title.trim() || `Wish ${nextNum} · From My Heart`,
      theme.trim() || 'Personal Dua',
      message.trim(),
    );
    setTitle('');
    setTheme('');
    setMessage('');
    setShowForm(false);
  };

  return (
    <section id="wishes-wall" className="border-b border-white/10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-[#E8B954]">
              From Me to You
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F5F4] sm:text-3xl md:text-4xl text-balance">
              Every Birthday Wish I Hold for You
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
              Six personal wishes and duas for your 30th year—written from one heart, just
              for Sahil.
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E8B954]/40 bg-[#10131A] px-4 py-2.5 text-xs font-semibold text-[#E8B954] hover:bg-[#E8B954]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showForm ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                Close
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Another Wish
              </>
            )}
          </motion.button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleSubmit}
              className="card-luxury-gold mt-8 rounded-2xl border border-[#E8B954]/35 p-5 sm:p-7"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block text-xs text-zinc-400">
                  Wish Title
                  <input
                    type="text"
                    placeholder="e.g. Wish 07 · Endless Laughter"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07080B] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder:text-zinc-600 focus:border-[#E8B954] focus:outline-none"
                  />
                </label>
                <label className="block text-xs text-zinc-400">
                  Theme
                  <input
                    type="text"
                    placeholder="e.g. For Your Smile"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07080B] px-3.5 py-2.5 text-sm text-[#F5F5F4] placeholder:text-zinc-600 focus:border-[#E8B954] focus:outline-none"
                  />
                </label>
              </div>

              <label className="mt-4 block text-xs text-zinc-400">
                Your Personal Wish for Sahil
                <textarea
                  rows={3}
                  required
                  placeholder="Write another personal wish or dua for Sahil..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07080B] p-3.5 text-sm text-[#F5F5F4] placeholder:text-zinc-600 focus:border-[#E8B954] focus:outline-none"
                />
              </label>

              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#E8B954] px-5 py-2.5 text-xs font-semibold text-[#07080B] hover:bg-[#F3CA6B] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  Save Wish
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {wishes.map((wish, index) => {
            const isLiked = Boolean(likedIds[wish.id]);
            return (
              <motion.article
                key={wish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
                className={`group flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  isLiked
                    ? 'card-luxury-gold border-[#E8B954]/50'
                    : 'card-luxury border-white/10 hover:border-[#E8B954]/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#E8B954]">{wish.theme}</span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.8 }}
                      animate={isLiked ? { scale: [1, 1.25, 1] } : undefined}
                      transition={{ duration: 0.3 }}
                      onClick={() => toggleLike(wish.id)}
                      aria-label={isLiked ? 'Remove heart' : 'Keep wish in heart'}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                        isLiked
                          ? 'border-[#E8B954]/50 bg-[#E8B954]/15 text-[#E8B954]'
                          : 'border-white/10 bg-[#07080B] text-zinc-400 hover:border-[#E8B954]/50'
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 transition-colors ${
                          isLiked ? 'fill-[#E8B954] text-[#E8B954]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </motion.button>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-medium text-[#F5F5F4] group-hover:text-[#E8B954] transition-colors">
                    {wish.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    “{wish.message}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs text-zinc-400">
                  <span>{wish.footnote}</span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
