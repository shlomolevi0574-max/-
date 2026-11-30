const PRICING_TIERS = [
  {
    title: "עקיצה קטנה לעצלנים",
    audience: "למי שרוצה לצאת ידי חובה מהספה",
    price: "40 ₪",
    details:
      "פתק פסיב-אגרסיב לשמשה, הודעת וואטסאפ עוקצנית או תגובה מדויקת בקבוצת הבניין בלי להרים את הראש מהטלפון.",
  },
  {
    title: "מהלך פסיכולוגי מתוחכם",
    audience: "לעקיצות מתמשכות נגד שכנים וקולגות",
    price: "60–75 ₪",
    details:
      "תרגיל שקט שגורם לצד השני לתהות מה הוא עשה לא בסדר — בלי להפר חוקים ובלי להזיע אפילו טיפה.",
  },
  {
    title: "חבילת אקסטרה עוקצנית",
    audience: "למקרים קשים של קמצנים וגונבי חניה",
    price: "80–100 ₪",
    details:
      "תוכנית רב-שלבית שמבוססת על ניסיון של 20 שנה מול לקוחות קופה ראשית. דורשת אפס כושר גופני והרבה חוצפה.",
  },
];

export function PricingAndStory() {
  return (
    <section
      id="pricing"
      className="py-12 sm:py-16 border-t border-stone-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Pricing Ledger */}
        <div>
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-medium text-stone-500 mb-1.5">
              03. תעריפון ביט וחוקי ברזל
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141413] mb-2">
              כמה זה עולה ומה הגבולות של העסק
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              בלי כרטיסי מועדון, בלי הנחות של אמנון טיטינסקי ובלי אשראי ב-36
              תשלומים. העברה בביט בלבד.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.title}
                className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-stone-500 mb-2">{tier.audience}</p>
                  <h3 className="font-display text-lg font-bold text-[#141413] mb-3">
                    {tier.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6">
                    {tier.details}
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-100 flex items-baseline justify-between">
                  <span className="text-xs text-stone-500">תשלום בביט</span>
                  <span className="font-mono text-lg font-bold text-[#D92B2B] tabular-nums">
                    {tier.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Startup Story & Safety Rules */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-[#141413] text-white border border-stone-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-stone-400 mb-2">
                המטה הראשי · סניף שפע יששכר יבנה
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-4">
                איך נולד הסטארט-אפ של כוכבה שביט?
              </h3>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed mb-6">
                אחרי שנים של עמידה מול לקוחות שחושבים שקופון שפג תוקפו ב-2019
                עדיין תופס, כוכבה הבינה שהידע שלה בייבוש אנשים שווה מיליונים.
                היום היא מנהלת את האימפריה בין הפסקת סיגריה מאחורי הסניף לבין
                צעקות משירה המנהלת בקשר — עם מחברת ספירלה אחת ומספר ביט.
              </p>
            </div>
            <div className="pt-4 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400">
              <span>מיקום: קופה 1, יבנה</span>
              <span>זמינות: תלוי באורך התור</span>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-stone-200 rounded-xl p-6 sm:p-8 flex flex-col justify-center">
            <p className="text-xs font-medium text-stone-500 mb-2">
              תנאי שימוש ובטיחות (חובה לקרוא)
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141413] mb-4">
              עקרונות הביזנס — אפס אלימות, אפס נזק
            </h3>
            <ul className="space-y-3 text-sm text-stone-700 leading-relaxed">
              <li className="pb-3 border-b border-stone-100">
                <strong className="text-[#141413]">
                  01. רק הומור ועקיצות קטנות:
                </strong>{" "}
                כוכבה לא נותנת רעיונות אלימים, פליליים או כאלה שפוגעים ברכוש
                ובגוף. בשביל 60 שקל בביט היא לא מתקרבת לתחנת משטרה.
              </li>
              <li className="pb-3 border-b border-stone-100">
                <strong className="text-[#141413]">
                  02. מתאים לעצלנים בלבד:
                </strong>{" "}
                כל תוכנית חייבת לעבוד בלי מאמץ פיזי, בלי לרוץ ובלי להתעייף.
              </li>
              <li>
                <strong className="text-[#141413]">03. הכל נרשם במחברת:</strong>{" "}
                התייעצת? קיבלת תוכנית? סגור חשבון בביט ואל תנסה להיעלם כמו
                אמנון טיטינסקי.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
