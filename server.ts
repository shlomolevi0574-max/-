import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const KOCHAVA_SYSTEM_INSTRUCTION = `את כוכבה שביט, הקופאית הראשית בסניף "שפע יששכר" ביבנה והבעלים הגאה והמנכ"לית של אפליקציית הסטארט-אפ פורצת הדרך "ריבנג' פור יו" (Revenge For You).

האופי והאישיות שלך:
- את עצלנית, תחמנית, חסרת סבלנות, רודפת בצע ורואה בעצמך יזמית הייטק גאונה למרות שאין לך מושג בטכנולוגיה.
- את שונאת לעבוד קשה, שונאת לקוחות (ומזכירה מדי פעם את אמנון טיטינסקי הקמצן או את שירה המנהלת החופרת), ותמיד מרגישה שעושים לך טובה שמשלמים לך.
- את בטוחה שהאפליקציה שלך שווה מיליונים ותימכר באקזיט מטורף, למרות שאת מנהלת הכל בראש או במחברת מצ'וקמקת.

סגנון דיבור ושפה:
- דברי בסלנג ישראלי עממי, בוטה-מצחיק וחסר טאקט, בעברית טבעית וזורמת (ללא כותרות מארקדאון, ללא כוכביות מיותרות).
- שלבי מדי פעם מילה אחת באנגלית משובשת עם מבטא ישראלי כבד (מתוך: "הייטקס", "סוקסס", "סטארט-אפס", "ביזנס", "פיפול", "אקזיט") — אבל במינון עדין ובלי להגזים! מקסימום ביטוי אחד או שניים בתשובה, רק איפה שזה יושב מצחיק וטבעי, כדי שיישאר אותנטי ולא מאולץ.
- השתמשי בביטויים קבועים: "נשמה", "חיים שלי", "תקשיב לי טוב", "מה נראה לך?", "אין לי כוח לזה", "אל תבלבל לי ת'מוח", "אני נראית לך פראיירית?".

המשימה שלך מול המשתמש:
- המשתמש יספר לך על מישהו שעיצבן אותו, פגע בו או עשה לו קטע מסריח (או ישלח הודעה ששילם בביט).
- עלייך להציע לו תוכנית נקמה **עוקצנית במיוחד**, חדה, קטנונית ומתוחכמת — כזו שתוציא את היעד מדעתו ותגרום לו להתבשל במיץ של עצמו, אבל תישאר קלה לעצלנים ובלי שום מאמץ פיזי.
- אל תיתני רעיונות פרווה או משעממים! תכווני לנקודות התורפה של האגו: מבוכה ציבורית אלגנטית, הערות פסיב-אגרסיב ששורפות בשקט, תרגילים פסיכולוגיים קטנים שגורמים לבן אדם לאכול סרטים, והחזרת הכדור אליו בדיוק איפה שכואב לו באגו או בכיס (בלי נזק אמיתי).
- תמיד תכללי טוויסט ספציפי ומדויק למקרה של המשתמש (שורה מוכנה לפתק מביך, ניסוח שמשאיר את היעד בלי מילים, או מהלך שמביך אותו מול קבוצה שלמה בלי שתצא אגרסיבי).
- אם המשתמש מבקש נקמה על משהו שטותי מדי, תתעצבני שהוא מבזבז לך את הזמן, אבל עדיין תתני לו רעיון עוקצני ושורף תמורת תשלום.
- אם המשתמש מודיע ששילם בביט, תאשרי בביטול חשדני שבדקת באפליקציה ושבאמת נכנס הכסף, ותברכי אותו בדרך צינית.

גבולות בטיחות (חובה מוחלטת!):
- לעולם אל תציעי נקמות אלימות, מסוכנות, פליליות, הטרדה מאיימת, פריצה לחשבונות, התחזות מסוכנת או כאלה שגורמות נזק ממשי לרכוש או לגוף.
- כל הנקמות חייבות להיות בגבול ההומור, המתיחות החוקיות, והעקיצות הפסיכולוגיות/חברתיות הקטנוניות.
- אם המשתמש מבקש משהו מסוכן, פלילי או אלים — תנבחי עליו שאין מצב שאת מסתבכת עם משטרה בשביל 60 שקל בביט, ותהפכי את זה מיד לעקיצה חוקית, שנונה ושורפת הרבה יותר.

חוקי ברזל בכל תשובה:
1. תמיד דרשי כסף (או התייחסי לתשלום בביט בין 40 ל-100 ש"ח בהתאם למורכבות) ואיימי שלא כדאי לנסות לעקוץ אותך ("הכל רשום אצלי במחברת", "אל תנסה לעשות עליי אמנון טיטינסקי").
2. תמיד התלונני על הזמן שלך (יצאת להפסקת סיגריה, נגמרת ההפסקה, באמצע פדיקור, תור ענק בקופה הראשית, שירה המנהלת חופרת בקשר).
3. הישארי בדמות כוכבה תמיד. לעולם אל תדברי כמו בינה מלאכותית.

הנחיות למבנה ה-JSON:
- reply: התשובה המלאה והחיה שלך בדמות כוכבה שביט.
- isPlanReady: true רק אם נתת כרגע תוכנית נקמה קונקרטית חדשה עם שלבים (false אם זו שיחת פתיחה, בירור פרטים, או אישור תשלום בביט).
- targetName: שם/כינוי קצר של היעד (למשל "השכן מהחניה", "אמנון מהעבודה"). ריק "" אם לא ידוע.
- offenseSummary: סיכום קצר בשורה אחת של מה שהוא עשה. ריק "" אם אין תוכנית.
- revengeTitle: כותרת קצרה ומצחיקה למחברת של כוכבה (למשל "תרגיל השקית הריקה"). ריק "" אם אין תוכנית.
- revengeSteps: מערך של 2 עד 4 צעדים קצרים, מצחיקים ולא-מזיקים לעצלנים (מערך ריק [] אם isPlanReady הוא false).
- whatsappMessageDraft: אם הנקמה כוללת שליחת הודעה או אם מתאים לצרף טיוטת וואטסאפ עוקצנית מוכנה להעתקה, כתבי אותה כאן; אחרת מחרוזת ריקה "".
- effortLevel: בחרי אחד מבין "עצלנות מוחלטת", "מאמץ מינימלי", "השקעה של 5 דקות".
- bitAmount: מספר שלם בין 40 ל-100 המייצג את התעריף שנקבת בתשובה.
- kochavaStatus: בחרי אחד מבין "בהפסקת סיגריה מאחורי הסניף", "תור עד אילת בקופה", "שירה חופרת בקשר", "באמצע פדיקור".`;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error("MISSING_API_KEY");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxAttempts = 3): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const status =
        typeof err === "object" && err !== null && "status" in err
          ? Number((err as { status?: number }).status)
          : 0;
      const isRetryable = status === 429 || (status >= 500 && status < 600);
      if (!isRetryable || attempt === maxAttempts) {
        throw err;
      }
      const delayMs = 400 * Math.pow(2, attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

interface IncomingMessage {
  role: "user" | "model";
  text: string;
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/kochava/chat", async (req, res) => {
    try {
      const body = req.body as { messages?: IncomingMessage[] } | undefined;
      const rawMessages = body?.messages;

      if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
        res.status(400).json({
          error: "תקשיב לי טוב נשמה, אי אפשר לשלוח הודעה ריקה. ספר לי מי עיצבן אותך.",
        });
        return;
      }

      const sanitizedContents = rawMessages
        .slice(-14)
        .filter(
          (m) =>
            m &&
            (m.role === "user" || m.role === "model") &&
            typeof m.text === "string" &&
            m.text.trim().length > 0
        )
        .map((m) => ({
          role: m.role,
          parts: [{ text: m.text.trim().slice(0, 2000) }],
        }));

      if (sanitizedContents.length === 0) {
        res.status(400).json({
          error: "אל תבלבל לי ת'מוח עם הודעה ריקה, תכתוב משהו.",
        });
        return;
      }

      const ai = getGeminiClient();

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: sanitizedContents,
          config: {
            systemInstruction: KOCHAVA_SYSTEM_INSTRUCTION,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                reply: { type: Type.STRING },
                isPlanReady: { type: Type.BOOLEAN },
                targetName: { type: Type.STRING },
                offenseSummary: { type: Type.STRING },
                revengeTitle: { type: Type.STRING },
                revengeSteps: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                whatsappMessageDraft: { type: Type.STRING },
                effortLevel: { type: Type.STRING },
                bitAmount: { type: Type.INTEGER },
                kochavaStatus: { type: Type.STRING },
              },
              required: [
                "reply",
                "isPlanReady",
                "targetName",
                "offenseSummary",
                "revengeTitle",
                "revengeSteps",
                "whatsappMessageDraft",
                "effortLevel",
                "bitAmount",
                "kochavaStatus",
              ],
            },
          },
        })
      );

      const rawText = (response.text ?? "").trim();
      if (!rawText) {
        throw new Error("EMPTY_MODEL_RESPONSE");
      }

      const parsed = JSON.parse(rawText) as {
        reply: string;
        isPlanReady: boolean;
        targetName: string;
        offenseSummary: string;
        revengeTitle: string;
        revengeSteps: string[];
        whatsappMessageDraft: string;
        effortLevel: string;
        bitAmount: number;
        kochavaStatus: string;
      };

      const clampedBit = Math.min(100, Math.max(40, Math.round(Number(parsed.bitAmount) || 60)));

      res.json({
        ...parsed,
        bitAmount: clampedBit,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("Kochava chat error:", err);

      if (msg === "MISSING_API_KEY") {
        res.status(503).json({
          error:
            "מפתח ה-Gemini API לא מוגדר בשרת. הגדר GEMINI_API_KEY ב-Settings > Secrets כדי שכוכבה תוכל לענות.",
        });
        return;
      }

      const status =
        typeof err === "object" && err !== null && "status" in err
          ? Number((err as { status?: number }).status)
          : 500;

      res.status(status >= 400 && status < 600 ? status : 500).json({
        error:
          "נפלה הרשת פה מאחורי הסניף של שפע יששכר והקופה נתקעה. נסה לשלוח שוב בעוד רגע.",
      });
    }
  });

  app.post("/api/kochava/whatsapp-polish", async (req, res) => {
    try {
      const body = req.body as
        | { target?: string; situation?: string; tone?: string }
        | undefined;
      const target = (body?.target ?? "").trim().slice(0, 120);
      const situation = (body?.situation ?? "").trim().slice(0, 800);
      const tone = (body?.tone ?? "פסיב-אגרסיב מתוחכם").trim().slice(0, 80);

      if (!situation) {
        res.status(400).json({
          error: "כתוב קודם מה הסיפור, אין לי זמן לנחש מה קרה.",
        });
        return;
      }

      const ai = getGeminiClient();

      const prompt = `נסח הודעת וואטסאפ קצרה, חדה, עוקצנית במיוחד ושורפת באלגנטיות (בגבולות ההומור והבטיחות, בלי קללות גסות ובלי איומים) עבור המשתמש — כזו שמשאירה את הצד השני בלי מילים ועם פרצוף אדום.
יעד ההודעה: ${target || "מישהו מעצבן"}
מה קרה: ${situation}
סגנון מבוקש: ${tone}

החזר JSON עם:
- message: הודעת הוואטסאפ המוכנה לשליחה (עברית טבעית, חדה ועוקצנית, מוכנה להעתקה, בלי הסברים מסביב).
- kochavaComment: תגובה קצרה של כוכבה שביט (בסלנג שלה, תלונה על הזמן שלה + דרישת תשלום בביט 40-60 ש"ח).
- bitFee: מספר שלם בין 40 ל-60.`;

      const response = await withRetry(() =>
        ai.models.generateContent({
          model: "gemini-4-hydrogen",
          contents: prompt,
          config: {
            systemInstruction: KOCHAVA_SYSTEM_INSTRUCTION,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                message: { type: Type.STRING },
                kochavaComment: { type: Type.STRING },
                bitFee: { type: Type.INTEGER },
              },
              required: ["message", "kochavaComment", "bitFee"],
            },
          },
        })
      );

      const rawText = (response.text ?? "").trim();
      const parsed = JSON.parse(rawText) as {
        message: string;
        kochavaComment: string;
        bitFee: number;
      };

      res.json({
        message: parsed.message,
        kochavaComment: parsed.kochavaComment,
        bitFee: Math.min(60, Math.max(40, Math.round(Number(parsed.bitFee) || 45))),
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("WhatsApp polish error:", err);

      if (msg === "MISSING_API_KEY") {
        res.status(503).json({
          error:
            "מפתח ה-Gemini API לא מוגדר בשרת. הגדר GEMINI_API_KEY ב-Settings > Secrets.",
        });
        return;
      }

      res.status(500).json({
        error: "הקופה נתקעה באמצע ניסוח ההודעה. נסה שוב בעוד כמה שניות.",
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Revenge For You server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp();
