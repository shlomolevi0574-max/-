import { useState, useRef, useEffect } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ConsultationDesk } from "./components/ConsultationDesk";
import { WhatsAppStudio } from "./components/WhatsAppStudio";
import { PricingAndStory } from "./components/PricingAndStory";
import type {
  ChatMessage,
  EffortLevel,
  KochavaApiResponse,
  KochavaStatus,
  RevengePlan,
} from "./types";

const NOTEBOOK_STORAGE_KEY = "revenge_for_you_notebook_v1";

function formatTime(): string {
  return new Date().toLocaleTimeString("he-IL", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: "welcome-kochava",
      role: "model",
      timestamp: formatTime(),
      kochavaStatus: "בהפסקת סיגריה מאחורי הסניף",
      text: `הלו?! נו דבר כבר נשמה, אני בדיוק בהפסקת סיגריה מאחורי הסניף של "שפע יששכר" ביבנה, יש לי תור עד אילת בקופה הראשית ושירה המנהלת כבר חופרת לי בקשר לחזור. אין לי כוח לזה.

ברוך הבא ל"ריבנג' פור יו" – הסטארט-אפ הכי גאוני שתראה בחיים שלך, הולך להיות פה אקזיט של מיליונים, תרשום את המילה שלי. אני כוכבה שביט, המנכ"לית והבעלים.

לפני שאתה מתחיל לחפור: השירות שלי עולה בין 40 ל-100 שקל בהעברה בביט, תלוי כמה אני צריכה לאמץ ת'מוח בשבילך. הכל רשום אצלי פה במחברת, אז אל תנסה לעשות עליי אמנון טיטינסקי ולהיעלם בלי לשלם. יאללה חיים שלי, מי עיצבן אותך?`,
    },
  ];
}

function loadSavedPlans(): RevengePlan[] {
  try {
    const raw = localStorage.getItem(NOTEBOOK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RevengePlan[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>(createInitialMessages);
  const [plans, setPlans] = useState<RevengePlan[]>(loadSavedPlans);
  const [currentStatus, setCurrentStatus] = useState<KochavaStatus>(
    "בהפסקת סיגריה מאחורי הסניף"
  );
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const chatInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(NOTEBOOK_STORAGE_KEY, JSON.stringify(plans));
    } catch {
      // Ignore storage quota issues
    }
  }, [plans]);

  const sendMessageToKochava = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    setErrorMessage(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
      timestamp: formatTime(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setIsSending(true);

    try {
      const payloadMessages = nextMessages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch("/api/kochava/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.error || "אירעה שגיאה בתקשורת עם הקופה הראשית."
        );
      }

      const apiData = data as KochavaApiResponse;
      if (apiData.kochavaStatus) {
        setCurrentStatus(apiData.kochavaStatus);
      }

      let newPlan: RevengePlan | undefined;
      if (apiData.isPlanReady && apiData.revengeSteps.length > 0) {
        const validEffort: EffortLevel =
          apiData.effortLevel === "עצלנות מוחלטת" ||
          apiData.effortLevel === "מאמץ מינימלי" ||
          apiData.effortLevel === "השקעה של 5 דקות"
            ? apiData.effortLevel
            : "עצלנות מוחלטת";

        newPlan = {
          id: `plan-${Date.now()}`,
          targetName: apiData.targetName || "המטרה",
          offenseSummary: apiData.offenseSummary || "",
          revengeTitle: apiData.revengeTitle || "מבצע נקמה קטנוני",
          revengeSteps: apiData.revengeSteps,
          whatsappMessageDraft: apiData.whatsappMessageDraft || "",
          effortLevel: validEffort,
          bitAmount: apiData.bitAmount || 60,
          status: "חוב פתוח",
          createdAt: formatTime(),
        };

        setPlans((prev) => [newPlan!, ...prev]);
      }

      const kochavaMsg: ChatMessage = {
        id: `kochava-${Date.now()}`,
        role: "model",
        text: apiData.reply,
        timestamp: formatTime(),
        plan: newPlan,
        kochavaStatus: apiData.kochavaStatus,
        quotedBitAmount: apiData.bitAmount,
      };

      setMessages((prev) => [...prev, kochavaMsg]);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "משהו נתקע בקופה. נסה לשלוח שוב."
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleResetChat = () => {
    setErrorMessage(null);
    setMessages(createInitialMessages());
    setCurrentStatus("בהפסקת סיגריה מאחורי הסניף");
  };

  const handlePayPlanInBit = (planId: string) => {
    const targetPlan = plans.find((p) => p.id === planId);
    if (!targetPlan || targetPlan.status === "שולם בביט" || isSending) return;

    setPlans((prev) =>
      prev.map((p) => (p.id === planId ? { ...p, status: "שולם בביט" } : p))
    );

    sendMessageToKochava(
      `כוכבה, העברתי לך עכשיו ${targetPlan.bitAmount} ש״ח בביט על "${targetPlan.revengeTitle}". תבדקי שנכנס.`
    );
  };

  const handleDeletePlan = (planId: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== planId));
  };

  const handleStartConsultation = () => {
    const el = document.getElementById("consultation");
    el?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => chatInputRef.current?.focus(), 350);
  };

  const handleSettleFromHeader = () => {
    const el = document.getElementById("notebook");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const openDebtTotal = plans
    .filter((p) => p.status === "חוב פתוח")
    .reduce((sum, p) => sum + p.bitAmount, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141413]">
      <Header
        openDebtTotal={openDebtTotal}
        onSettleClick={handleSettleFromHeader}
      />

      <main className="flex-1">
        <HeroSection onStartConsultation={handleStartConsultation} />

        <ConsultationDesk
          messages={messages}
          plans={plans}
          currentStatus={currentStatus}
          isSending={isSending}
          errorMessage={errorMessage}
          chatInputRef={chatInputRef}
          onSendMessage={sendMessageToKochava}
          onResetChat={handleResetChat}
          onPayPlanInBit={handlePayPlanInBit}
          onDeletePlan={handleDeletePlan}
          onDismissError={() => setErrorMessage(null)}
        />

        <WhatsAppStudio />

        <PricingAndStory />
      </main>

      <footer className="border-t border-stone-200 bg-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-[#141413]">
              ריבנג&apos; פור יו
            </span>
            <span aria-hidden="true">·</span>
            <span>בבעלות כוכבה שביט · סניף שפע יששכר יבנה</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#consultation" className="hover:text-[#141413] transition-colors">
              עמדת הייעוץ
            </a>
            <a href="#notebook" className="hover:text-[#141413] transition-colors">
              מחברת החובות
            </a>
            <a href="#whatsapp-studio" className="hover:text-[#141413] transition-colors">
              מנסח הווטסאפ
            </a>
            <a href="#pricing" className="hover:text-[#141413] transition-colors">
              מחירון ביט
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
