import { ArrowDownLeft } from "lucide-react";

interface HeroSectionProps {
  onStartConsultation: () => void;
}

export function HeroSection({ onStartConsultation }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-stone-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-stone-500 mb-4">
              סניף שפע יששכר יבנה <span aria-hidden="true">·</span> המנכ&quot;לית
              והבעלים כוכבה שביט
            </p>

            <h1
              className="font-display font-bold text-[#141413] border-[#b83321] leading-[1.12] tracking-tight mb-2"
              style={{
                fontSize: "clamp(2.25rem, 4vw, 3.5rem)",
                textWrap: "balance",
              }}
            >
              עיצבנו אותך? תכין ביט ונסגור להם פינה.
            </h1>

            <p className="text-xs text-stone-500 mb-5">
              האתר הזה לא קשור לכאן11 והכל בשביל הכיף
            </p>

            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl mb-8">
              אפליקציית ההייטקס הראשונה בישראל לנקמות קטנוניות בלי לקום מהכיסא.
              ספר לי מהר מי עשה לך קטע מסריח — יש לי תור עד אילת בקופה הראשית
              ואין לי כוח לחפירות — ותקבל תוכנית פעולה עוקצנית ישירות מהמחברת.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onStartConsultation}
                className="px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#D92B2B] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D92B2B]"
              >
                פתח תיק נקמה עכשיו
              </button>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-700 hover:text-[#141413] underline underline-offset-4 decoration-stone-300 hover:decoration-[#141413] transition-colors whitespace-nowrap shrink-0"
              >
                <span>מחירון ביט וחוקי ברזל</span>
                <ArrowDownLeft className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 bg-[#141413] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between border border-stone-800">
              <div className="pb-5 border-b border-stone-800 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs text-stone-400 mb-1">
                    קופה ראשית 1 · שפע יששכר יבנה
                  </p>
                  <p className="font-display text-lg font-bold">
                    כרטיס פתיחת תיק נקמה
                  </p>
                </div>
                <span className="font-mono text-xs text-stone-400 tabular-nums">
                  #RFY-2026
                </span>
              </div>

              <div className="py-6 space-y-4 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-stone-400">מנכ&quot;לית ומייסדת</span>
                  <span className="font-medium text-white">כוכבה שביט</span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-stone-400">סגנון עבודה</span>
                  <span className="font-medium text-white">
                    עקיצות חדות · 0% מאמץ
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-stone-400">שעות מענה</span>
                  <span className="font-medium text-white">
                    בהפסקת סיגריה / פדיקור
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-stone-400">אמצעי תשלום בלעדי</span>
                  <span className="font-mono font-semibold text-[#F87171] tabular-nums">
                    40–100 ₪ בביט
                  </span>
                </div>
              </div>

              <div className="pt-5 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400">
                <span>הכל נרשם במחברת ספירלה</span>
                <span>בלי תרגילים של אמנון טיטינסקי</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-stone-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-stone-500 mb-1">תעריף ייעוץ בביט</p>
            <p className="font-mono text-lg font-semibold text-[#141413] tabular-nums">
              40–100 ₪
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500 mb-1">מאמץ פיזי נדרש</p>
            <p className="font-mono text-lg font-semibold text-[#141413] tabular-nums">
              0% קימה מהספה
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500 mb-1">גיבוי וניהול תיקים</p>
            <p className="text-lg font-semibold text-[#141413]">
              מחברת ספירלה + הראש
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500 mb-1">מדיניות לקוחות קמצנים</p>
            <p className="text-lg font-semibold text-[#141413]">
              ללא אמנון טיטינסקי
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
