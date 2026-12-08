import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Flame, Music, PartyPopper, VolumeX, Wind } from 'lucide-react';

interface WishesSectionProps {
  onCelebrate: () => void;
}

const MELODY_NOTES: { freq: number; dur: number }[] = [
  { freq: 392.0, dur: 0.25 },
  { freq: 392.0, dur: 0.25 },
  { freq: 440.0, dur: 0.5 },
  { freq: 392.0, dur: 0.5 },
  { freq: 523.25, dur: 0.5 },
  { freq: 493.88, dur: 0.9 },
  { freq: 392.0, dur: 0.25 },
  { freq: 392.0, dur: 0.25 },
  { freq: 440.0, dur: 0.5 },
  { freq: 392.0, dur: 0.5 },
  { freq: 587.33, dur: 0.5 },
  { freq: 523.25, dur: 0.9 },
];

export function WishesSection({ onCelebrate }: WishesSectionProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [playingTune, setPlayingTune] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stopTimeoutRef = useRef<number | null>(null);

  const playBirthdayTune = () => {
    if (playingTune) {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      if (stopTimeoutRef.current) window.clearTimeout(stopTimeoutRef.current);
      setPlayingTune(false);
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      setPlayingTune(true);

      let offset = ctx.currentTime + 0.05;
      MELODY_NOTES.forEach(({ freq, dur }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, offset);

        gain.gain.setValueAtTime(0.001, offset);
        gain.gain.exponentialRampToValueAtTime(0.14, offset + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, offset + dur - 0.03);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(offset);
        osc.stop(offset + dur);
        offset += dur;
      });

      const totalMs = (offset - ctx.currentTime) * 1000;
      stopTimeoutRef.current = window.setTimeout(() => {
        setPlayingTune(false);
        ctx.close().catch(() => {});
        audioCtxRef.current = null;
      }, totalMs);
    } catch {
      setPlayingTune(false);
    }
  };

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    onCelebrate();
  };

  return (
    <section id="cake" className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive 29th Birthday Cake */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="card-luxury-gold relative flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-[#E8B954]/30 p-6 text-center sm:p-8 lg:col-span-6"
          >
            <div>
              <p className="font-mono text-xs font-medium tracking-wide text-[#E8B954]">
                Make a Wish
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F5F4] sm:text-3xl">
                {candlesLit ? 'Blow Out Your Candles' : 'Happy 29th, Sahil!'}
              </h2>
            </div>

            <div className="relative my-6 flex items-center justify-center">
              {candlesLit && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 h-24 w-24 rounded-full bg-[#E8B954]/20 blur-2xl animate-glow-pulse"
                />
              )}
              <svg
                viewBox="0 0 240 205"
                className="relative h-44 w-56 sm:h-48 sm:w-60"
                fill="none"
                aria-label="29th Birthday cake illustration"
              >
                <ellipse cx="120" cy="180" rx="92" ry="11" fill="#1F242E" />
                <ellipse
                  cx="120"
                  cy="178"
                  rx="84"
                  ry="8"
                  stroke="#E8B954"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />

                <rect
                  x="48"
                  y="126"
                  width="144"
                  height="48"
                  rx="10"
                  fill="#1B2029"
                  stroke="#3F4756"
                  strokeWidth="1.5"
                />
                <path
                  d="M48 138C60 148 72 134 84 143C96 152 108 134 120 143C132 152 144 134 156 143C168 152 180 138 192 138"
                  stroke="#E8B954"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                <rect
                  x="68"
                  y="86"
                  width="104"
                  height="42"
                  rx="9"
                  fill="#232A36"
                  stroke="#4B5565"
                  strokeWidth="1.5"
                />
                <path
                  d="M68 97C78 106 88 94 98 101C108 108 118 94 128 101C138 108 148 94 158 101C164 105 169 99 172 97"
                  stroke="#FDE68A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* 29 text on cake */}
                <text
                  x="120"
                  y="162"
                  textAnchor="middle"
                  fill="#E8B954"
                  fontSize="16"
                  fontWeight="600"
                  fontFamily="monospace"
                >
                  29
                </text>

                {[92, 120, 148].map((cx, idx) => (
                  <g key={cx}>
                    <rect
                      x={cx - 4}
                      y="54"
                      width="8"
                      height="32"
                      rx="3"
                      fill={idx === 1 ? '#E8B954' : '#E4E4E7'}
                    />
                    <line
                      x1={cx}
                      y1="48"
                      x2={cx}
                      y2="54"
                      stroke="#A1A1AA"
                      strokeWidth="1.5"
                    />
                    {candlesLit ? (
                      <g className="animate-flicker">
                        <ellipse
                          cx={cx}
                          cy="39"
                          rx="6"
                          ry="10"
                          fill="#F59E0B"
                          fillOpacity="0.35"
                        />
                        <path
                          d={`M${cx} 29C${cx + 5} 36 ${cx + 4} 45 ${cx} 46C${cx - 4} 45 ${cx - 5} 36 ${cx} 29Z`}
                          fill="#FDE047"
                        />
                        <path
                          d={`M${cx} 35C${cx + 2.5} 39 ${cx + 2} 44 ${cx} 45C${cx - 2} 44 ${cx - 2.5} 39 ${cx} 35Z`}
                          fill="#FEF9C3"
                        />
                      </g>
                    ) : (
                      <motion.path
                        initial={{ opacity: 0.8, y: 0 }}
                        animate={{ opacity: 0, y: -16 }}
                        transition={{ duration: 1.4, ease: 'easeOut' }}
                        d={`M${cx} 46 Q${cx - 4} 38 ${cx + 2} 30`}
                        stroke="#A1A1AA"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                ))}
              </svg>
            </div>

            <div className="w-full space-y-2.5">
              <AnimatePresence mode="wait">
                {candlesLit ? (
                  <motion.button
                    key="blow"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={handleBlowCandles}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#E8B954] px-5 py-3 text-sm font-semibold text-[#07080B] hover:bg-[#F3CA6B] transition-colors cursor-pointer"
                  >
                    <Wind className="h-4 w-4" aria-hidden="true" />
                    Blow Out Candles
                  </motion.button>
                ) : (
                  <motion.div
                    key="relit"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2.5"
                  >
                    <p className="text-sm font-medium text-[#E8B954]">
                      May every single dua you made just now come true!
                    </p>
                    <button
                      type="button"
                      onClick={() => setCandlesLit(true)}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#07080B] px-4 py-2 text-xs font-medium text-[#F5F5F4] hover:border-white/30 cursor-pointer"
                    >
                      <Flame className="h-3.5 w-3.5 text-[#E8B954]" aria-hidden="true" />
                      Relight Candles
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={playBirthdayTune}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#07080B] px-4 py-2 text-xs font-medium text-zinc-300 hover:border-[#E8B954]/40 hover:text-[#F5F5F4] transition-colors cursor-pointer"
              >
                {playingTune ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-[#E8B954]" aria-hidden="true" />
                    Stop Birthday Chime
                  </>
                ) : (
                  <>
                    <Music className="h-3.5 w-3.5 text-[#E8B954]" aria-hidden="true" />
                    Play Birthday Chime
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Final Personal Sign-Off Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            whileHover={{ y: -4 }}
            className="card-luxury flex flex-col justify-between rounded-2xl border border-white/12 p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <p className="font-mono text-xs text-[#E8B954]">
                09 December 1997 — Always Special
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F5F4] sm:text-3xl">
                To Twenty-Nine & Every Year After
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                No matter how busy life gets, never forget how deeply appreciated you are.
                May your 29th year be gentle, joyful, and full of moments worth remembering.
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#07080B]">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] font-mono text-zinc-400">
                  <span>sahil-29.log</span>
                  <span className="text-[#E8B954]">09·12·97</span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-zinc-300">
                  <code>
{`birthdayWish({
  to: "Sahil Ali",
  age: 29,
  prayer: "Peace, health, safe travels & good food",
  from: "Always cheering for you"
});`}
                  </code>
                </pre>
              </div>
            </div>

            <div className="mt-6">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onCelebrate}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E8B954]/45 bg-[#E8B954]/12 px-5 py-3 text-sm font-semibold text-[#E8B954] hover:bg-[#E8B954]/20 transition-colors cursor-pointer"
              >
                <PartyPopper className="h-4 w-4" aria-hidden="true" />
                Shower Confetti Again
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
