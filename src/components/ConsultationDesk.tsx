import { useState, useRef, useEffect } from "react";
import {
  Send,
  RotateCcw,
  Copy,
  Check,
  Search,
  Trash2,
  CreditCard,
  AlertCircle,
} from "lucide-react";
import type { ChatMessage, KochavaStatus, RevengePlan } from "../types";

interface ConsultationDeskProps {
  messages: ChatMessage[];
  plans: RevengePlan[];
  currentStatus: KochavaStatus;
  isSending: boolean;
  errorMessage: string | null;
  chatInputRef: React.RefObject<HTMLTextAreaElement | null>;
  onSendMessage: (text: string) => void;
  onResetChat: () => void;
  onPayPlanInBit: (planId: string) => void;
  onDeletePlan: (planId: string) => void;
  onDismissError: () => void;
}

const QUICK_SCENARIOS = [
  "השכן שלי תמיד תופס שתי חניות מתחת לבניין",
  "חבר לא מחזיר לי 80 שקל בביט כבר חודשיים",
  "מישהו במשרד גונב לי את החלב מהמקרר",
  "דודה שלי חופרת לי בוואטסאפ למה אני לא מתחתן",
];

export function ConsultationDesk({
  messages,
  plans,
  currentStatus,
  isSending,
  errorMessage,
  chatInputRef,
  onSendMessage,
  onResetChat,
  onPayPlanInBit,
  onDeletePlan,
  onDismissError,
}: ConsultationDeskProps) {
  const [inputValue, setInputValue] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [ledgerFilter, setLedgerFilter] = useState<"all" | "open" | "paid">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const streamEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    streamEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages.length, isSending]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isSending) return;
    onSendMessage(trimmed);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const trimmed = inputValue.trim();
      if (!trimmed || isSending) return;
      onSendMessage(trimmed);
      setInputValue("");
    }
  };

  const handleCopyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const openDebtSum = plans
    .filter((p) => p.status === "חוב פתוח")
    .reduce((acc, p) => acc + p.bitAmount, 0);

  const paidSum = plans
    .filter((p) => p.status === "שולם בביט")
    .reduce((acc, p) => acc + p.bitAmount, 0);

  const filteredPlans = plans.filter((p) => {
    if (ledgerFilter === "open" && p.status !== "חוב פתוח") return false;
    if (ledgerFilter === "paid" && p.status !== "שולם בביט") return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return (
        p.targetName.toLowerCase().includes(q) ||
        p.revengeTitle.toLowerCase().includes(q) ||
        p.offenseSummary.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <section id="consultation" className="py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-stone-500 mb-1.5">
              01. עמדת הייעוץ והרישום
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141413]">
              תור לקופה הראשית — ספר לכוכבה מה קרה
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600">
            מצב נוכחי: <span className="font-semibold text-[#141413]">{currentStatus}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Chat Panel */}
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col">
            <div className="px-5 py-3.5 border-b border-stone-200 flex items-center justify-between gap-4 bg-stone-50/70">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#141413] truncate">
                  כוכבה שביט · מנכ&quot;לית ריבנג&apos; פור יו
                </p>
                <p className="text-xs text-stone-500 truncate">
                  ייעוץ נקמות קטנוניות בביט (40–100 ₪)
                </p>
              </div>

              <button
                type="button"
                onClick={onResetChat}
                disabled={isSending}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 hover:text-[#141413] bg-white border border-stone-200 hover:border-stone-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>שיחה חדשה</span>
              </button>
            </div>

            {/* Quick scenario triggers */}
            <div className="px-5 py-3 border-b border-stone-100 bg-[#FAF9F6]/60">
              <p className="text-xs text-stone-500 mb-2">
                אין לך כוח להקליד? בחר תלונה מוכנה:
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_SCENARIOS.map((scenario) => (
                  <button
                    key={scenario}
                    type="button"
                    disabled={isSending}
                    onClick={() => onSendMessage(scenario)}
                    className="px-3 py-1.5 text-xs font-medium text-stone-700 hover:text-[#141413] bg-white border border-stone-200 hover:border-stone-400 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    {scenario}
                  </button>
                ))}
              </div>
            </div>

            {/* Message stream */}
            <div className="p-5 space-y-6 min-h-[380px] max-h-[560px] overflow-y-auto">
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                const linkedPlan = msg.plan
                  ? plans.find((p) => p.id === msg.plan?.id) || msg.plan
                  : undefined;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? "items-start" : "items-stretch"}`}
                  >
                    <div
                      className={
                        isUser
                          ? "max-w-[85%] bg-[#141413] text-white rounded-xl px-4 py-3"
                          : "bg-stone-50/90 border border-stone-200/80 rounded-xl px-4 py-3.5"
                      }
                    >
                      <div className="flex items-center justify-between gap-4 mb-1.5 text-xs">
                        <span
                          className={
                            isUser
                              ? "font-medium text-stone-300"
                              : "font-semibold text-[#141413]"
                          }
                        >
                          {isUser ? "אתה (לקוח)" : "כוכבה שביט"}
                        </span>
                        <span
                          className={
                            isUser
                              ? "font-mono text-stone-400 tabular-nums"
                              : "font-mono text-stone-500 tabular-nums"
                          }
                        >
                          {msg.timestamp}
                        </span>
                      </div>

                      <p
                        className={`text-sm sm:text-[15px] leading-relaxed whitespace-pre-line ${
                          isUser ? "text-stone-100" : "text-[#141413]"
                        }`}
                      >
                        {msg.text}
                      </p>

                      {/* Structured revenge plan inline section separated by hairline */}
                      {linkedPlan && (
                        <div className="mt-4 pt-4 border-t border-stone-200/90 space-y-3">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-display text-base font-bold text-[#141413]">
                              תוכנית במחברת: {linkedPlan.revengeTitle}
                            </h3>
                            <span className="font-mono text-xs font-semibold text-[#D92B2B] tabular-nums">
                              תעריף ביט: {linkedPlan.bitAmount} ₪
                            </span>
                          </div>

                          <p className="text-xs text-stone-500">
                            יעד: {linkedPlan.targetName || "המטרה"}{" "}
                            <span aria-hidden="true">·</span> רמת עצלנות:{" "}
                            {linkedPlan.effortLevel}{" "}
                            <span aria-hidden="true">·</span> סטטוס:{" "}
                            <span
                              className={
                                linkedPlan.status === "שולם בביט"
                                  ? "font-semibold text-emerald-700"
                                  : "font-semibold text-[#D92B2B]"
                              }
                            >
                              {linkedPlan.status}
                            </span>
                          </p>

                          <ol className="space-y-1.5 text-sm text-stone-800">
                            {linkedPlan.revengeSteps.map((step, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="font-mono text-xs font-semibold text-stone-500 mt-0.5 tabular-nums">
                                  0{idx + 1}.
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>

                          {linkedPlan.whatsappMessageDraft && (
                            <div className="pt-3 border-t border-stone-200/70">
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <span className="text-xs font-medium text-stone-600">
                                  נוסח וואטסאפ מוכן להעתקה:
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopyText(
                                      `wa-${linkedPlan.id}`,
                                      linkedPlan.whatsappMessageDraft
                                    )
                                  }
                                  className="inline-flex items-center gap-1 text-xs font-medium text-stone-700 hover:text-[#141413] cursor-pointer whitespace-nowrap shrink-0"
                                >
                                  {copiedId === `wa-${linkedPlan.id}` ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                                      <span>הועתק</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>העתק הודעה</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <p className="text-sm text-[#141413] bg-white border border-stone-200 rounded-lg px-3 py-2">
                                {linkedPlan.whatsappMessageDraft}
                              </p>
                            </div>
                          )}

                          {linkedPlan.status === "חוב פתוח" && (
                            <div className="pt-2">
                              <button
                                type="button"
                                disabled={isSending}
                                onClick={() => onPayPlanInBit(linkedPlan.id)}
                                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#D92B2B] hover:bg-[#B91C1C] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50 tabular-nums"
                              >
                                <CreditCard className="w-3.5 h-3.5" />
                                <span>העברתי {linkedPlan.bitAmount} ₪ בביט</span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isSending && (
                <div className="bg-stone-50 border border-stone-200/80 rounded-xl px-4 py-3 text-sm font-medium text-[#141413]">
                  הרעיון בדרך, תכין מזומנים
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start justify-between gap-3 text-sm text-red-900"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-[#D92B2B] shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onDismissError}
                    className="text-xs font-medium underline shrink-0 cursor-pointer"
                  >
                    סגור
                  </button>
                </div>
              )}

              <div ref={streamEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="p-4 border-t border-stone-200 bg-white flex flex-col sm:flex-row gap-3 items-stretch sm:items-end"
            >
              <div className="flex-1">
                <label htmlFor="kochava-chat-input" className="sr-only">
                  ספר לכוכבה מי עיצבן אותך
                </label>
                <textarea
                  ref={chatInputRef}
                  id="kochava-chat-input"
                  rows={2}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="נו דבר נשמה, מי עיצבן אותך היום? (אנטר לשליחה)"
                  className="w-full resize-none rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-stone-400 focus:outline-none focus:border-[#141413]"
                />
              </div>
              <button
                type="submit"
                disabled={isSending || !inputValue.trim()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 h-[44px] text-sm font-semibold text-white bg-[#D92B2B] hover:bg-[#B91C1C] disabled:bg-stone-300 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>שלח לכוכבה</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Notebook & Bit Debt Ledger */}
          <aside
            id="notebook"
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl overflow-hidden"
          >
            <div className="bg-[#141413] text-white p-5 border-b border-stone-200">
              <h3 className="font-display text-lg font-bold mb-1">
                המחברת המצ&apos;וקמקת — מעקב חובות בביט
              </h3>
              <p className="text-xs text-stone-300">
                הכל רשום אצלי · בלי תרגילים של אמנון טיטינסקי
              </p>
            </div>

            {/* Ledger KPI row */}
            <div className="grid grid-cols-2 border-b border-stone-200 divide-x divide-x-reverse divide-stone-200">
              <div className="p-4">
                <p className="text-xs text-stone-500 mb-1">סך חוב פתוח לביט</p>
                <p className="font-mono text-xl font-semibold text-[#D92B2B] tabular-nums">
                  {openDebtSum} ₪
                </p>
              </div>
              <div className="p-4">
                <p className="text-xs text-stone-500 mb-1">כבר הועבר לכוכבה</p>
                <p className="font-mono text-xl font-semibold text-[#141413] tabular-nums">
                  {paidSum} ₪
                </p>
              </div>
            </div>

            {/* Search & Filter */}
            <div className="p-4 border-b border-stone-200 space-y-3 bg-stone-50/60">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="חפש לפי שם יעד או כותרת נקמה..."
                  className="w-full bg-white border border-stone-200 rounded-lg pr-9 pl-3 py-2 text-xs sm:text-sm text-[#141413] placeholder:text-stone-400 focus:outline-none focus:border-[#141413]"
                />
              </div>

              <div className="flex items-center gap-1 p-1 bg-stone-200/70 rounded-lg">
                {(
                  [
                    { key: "all", label: "הכל" },
                    { key: "open", label: "חוב פתוח" },
                    { key: "paid", label: "שולם בביט" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setLedgerFilter(tab.key)}
                    className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      ledgerFilter === tab.key
                        ? "bg-white text-[#141413] shadow-sm"
                        : "text-stone-600 hover:text-[#141413]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Ledger Rows */}
            <div className="divide-y divide-stone-200 max-h-[420px] overflow-y-auto">
              {filteredPlans.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-sm font-medium text-[#141413] mb-1">
                    {plans.length === 0
                      ? "המחברת ריקה בינתיים"
                      : "אין רשומות שתואמות לסינון"}
                  </p>
                  <p className="text-xs text-stone-500 mb-4 leading-relaxed">
                    {plans.length === 0
                      ? "ברגע שכוכבה תיתן לך תוכנית נקמה בצ׳אט, החוב בביט והשלבים יירשמו כאן אוטומטית."
                      : "נסה לנקות את החיפוש או לעבור ללשונית הכל."}
                  </p>
                  {plans.length === 0 && (
                    <button
                      type="button"
                      onClick={() => chatInputRef.current?.focus()}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#141413] hover:bg-stone-800 rounded-lg transition-colors cursor-pointer"
                    >
                      התחל תלונה ראשונה
                    </button>
                  )}
                </div>
              ) : (
                filteredPlans.map((plan) => (
                  <div key={plan.id} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-stone-500 mb-0.5">
                          {plan.targetName || "יעד לא צוין"}{" "}
                          <span aria-hidden="true">·</span>{" "}
                          <span className="font-mono tabular-nums">{plan.createdAt}</span>
                        </p>
                        <h4 className="font-display text-sm font-bold text-[#141413]">
                          {plan.revengeTitle}
                        </h4>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#141413] shrink-0 tabular-nums">
                        {plan.bitAmount} ₪
                      </span>
                    </div>

                    {plan.offenseSummary && (
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {plan.offenseSummary}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span
                        className={`text-xs font-semibold ${
                          plan.status === "שולם בביט"
                            ? "text-emerald-700"
                            : "text-[#D92B2B]"
                        }`}
                      >
                        {plan.status === "שולם בביט"
                          ? "שולם בביט — מאושר"
                          : "חוב פתוח — ממתין לביט"}
                      </span>

                      <div className="flex items-center gap-2 shrink-0">
                        {plan.status === "חוב פתוח" && (
                          <button
                            type="button"
                            disabled={isSending}
                            onClick={() => onPayPlanInBit(plan.id)}
                            className="px-3 py-1.5 text-xs font-semibold text-white bg-[#D92B2B] hover:bg-[#B91C1C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                          >
                            שילמתי בביט
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDeletePlan(plan.id)}
                          aria-label={`מחק רשומה ${plan.revengeTitle}`}
                          className="p-1.5 text-stone-400 hover:text-stone-700 rounded-md transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
