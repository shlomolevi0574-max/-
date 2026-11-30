export type KochavaStatus =
  | "בהפסקת סיגריה מאחורי הסניף"
  | "תור עד אילת בקופה"
  | "שירה חופרת בקשר"
  | "באמצע פדיקור";

export type EffortLevel =
  | "עצלנות מוחלטת"
  | "מאמץ מינימלי"
  | "השקעה של 5 דקות";

export interface RevengePlan {
  id: string;
  targetName: string;
  offenseSummary: string;
  revengeTitle: string;
  revengeSteps: string[];
  whatsappMessageDraft: string;
  effortLevel: EffortLevel;
  bitAmount: number;
  status: "חוב פתוח" | "שולם בביט";
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
  plan?: RevengePlan;
  kochavaStatus?: KochavaStatus;
  quotedBitAmount?: number;
}

export interface KochavaApiResponse {
  reply: string;
  isPlanReady: boolean;
  targetName: string;
  offenseSummary: string;
  revengeTitle: string;
  revengeSteps: string[];
  whatsappMessageDraft: string;
  effortLevel: EffortLevel;
  bitAmount: number;
  kochavaStatus: KochavaStatus;
}

export type WhatsAppTone =
  | "עקיצה מנומסת"
  | "פסיב-אגרסיב מתוחכם"
  | "נוסח כוכבה שביט";

export interface WhatsAppPolishResponse {
  message: string;
  kochavaComment: string;
  bitFee: number;
}
