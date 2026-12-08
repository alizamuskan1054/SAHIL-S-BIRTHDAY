interface HeaderProps {
  onCelebrate: () => void;
}

export function Header({ onCelebrate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080B]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 md:gap-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#F5F5F4] whitespace-nowrap shrink-0"
        >
          Sahil Ali
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-3.5 overflow-x-auto text-xs font-medium text-zinc-400 sm:gap-7 sm:text-sm"
        >
          <a
            href="#notes"
            className="hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0"
          >
            Notes
          </a>
          <a
            href="#gallery"
            className="hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0"
          >
            Photos
          </a>
          <a
            href="#wishes-wall"
            className="hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0"
          >
            Wishes
          </a>
          <a
            href="#surprise"
            className="hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0"
          >
            Surprise
          </a>
          <a
            href="#letter"
            className="hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0"
          >
            Letter
          </a>
          <a
            href="#cake"
            className="hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0"
          >
            Cake
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onCelebrate}
            className="min-h-[38px] rounded-lg bg-[#E8B954] px-3.5 py-2 text-xs font-semibold text-[#07080B] hover:bg-[#F3CA6B] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Celebrate
          </button>
        </div>
      </div>
    </header>
  );
}
