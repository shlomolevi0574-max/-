interface HeaderProps {
  openDebtTotal: number;
  onSettleClick: () => void;
}

export function Header({ openDebtTotal, onSettleClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-stone-200/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0"
        >
          ריבנג&apos; פור יו
        </a>

        <nav
          aria-label="ניווט ראשי"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#consultation"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0"
          >
            עמדת הייעוץ
          </a>
          <a
            href="#notebook"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0"
          >
            מחברת החובות
          </a>
          <a
            href="#whatsapp-studio"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0"
          >
            מנסח הווטסאפ
          </a>
          <a
            href="#pricing"
            className="hover:text-[#141413] transition-colors whitespace-nowrap shrink-0"
          >
            מחירון ותנאים
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onSettleClick}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#D92B2B] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92B2B] tabular-nums"
          >
            {openDebtTotal > 0
              ? `הסדרת חוב (${openDebtTotal} ₪)`
              : "הסדרת חוב בביט"}
          </button>
        </div>
      </div>
    </header>
  );
}
