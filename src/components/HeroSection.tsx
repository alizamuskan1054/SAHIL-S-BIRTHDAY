import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, PartyPopper } from 'lucide-react';
import { HERO_CHILDHOOD_PHOTO, HERO_RECENT_PHOTO } from '../data/tributeData';

interface HeroSectionProps {
  onCelebrate: () => void;
}

function getBirthdayCountdown() {
  const target = new Date('2026-12-09T00:00:00');
  const now = new Date();
  const diffMs = target.getTime() - now.getTime();

  if (diffMs <= 0) {
    return { isToday: true, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { isToday: false, hours, minutes, seconds };
}

export function HeroSection({ onCelebrate }: HeroSectionProps) {
  const [countdown, setCountdown] = useState(getBirthdayCountdown);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getBirthdayCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10">
      {/* Subtle Ambient Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#E8B954]/10 blur-3xl animate-glow-pulse"
      />

      <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Warm Dedication */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400">
              <span className="font-mono text-[#E8B954]">09 · 12 · 1997</span>
              <span aria-hidden="true">·</span>
              <span>Celebrating Your 29th Birthday</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.25rem)] font-semibold leading-[1.05] tracking-tight text-[#F5F5F4] text-balance">
              Happy 29th Birthday,{' '}
              <span className="italic font-normal text-[#E8B954]">Sahil.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base sm:leading-7">
              This whole page is a small celebration of who you are—from that sweet little
              boy in a blue knit cap to the brilliant, big-hearted man stepping into twenty-nine.
              Every photo, every wish, and every word here is for you.
            </p>

            {/* Stylish 29th Birthday Milestone & Live Countdown Card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="card-luxury-gold mt-6 rounded-2xl border border-[#E8B954]/25 p-4 sm:p-5"
            >
              <p className="font-mono text-[11px] text-zinc-400">
                {countdown.isToday
                  ? '09 December 2026 · 29th Birthday Milestone'
                  : 'Countdown to 09 December 2026 · Turning 29'}
              </p>
              <div className="mt-3 grid grid-cols-4 gap-2 text-center sm:gap-3">
                <div className="rounded-xl border border-[#E8B954]/30 bg-[#07080B]/90 py-2.5 px-1">
                  <p className="font-mono text-lg font-semibold text-[#E8B954] tabular-nums sm:text-2xl">
                    29
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">Years</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#07080B]/90 py-2.5 px-1">
                  <p className="font-mono text-lg font-semibold text-[#F5F5F4] tabular-nums sm:text-2xl">
                    {countdown.isToday ? '09' : String(countdown.hours).padStart(2, '0')}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">
                    {countdown.isToday ? 'Dec' : 'Hours'}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#07080B]/90 py-2.5 px-1">
                  <p className="font-mono text-lg font-semibold text-[#F5F5F4] tabular-nums sm:text-2xl">
                    {countdown.isToday ? '1997' : String(countdown.minutes).padStart(2, '0')}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">
                    {countdown.isToday ? 'Born' : 'Mins'}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#07080B]/90 py-2.5 px-1">
                  <p className="font-mono text-lg font-semibold text-[#F5F5F4] tabular-nums sm:text-2xl">
                    {countdown.isToday ? '29th' : String(countdown.seconds).padStart(2, '0')}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">
                    {countdown.isToday ? 'Chapter' : 'Secs'}
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onCelebrate}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#E8B954] px-5 py-3 text-sm font-semibold text-[#07080B] hover:bg-[#F3CA6B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PartyPopper className="h-4 w-4" aria-hidden="true" />
                Celebrate Sahil
              </motion.button>

              <motion.a
                href="#letter"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-[#12151B] px-5 py-3 text-sm font-medium text-[#F5F5F4] hover:border-[#E8B954]/50 transition-colors whitespace-nowrap shrink-0"
              >
                Open Your Letter
                <ArrowDownRight className="h-4 w-4 text-[#E8B954]" aria-hidden="true" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Then & Now Floating Portrait Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-5 items-end">
              <motion.div
                whileHover={{ y: -8, rotate: -1.5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="card-luxury overflow-hidden rounded-2xl border border-white/15 p-2 sm:p-2.5"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-[#07080B]">
                  <img
                    src={HERO_CHILDHOOD_PHOTO}
                    alt="Little Sahil Ali"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="px-1.5 pt-2.5 pb-1">
                  <p className="font-mono text-[10px] text-[#E8B954] sm:text-xs">Then</p>
                  <p className="font-display text-sm text-[#F5F5F4] sm:text-base">
                    Little Sahil
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -8, rotate: 1.5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="card-luxury-gold overflow-hidden rounded-2xl border border-[#E8B954]/40 p-2 sm:p-2.5"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-[#07080B]">
                  <img
                    src={HERO_RECENT_PHOTO}
                    alt="Sahil Ali today"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="px-1.5 pt-2.5 pb-1">
                  <p className="font-mono text-[10px] text-[#E8B954] sm:text-xs">Now</p>
                  <p className="font-display text-sm text-[#F5F5F4] sm:text-base">
                    Chapter 29
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Marquee Ribbon */}
      <div className="border-t border-white/10 bg-[#0B0D12] py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-zinc-400">
          {[0, 1].map((loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-8 shrink-0">
              <span>09 December 1997</span>
              <span aria-hidden="true" className="text-[#E8B954]">·</span>
              <span>Happy 29th Birthday Sahil Ali</span>
              <span aria-hidden="true" className="text-[#E8B954]">·</span>
              <span>Always Proud of You</span>
              <span aria-hidden="true" className="text-[#E8B954]">·</span>
              <span>Developer · Traveler · Food Lover</span>
              <span aria-hidden="true" className="text-[#E8B954]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
