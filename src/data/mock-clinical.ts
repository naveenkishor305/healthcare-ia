import type {
  ClinicalActivity,
  Diagnosis,
  DiagnosticOrder,
  VitalsReading,
} from "../types/clinical";

/*
  Deterministic clinical seed aligned with the patient seed in
  mock-patients.ts. Dates are relative to "now" for plausible recency.
  Split across mock-clinical.ts (data assembly) and mock-clinical-cases.ts
  (per-patient case definitions) to keep files small.
*/

export interface ClinicalCase {
  mrn: string;
  vitals: Array<{
    hoursAgo: number;
    by: string;
    sys: number;
    dia: number;
    hr: number;
    temp: number;
    rr: number;
    spo2: number;
    pain?: number;
  }>;
  orders: Array<{
    id: string;
    catalogId: string;
    name: string;
    type: "lab" | "imaging";
    priority: "routine" | "urgent" | "stat";
    status: "placed" | "accepted" | "in-progress" | "completed" | "cancelled";
    by: string;
    hoursAgo: number;
    note?: string;
    result?: {
      summary: string;
      flag: "normal" | "abnormal" | "critical";
      hoursAgo: number;
      verifiedBy: string;
      acknowledged?: boolean;
    };
  }>;
  diagnoses: Array<{ text: string; kind: "primary" | "secondary"; by: string; hoursAgo: number }>;
  events: Array<{ hoursAgo: number; actor: string; description: string; tone?: ClinicalActivity["tone"] }>;
}

function isoHours(hoursAgo: number): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - Math.round(hoursAgo * 60));
  return d.toISOString();
}

export function assembleClinicalSeed(cases: ClinicalCase[]): {
  vitals: VitalsReading[];
  orders: DiagnosticOrder[];
  diagnoses: Diagnosis[];
  activity: ClinicalActivity[];
} {
  const vitals: VitalsReading[] = [];
  const orders: DiagnosticOrder[] = [];
  const diagnoses: Diagnosis[] = [];
  const activity: ClinicalActivity[] = [];

  cases.forEach((c, ci) => {
    c.vitals.forEach((v, vi) => {
      vitals.push({
        id: `${c.mrn}-VT-${vi + 1}`,
        mrn: c.mrn,
        recordedAt: isoHours(v.hoursAgo),
        recordedBy: v.by,
        systolic: v.sys,
        diastolic: v.dia,
        heartRate: v.hr,
        temperatureC: v.temp,
        respiratoryRate: v.rr,
        spo2: v.spo2,
        painScore: v.pain ?? 0,
      });
    });

    c.orders.forEach((o, oi) => {
      orders.push({
        id: o.id,
        mrn: c.mrn,
        catalogId: o.catalogId,
        name: o.name,
        type: o.type,
        priority: o.priority,
        status: o.status,
        orderedBy: o.by,
        orderedAt: isoHours(o.hoursAgo),
        clinicalNote: o.note,
        result: o.result
          ? {
              id: `RES-${o.id}`,
              summary: o.result.summary,
              flag: o.result.flag,
              resultedAt: isoHours(o.result.hoursAgo),
              verifiedBy: o.result.verifiedBy,
              verifiedAt: isoHours(o.result.hoursAgo),
              acknowledgedBy: o.result.acknowledged ? o.by : undefined,
              acknowledgedAt: o.result.acknowledged ? isoHours(o.result.hoursAgo - 0.5) : undefined,
            }
          : undefined,
      });
      void oi;
    });

    c.diagnoses.forEach((d, di) => {
      diagnoses.push({
        id: `${c.mrn}-DX-${di + 1}`,
        mrn: c.mrn,
        text: d.text,
        kind: d.kind,
        recordedBy: d.by,
        recordedAt: isoHours(d.hoursAgo),
      });
    });

    c.events.forEach((e, ei) => {
      activity.push({
        id: `${c.mrn}-CL-${ci}-${ei + 1}`,
        mrn: c.mrn,
        at: isoHours(e.hoursAgo),
        actor: e.actor,
        description: e.description,
        tone: e.tone,
      });
    });
  });

  return { vitals, orders, diagnoses, activity };
}
