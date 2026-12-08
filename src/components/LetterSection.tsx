import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, MailOpen, Pencil, X } from 'lucide-react';
import { DEFAULT_BIRTHDAY_LETTER } from '../data/tributeData';

interface LetterState {
  greeting: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

interface LetterSectionProps {
  letter: LetterState;
  onSaveLetter: (updated: LetterState) => void;
}

export function LetterSection({ letter, onSaveLetter }: LetterSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draftGreeting, setDraftGreeting] = useState(letter.greeting);
  const [draftBody, setDraftBody] = useState(letter.paragraphs.join('\n\n'));
  const [draftSignature, setDraftSignature] = useState(letter.signature);

  const handleSave = () => {
    const cleanedParagraphs = draftBody
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    onSaveLetter({
      greeting: draftGreeting.trim() || DEFAULT_BIRTHDAY_LETTER.greeting,
      paragraphs:
        cleanedParagraphs.length > 0
          ? cleanedParagraphs
          : DEFAULT_BIRTHDAY_LETTER.paragraphs,
      closing: letter.closing,
      signature: draftSignature.trim() || DEFAULT_BIRTHDAY_LETTER.signature,
    });
    setEditing(false);
  };

  return (
    <section id="letter" className="border-b border-white/10 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <p className="font-mono text-xs font-medium tracking-wide text-[#E8B954]">
            Sealed for 09 December
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F5F4] sm:text-3xl md:text-4xl text-balance">
            A Personal Letter for You, Sahil
          </h2>
        </div>

        <div className="mt-8 sm:mt-10">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35 }}
                className="card-luxury-gold relative overflow-hidden rounded-3xl border border-[#E8B954]/35 p-8 text-center sm:p-12"
              >
                <div className="animate-float-gentle mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E8B954]/45 bg-[#E8B954]/12 text-[#E8B954] shadow-lg shadow-[#E8B954]/10">
                  <MailOpen className="h-7 w-7" aria-hidden="true" />
                </div>

                <p className="mt-5 font-mono text-xs text-[#E8B954]">
                  For Sahil Ali · Born 09 Dec 1997
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#F5F5F4] sm:text-3xl">
                  Tap to Break the Seal & Read
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
                  Everything I wanted to say to you on your 29th birthday, written straight
                  from my heart.
                </p>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setIsOpen(true)}
                  className="mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#E8B954] px-7 py-3 text-sm font-semibold text-[#07080B] hover:bg-[#F3CA6B] transition-colors cursor-pointer"
                >
                  Open My Letter
                </motion.button>
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="card-luxury-gold rounded-3xl border border-[#E8B954]/30 p-6 sm:p-10 md:p-12"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                  <div>
                    <p className="font-mono text-xs text-[#E8B954]">
                      09 December · Chapter 29
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Written exclusively for Sahil Ali
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {!editing ? (
                      <button
                        type="button"
                        onClick={() => {
                          setDraftGreeting(letter.greeting);
                          setDraftBody(letter.paragraphs.join('\n\n'));
                          setDraftSignature(letter.signature);
                          setEditing(true);
                        }}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-[#E8B954]/50 hover:text-[#F5F5F4] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5 text-[#E8B954]" aria-hidden="true" />
                        Edit Letter
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={handleSave}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#E8B954] px-3 py-1.5 text-xs font-semibold text-[#07080B] cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditing(false)}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-zinc-300 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                          Cancel
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex min-h-[38px] items-center rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-400 hover:text-[#F5F5F4] cursor-pointer"
                    >
                      Fold
                    </button>
                  </div>
                </div>

                {!editing ? (
                  <div className="mt-7 space-y-5">
                    <p className="font-display text-xl italic text-[#E8B954] sm:text-2xl">
                      {letter.greeting}
                    </p>

                    {letter.paragraphs.map((para, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: i * 0.08 }}
                        className="text-sm leading-relaxed text-zinc-200 sm:text-base sm:leading-8"
                      >
                        {para}
                      </motion.p>
                    ))}

                    <div className="border-t border-white/10 pt-6">
                      <p className="text-sm text-zinc-400">{letter.closing}</p>
                      <p className="mt-1 font-display text-lg font-medium text-[#E8B954]">
                        {letter.signature}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 space-y-4">
                    <label className="block text-xs text-zinc-400">
                      Greeting
                      <input
                        type="text"
                        value={draftGreeting}
                        onChange={(e) => setDraftGreeting(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07080B] px-3.5 py-2.5 text-sm text-[#F5F5F4] focus:border-[#E8B954] focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs text-zinc-400">
                      Letter Body (separate paragraphs with a blank line)
                      <textarea
                        rows={8}
                        value={draftBody}
                        onChange={(e) => setDraftBody(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07080B] p-3.5 text-sm leading-relaxed text-[#F5F5F4] focus:border-[#E8B954] focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs text-zinc-400">
                      Signature
                      <input
                        type="text"
                        value={draftSignature}
                        onChange={(e) => setDraftSignature(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#07080B] px-3.5 py-2.5 text-sm text-[#F5F5F4] focus:border-[#E8B954] focus:outline-none"
                      />
                    </label>
                  </div>
                )}
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
