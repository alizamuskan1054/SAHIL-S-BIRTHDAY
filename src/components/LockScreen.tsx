import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Delete, Heart, Lock, Unlock } from 'lucide-react';
import { LOCK_AVATAR_URL } from '../data/tributeData';

interface LockScreenProps {
  onUnlock: () => void;
}

const TARGET_PIN = '1997';

export function LockScreen({ onUnlock }: LockScreenProps) {
  const [pin, setPin] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const submitDigit = (digit: string) => {
    if (unlocked || pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    setErrorText('');

    if (next.length === 4) {
      if (next === TARGET_PIN) {
        setUnlocked(true);
        setTimeout(() => {
          onUnlock();
        }, 520);
      } else {
        setErrorShake(true);
        setErrorText('Not quite — try Sahil’s birth year (1997)');
        setTimeout(() => {
          setErrorShake(false);
          setPin('');
        }, 550);
      }
    }
  };

  const handleBackspace = () => {
    if (unlocked) return;
    setPin((prev) => prev.slice(0, -1));
    setErrorText('');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        submitDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={unlocked ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex overflow-y-auto bg-[#07080B] px-4 py-4 text-[#F5F5F4]"
    >
      <div className="m-auto w-full max-w-[360px] rounded-3xl border border-[#E8B954]/20 bg-gradient-to-b from-[#13161E] to-[#0D1016] p-5 sm:p-6 text-center shadow-2xl">
        <div className="mx-auto relative h-16 w-16 overflow-hidden rounded-full border-2 border-[#E8B954]/80 bg-[#171B23]">
          <img
            src={LOCK_AVATAR_URL}
            alt="Sahil Ali"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-[#E8B954]">
          {unlocked ? (
            <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span className="font-mono tracking-wide">
            {unlocked ? 'Unlocked for Sahil' : 'Private Birthday Keepsake'}
          </span>
        </div>

        <h1 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#F5F5F4] sm:text-2xl">
          For Sahil Ali
        </h1>
        <p className="mt-1 text-xs text-zinc-400">
          Enter your 4-digit birth year to open your birthday surprise
        </p>

        {/* 4-Digit Passcode Slots */}
        <motion.div
          animate={errorShake ? { x: [-8, 8, -6, 6, 0] } : { x: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-4 flex items-center justify-center gap-3"
        >
          {[0, 1, 2, 3].map((idx) => {
            const filled = idx < pin.length;
            return (
              <div
                key={idx}
                className={`flex h-11 w-11 items-center justify-center rounded-xl border font-mono text-base font-semibold transition-all duration-150 ${
                  unlocked
                    ? 'border-emerald-400 bg-emerald-400/15 text-emerald-300'
                    : filled
                      ? 'border-[#E8B954] bg-[#E8B954]/15 text-[#E8B954]'
                      : 'border-white/15 bg-[#07080B] text-zinc-600'
                }`}
              >
                {filled ? pin[idx] : '•'}
              </div>
            );
          })}
        </motion.div>

        <div className="mt-2.5 min-h-[18px]">
          {errorText ? (
            <p className="text-xs text-rose-400">{errorText}</p>
          ) : unlocked ? (
            <p className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
              <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              Happy 29th Birthday, Sahil!
            </p>
          ) : showHint ? (
            <p className="font-mono text-xs text-[#E8B954]">
              Hint: 09 December 1997
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="text-xs text-zinc-500 underline-offset-4 hover:text-zinc-300 hover:underline cursor-pointer"
            >
              Need a hint?
            </button>
          )}
        </div>

        {/* Compact Tactile Numeric Keypad */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {keys.map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => submitDigit(digit)}
              className="flex h-11 items-center justify-center rounded-xl border border-white/10 bg-[#171B24] font-mono text-base font-medium text-[#F5F5F4] hover:border-[#E8B954]/50 hover:bg-[#1E2330] active:scale-95 transition-all cursor-pointer"
            >
              {digit}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setPin('');
              setErrorText('');
            }}
            className="flex h-11 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D12] text-xs font-medium text-zinc-400 hover:text-[#F5F5F4] active:scale-95 transition-all cursor-pointer"
          >
            Clear
          </button>

          <button
            type="button"
            onClick={() => submitDigit('0')}
            className="flex h-11 items-center justify-center rounded-xl border border-white/10 bg-[#171B24] font-mono text-base font-medium text-[#F5F5F4] hover:border-[#E8B954]/50 hover:bg-[#1E2330] active:scale-95 transition-all cursor-pointer"
          >
            0
          </button>

          <button
            type="button"
            onClick={handleBackspace}
            aria-label="Delete last digit"
            className="flex h-11 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D12] text-zinc-400 hover:text-[#F5F5F4] active:scale-95 transition-all cursor-pointer"
          >
            <Delete className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
