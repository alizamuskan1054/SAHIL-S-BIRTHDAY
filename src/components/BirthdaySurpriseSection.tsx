import { MouseEvent, TouchEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Gift, RotateCcw, Sparkles } from 'lucide-react';

interface BirthdaySurpriseSectionProps {
  onCelebrate: () => void;
}

const MYSTERY_GIFTS = [
  {
    id: 'box-1',
    label: 'Box 01',
    title: 'Your Secret Superpower',
    message:
      'You stay calm under pressure when everyone else panics—whether debugging a tricky production issue or navigating life. That steady strength is rare.',
  },
  {
    id: 'box-2',
    label: 'Box 02',
    title: 'Why You Are Unforgettable',
    message:
      'People remember how safe, respected, and genuinely cared for they feel around you. Your kindness speaks louder than words.',
  },
  {
    id: 'box-3',
    label: 'Box 03',
    title: 'Chapter 29 Forecast',
    message:
      'Big career wins, peaceful mornings, unforgettable road trips, the best plates of food, and prayers answered one by one.',
  },
];

export function BirthdaySurpriseSection({
  onCelebrate,
}: BirthdaySurpriseSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const scratchedCountRef = useRef(0);
  const [revealedScratch, setRevealedScratch] = useState(false);
  const [openedBoxes, setOpenedBoxes] = useState<Record<string, boolean>>({});

  const initScratchCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(280, Math.round(rect.width || 420));
    const height = Math.max(190, Math.round(rect.height || 220));
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#D4A23E');
    grad.addColorStop(0.5, '#F0C96D');
    grad.addColorStop(1, '#B8872B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = 'rgba(7, 8, 11, 0.14)';
    for (let x = 16; x < width; x += 28) {
      for (let y = 16; y < height; y += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#07080B';
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch here to reveal your surprise', width / 2, height / 2 - 4);
    ctx.font = '500 12px "JetBrains Mono", monospace';
    ctx.fillText('09 · 12 · 1997', width / 2, height / 2 + 20);

    scratchedCountRef.current = 0;
  };

  useEffect(() => {
    initScratchCanvas();
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    if (revealedScratch) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    scratchedCountRef.current += 1;
    if (scratchedCountRef.current >= 42) {
      setRevealedScratch(true);
      onCelebrate();
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    scratchAt(touch.clientX, touch.clientY);
  };

  const handleResetScratch = () => {
    setRevealedScratch(false);
    setTimeout(() => {
      initScratchCanvas();
    }, 50);
  };

  const handleOpenBox = (id: string) => {
    if (!openedBoxes[id]) {
      onCelebrate();
    }
    setOpenedBoxes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="surprise" className="border-b border-white/10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wide text-[#E8B954]">
            Interactive Birthday Surprise
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F5F4] sm:text-3xl md:text-4xl text-balance">
            Scratch, Tap & Unbox Your 29th Surprises
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Rub the golden card below to uncover a hidden message, and open each mystery
            box on the right.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Real HTML5 Canvas Scratch Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="card-luxury-gold flex flex-col justify-between rounded-2xl border border-[#E8B954]/35 p-5 sm:p-6 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#E8B954]">
                  Golden Scratch Card
                </span>
                {revealedScratch ? (
                  <button
                    type="button"
                    onClick={handleResetScratch}
                    className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-[#F5F5F4] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    Reset Foil
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setRevealedScratch(true);
                      onCelebrate();
                    }}
                    className="text-xs text-zinc-400 underline-offset-4 hover:text-[#E8B954] hover:underline cursor-pointer"
                  >
                    Quick Reveal
                  </button>
                )}
              </div>

              <div className="relative mt-4 h-[220px] w-full overflow-hidden rounded-xl border border-white/15 bg-[#07080B]">
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <Sparkles className="h-6 w-6 text-[#E8B954] animate-float-gentle" aria-hidden="true" />
                  <p className="mt-3 font-display text-xl font-medium text-[#F5F5F4]">
                    You deserve the whole world, Sahil.
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    May year 29 bring quiet peace to your heart, big wins in your work,
                    and smiles you never even saw coming.
                  </p>
                </div>

                {!revealedScratch && (
                  <canvas
                    ref={canvasRef}
                    onMouseDown={(e) => {
                      isDrawingRef.current = true;
                      scratchAt(e.clientX, e.clientY);
                    }}
                    onMouseUp={() => {
                      isDrawingRef.current = false;
                    }}
                    onMouseLeave={() => {
                      isDrawingRef.current = false;
                    }}
                    onMouseMove={handleMouseMove}
                    onTouchStart={(e) => {
                      const touch = e.touches[0];
                      if (touch) scratchAt(touch.clientX, touch.clientY);
                    }}
                    onTouchMove={handleTouchMove}
                    className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
                  />
                )}
              </div>
            </div>

            <p className="mt-4 text-xs text-zinc-400">
              {revealedScratch
                ? 'Surprise unlocked — wishing you the happiest 29th!'
                : 'Drag your finger or cursor across the gold foil above.'}
            </p>
          </motion.div>

          {/* Right: 3 Stylish Mystery Gift Boxes */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            {MYSTERY_GIFTS.map((box, idx) => {
              const isOpen = Boolean(openedBoxes[box.id]);
              return (
                <motion.button
                  key={box.id}
                  type="button"
                  onClick={() => handleOpenBox(box.id)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  whileHover={{ y: -6, scale: 1.015 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex min-h-[220px] flex-col justify-between rounded-2xl border p-5 text-left transition-colors cursor-pointer ${
                    isOpen
                      ? 'card-luxury-gold border-[#E8B954]/60'
                      : 'card-luxury border-white/12 hover:border-[#E8B954]/45'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-xs text-[#E8B954]">
                      {box.label}
                    </span>
                    <Gift
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? 'text-[#E8B954] -rotate-12 scale-110' : 'text-zinc-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {!isOpen ? (
                      <motion.div
                        key="closed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="my-auto py-4 text-center"
                      >
                        <div className="animate-float-gentle mx-auto flex h-13 w-13 items-center justify-center rounded-2xl border border-[#E8B954]/35 bg-[#E8B954]/12 text-[#E8B954] shadow-lg shadow-[#E8B954]/10">
                          <Gift className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <p className="mt-3 font-display text-base font-medium text-[#F5F5F4]">
                          Tap to Unbox
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="opened"
                        initial={{ opacity: 0, y: 10, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                        className="mt-3 flex-1"
                      >
                        <h3 className="font-display text-lg font-medium text-[#E8B954]">
                          {box.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                          {box.message}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <span className="mt-4 font-mono text-[11px] text-zinc-500">
                    {isOpen ? 'Tap to close' : 'Mystery inside'}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
