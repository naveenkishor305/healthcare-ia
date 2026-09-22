import type { ActivityTone } from "./patient";

/* ------------------------------ Vitals ------------------------------ */

export interface VitalsReading {
  id: string;
  mrn: string;
  recordedAt: string; // ISO date-time
  recordedBy: string;
  systolic: number;
  diastolic: number;
  heartRate: number;
  temperatureC: number;
  respiratoryRate: number;
  spo2: number;
  painScore: number; // 0–10
}

/* -------------------------- Diagnostic orders ----------------------- */

export type OrderType = "lab" | "imaging";
export type OrderPriority = "routine" | "urgent" | "stat";

/**
 * Order lifecycle per the Spine design contract (§7.3): placed → accepted
 * → in-progress → completed, with cancelled as the exit state.
 */
export type OrderStatus =
  | "placed"
  | "accepted"
  | "in-progress"
  | "completed"
  | "cancelled";

export type ResultFlag = "normal" | "abnormal" | "critical";

export interface OrderResult {
  id: string;
  summary: string; // e.g. "Troponin I 4.2 ng/mL (ref < 0.04)"
  flag: ResultFlag;
  resultedAt: string;
  verifiedBy: string;
  verifiedAt: string;
  /** Critical results require explicit acknowledgment (Spine §7.3). */
  acknowledgedBy?: string;
  acknowledgedAt?: string;
}

export interface DiagnosticOrder {
  id: string;
  mrn: string;
  catalogId: string;
  name: string;
  type: OrderType;
  priority: OrderPriority;
  status: OrderStatus;
  orderedBy: string;
  orderedAt: string;
  clinicalNote?: string;
  result?: OrderResult;
}

/* ------------------------------ Diagnoses --------------------------- */

export interface Diagnosis {
  id: string;
  mrn: string;
  text: string;
  kind: "primary" | "secondary";
  recordedBy: string;
  recordedAt: string;
}

/* ------------------------------- Events ----------------------------- */

export interface ClinicalActivity {
  id: string;
  mrn: string;
  at: string;
  actor: string;
  description: string;
  tone?: ActivityTone;
}
