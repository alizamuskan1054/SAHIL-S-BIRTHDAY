/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Lock } from 'lucide-react';
import { BirthdaySurpriseSection } from './components/BirthdaySurpriseSection';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LetterSection } from './components/LetterSection';
import { LockScreen } from './components/LockScreen';
import { MemoriesSection } from './components/MemoriesSection';
import { MultipleWishesSection } from './components/MultipleWishesSection';
import { PersonalNotesSection } from './components/PersonalNotesSection';
import { WishesSection } from './components/WishesSection';
import {
  DEFAULT_BIRTHDAY_LETTER,
  HERO_CHILDHOOD_PHOTO,
  HERO_RECENT_PHOTO,
  INITIAL_PERSONAL_WISHES,
  PersonalWish,
  STORAGE_KEYS,
  THEN_NOW_PAIRS,
} from './data/tributeData';

function readStoredWishes(): PersonalWish[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PERSONAL_WISHES);
    if (!raw) return INITIAL_PERSONAL_WISHES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_PERSONAL_WISHES;
  } catch {
    return INITIAL_PERSONAL_WISHES;
  }
}

function readStoredLetter() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LETTER);
    if (!raw) return DEFAULT_BIRTHDAY_LETTER;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.paragraphs)) return parsed;
    return DEFAULT_BIRTHDAY_LETTER;
  } catch {
    return DEFAULT_BIRTHDAY_LETTER;
  }
}

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [wishes, setWishes] = useState<PersonalWish[]>(readStoredWishes);
  const [letter, setLetter] = useState(readStoredLetter);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const preloadUrls = Array.from(
      new Set([
        HERO_CHILDHOOD_PHOTO,
        HERO_RECENT_PHOTO,
        ...THEN_NOW_PAIRS.flatMap((pair) => [pair.thenImage, pair.nowImage]),
      ]),
    );
    preloadUrls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PERSONAL_WISHES, JSON.stringify(wishes));
    } catch {
      // Ignore storage errors
    }
  }, [wishes]);

  const triggerCelebration = () => {
    setBurstKey((prev) => prev + 1);
  };

  const handleUnlock = () => {
    setUnlocked(true);
    setBurstKey((prev) => prev + 1);
  };

  const handleAddWish = (title: string, theme: string, message: string) => {
    const newWish: PersonalWish = {
      id: `pw-${Date.now()}`,
      title,
      theme,
      message,
      footnote: 'From my heart to yours',
    };
    setWishes((prev) => [newWish, ...prev]);
    triggerCelebration();
  };

  const handleSaveLetter = (updated: typeof DEFAULT_BIRTHDAY_LETTER) => {
    setLetter(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.LETTER, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#07080B] text-[#F5F5F4]">
      <ConfettiCanvas burstKey={burstKey} />

      {!unlocked ? (
        <LockScreen onUnlock={handleUnlock} />
      ) : (
        <>
          {/* Smooth Golden Scroll Progress Line */}
          <motion.div
            style={{ scaleX }}
            aria-hidden="true"
            className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#E8B954]"
          />

          <Header
            onCelebrate={triggerCelebration}
            onLock={() => setUnlocked(false)}
          />

          <main>
            <HeroSection onCelebrate={triggerCelebration} />
            <PersonalNotesSection />
            <MemoriesSection />
            <MultipleWishesSection wishes={wishes} onAddWish={handleAddWish} />
            <BirthdaySurpriseSection onCelebrate={triggerCelebration} />
            <LetterSection letter={letter} onSaveLetter={handleSaveLetter} />
            <WishesSection onCelebrate={triggerCelebration} />
          </main>

          <footer className="border-t border-white/10 py-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-zinc-400 sm:flex-row sm:px-6 sm:text-left">
              <span>
                09 December 1997 — Wishing you endless smiles, barakah & bright days
                ahead, Sahil.
              </span>
              <div className="flex flex-wrap items-center justify-center gap-5">
                <a href="#notes" className="hover:text-[#F5F5F4] transition-colors">
                  Notes
                </a>
                <a href="#gallery" className="hover:text-[#F5F5F4] transition-colors">
                  Photos
                </a>
                <a href="#wishes-wall" className="hover:text-[#F5F5F4] transition-colors">
                  Wishes
                </a>
                <a href="#surprise" className="hover:text-[#F5F5F4] transition-colors">
                  Surprise
                </a>
                <a href="#letter" className="hover:text-[#F5F5F4] transition-colors">
                  Letter
                </a>
                <button
                  type="button"
                  onClick={() => setUnlocked(false)}
                  className="inline-flex items-center gap-1 text-[#E8B954] hover:underline cursor-pointer"
                >
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Lock Vault
                </button>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
