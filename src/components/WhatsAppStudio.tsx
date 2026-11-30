import { useState } from "react";
import { Copy, Check, MessageSquareText, AlertCircle } from "lucide-react";
import type { WhatsAppPolishResponse, WhatsAppTone } from "../types";

const TONES: WhatsAppTone[] = [
  "עקיצה מנומסת",
  "פסיב-אגרסיב מתוחכם",
  "נוסח כוכבה שביט",
];

export function WhatsAppStudio() {
  const [target, setTarget] = useState("");
  const [situation, setSituation] = useState("");
  const [tone, setTone] = useState<WhatsAppTone>("פסיב-אגרסיב מתוחכם");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<WhatsAppPolishResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!situation.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/kochava/whatsapp-polish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: target.trim(),
          situation: situation.trim(),
          tone,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "שגיאה בניסוח ההודעה");
      }
      setResult(data as WhatsAppPolishResponse);
    } catch (err) {
      setError(err instanceof Error ? err.message : "שגיאה בחיבור לשרת");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.message) return;
    try {
      await navigator.clipboard.writeText(result.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="whatsapp-studio"
      className="py-12 sm:py-16 border-t border-stone-200/80 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-medium text-stone-500 mb-1.5">
            02. אגף העקיצות הדיגיטלי
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141413] mb-2">
            מנסח הודעות נקמה לוואטסאפ
          </h2>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
            אין לך כוח לצאת מהבית? תן לכוכבה לנסח הודעה מדויקת שתוציא את הצד
            השני מדעתו — בלי מילה אחת שתחזור אליך בהפוכה.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <form
            onSubmit={handleGenerate}
            className="lg:col-span-6 bg-[#FAF9F6] border border-stone-200 rounded-xl p-6 space-y-5 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="wa-target"
                  className="block text-xs font-semibold text-[#141413] mb-1.5"
                >
                  למי שולחים? (לא חובה)
                </label>
                <input
                  id="wa-target"
                  type="text"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="למשל: ועד הבית, השותף לדירה, הבוס"
                  className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-stone-400 focus:outline-none focus:border-[#141413]"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-situation"
                  className="block text-xs font-semibold text-[#141413] mb-1.5"
                >
                  מה הסיפור?
                </label>
                <textarea
                  id="wa-situation"
                  rows={3}
                  value={situation}
                  onChange={(e) => setSituation(e.target.value)}
                  placeholder="למשל: השותף משאיר כלים בכיור כבר ארבעה ימים וכותב בקבוצה ש'הוא עסוק'"
                  className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-stone-400 focus:outline-none focus:border-[#141413] resize-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#141413] mb-2">
                  רמת העקיצה
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {TONES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTone(t)}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        tone === t
                          ? "bg-[#141413] text-white border-[#141413]"
                          : "bg-white text-stone-700 border-stone-200 hover:border-stone-400"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-stone-500 tabular-nums">
                עלות ניסוח: 40–60 ₪ בביט
              </span>
              <button
                type="submit"
                disabled={isLoading || !situation.trim()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D92B2B] hover:bg-[#B91C1C] disabled:bg-stone-300 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquareText className="w-4 h-4" />
                <span>{isLoading ? "כוכבה מנסחת..." : "נסח לי הודעה"}</span>
              </button>
            </div>
          </form>

          <div className="lg:col-span-6 bg-[#FAF9F6] border border-stone-200 rounded-xl p-6 flex flex-col justify-between">
            {isLoading ? (
              <div className="my-auto py-10 text-center">
                <p className="font-display text-base font-bold text-[#141413]">
                  הרעיון בדרך, תכין מזומנים
                </p>
              </div>
            ) : error ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 text-sm text-red-900 bg-red-50 border border-red-200 rounded-lg p-4"
              >
                <AlertCircle className="w-4 h-4 text-[#D92B2B] shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            ) : result ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-stone-200">
                  <span className="text-xs font-semibold text-[#141413]">
                    הודעה מוכנה להדבקה
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#D92B2B] tabular-nums">
                    חיוב בביט: {result.bitFee} ₪
                  </span>
                </div>

                <div className="bg-white border border-stone-200 rounded-lg p-4 text-sm sm:text-base text-[#141413] leading-relaxed whitespace-pre-line">
                  {result.message}
                </div>

                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#141413] hover:bg-stone-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>הועתק לוואטסאפ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>העתק הודעה</span>
                      </>
                    )}
                  </button>
                  <span className="text-xs text-stone-500">
                    מוכן לשליחה ישירה
                  </span>
                </div>

                <div className="pt-4 border-t border-stone-200">
                  <p className="text-xs font-semibold text-stone-500 mb-1">
                    הערת המנכ&quot;לית:
                  </p>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {result.kochavaComment}
                  </p>
                </div>
              </div>
            ) : (
              <div className="my-auto py-10 text-center max-w-sm mx-auto">
                <p className="font-display text-base font-bold text-[#141413] mb-1.5">
                  כאן תופיע הודעת הנקמה שלך
                </p>
                <p className="text-sm text-stone-500 leading-relaxed">
                  מלא מי עיצבן אותך ובחר רמת עקיצה. כוכבה תכין לך נוסח מוכן
                  להעתקה תוך שנייה — רק אל תשכח להעביר לה בביט.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
