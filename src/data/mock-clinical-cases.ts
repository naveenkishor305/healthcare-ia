import type { ClinicalCase } from "./mock-clinical";

/*
  Clinical case definitions for the seeded patients. Deliberately includes:
  - one unacknowledged CRITICAL result (Rohan Sharma, troponin)
  - abnormal-but-verified results with full authorship
  - in-progress and placed orders
  - prescriptions live on the patient record (medications), not here.
*/

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    // Rohan Sharma - ER, suspected STEMI
    mrn: "HOS-2026-1041",
    vitals: [
      { hoursAgo: 1, by: "Nurse Sunita", sys: 148, dia: 92, hr: 104, temp: 36.8, rr: 22, spo2: 95, pain: 7 },
      { hoursAgo: 3, by: "Nurse Sunita", sys: 152, dia: 95, hr: 110, temp: 36.7, rr: 24, spo2: 93, pain: 8 },
    ],
    orders: [
      {
        id: "ORD-3001", catalogId: "troponin", name: "Troponin I", type: "lab",
        priority: "stat", status: "completed", by: "Dr. Arjun Kapoor", hoursAgo: 3,
        note: "Rule out acute coronary syndrome.",
        result: {
          summary: "Troponin I 4.2 ng/mL (ref < 0.04) - markedly elevated",
          flag: "critical", hoursAgo: 2, verifiedBy: "Dr. K. Desai, Pathology",
          // deliberately NOT acknowledged: appears in the critical queue
        },
      },
      {
        id: "ORD-3002", catalogId: "ecg", name: "Electrocardiogram (ECG)", type: "imaging",
        priority: "stat", status: "completed", by: "Dr. Arjun Kapoor", hoursAgo: 3,
        result: {
          summary: "ST elevation V1-V4 with reciprocal inferior depression",
          flag: "abnormal", hoursAgo: 2.5, verifiedBy: "Dr. Arjun Kapoor", acknowledged: true,
        },
      },
      {
        id: "ORD-3003", catalogId: "cbc", name: "Complete blood count", type: "lab",
        priority: "urgent", status: "in-progress", by: "Dr. Arjun Kapoor", hoursAgo: 1,
      },
    ],
    diagnoses: [
      { text: "Acute coronary syndrome (suspected STEMI)", kind: "primary", by: "Dr. Arjun Kapoor", hoursAgo: 2.5 },
    ],
    events: [
      { hoursAgo: 2, actor: "Pathology", description: "Critical result verified: Troponin I markedly elevated. Acknowledgment pending.", tone: "critical" },
      { hoursAgo: 3, actor: "Dr. Arjun Kapoor", description: "STAT ECG and troponin ordered.", tone: "information" },
    ],
  },
  {
    // Priya Venkatesh - IPD, active labour
    mrn: "HOS-2026-1048",
    vitals: [
      { hoursAgo: 0.5, by: "Nurse Kavita", sys: 118, dia: 74, hr: 88, temp: 37.0, rr: 20, spo2: 99, pain: 6 },
      { hoursAgo: 4, by: "Nurse Kavita", sys: 112, dia: 70, hr: 84, temp: 36.9, rr: 18, spo2: 99, pain: 5 },
    ],
    orders: [
      {
        id: "ORD-3004", catalogId: "cbc", name: "Complete blood count", type: "lab",
        priority: "routine", status: "completed", by: "Dr. Meera Nair", hoursAgo: 20,
        result: {
          summary: "Hb 11.2 g/dL; WBC 12.8 (raised, expected in labour)",
          flag: "abnormal", hoursAgo: 16, verifiedBy: "Dr. K. Desai, Pathology", acknowledged: true,
        },
      },
    ],
    diagnoses: [
      { text: "Term pregnancy, active first stage of labour (G1P0)", kind: "primary", by: "Dr. Meera Nair", hoursAgo: 16 },
    ],
    events: [
      { hoursAgo: 4, actor: "Nurse Kavita", description: "Vitals recorded; CTG reassuring.", tone: "information" },
    ],
  },
  {
    // Arjun Malhotra - IPD, post-angioplasty
    mrn: "HOS-2026-1055",
    vitals: [
      { hoursAgo: 2, by: "Nurse Ramesh", sys: 126, dia: 78, hr: 72, temp: 36.6, rr: 16, spo2: 98, pain: 2 },
    ],
    orders: [
      {
        id: "ORD-3005", catalogId: "troponin", name: "Troponin I", type: "lab",
        priority: "urgent", status: "completed", by: "Dr. Vikram Mehta", hoursAgo: 10,
        note: "Post-PCI trend.",
        result: {
          summary: "Troponin I 0.9 ng/mL - trending down from 2.1",
          flag: "abnormal", hoursAgo: 8, verifiedBy: "Dr. K. Desai, Pathology", acknowledged: true,
        },
      },
    ],
    diagnoses: [
      { text: "Coronary artery disease, post-angioplasty (DES to LAD)", kind: "primary", by: "Dr. Vikram Mehta", hoursAgo: 8 },
      { text: "Type 2 diabetes mellitus", kind: "secondary", by: "Dr. Vikram Mehta", hoursAgo: 8 },
    ],
    events: [],
  },
  {
    // Fatima Sheikh - IPD, pneumonia
    mrn: "HOS-2026-1062",
    vitals: [
      { hoursAgo: 3, by: "Nurse Ayesha", sys: 132, dia: 84, hr: 96, temp: 38.4, rr: 24, spo2: 93, pain: 3 },
      { hoursAgo: 12, by: "Nurse Ayesha", sys: 128, dia: 80, hr: 92, temp: 38.9, rr: 26, spo2: 91, pain: 4 },
    ],
    orders: [
      {
        id: "ORD-3006", catalogId: "cxr", name: "Chest X-ray", type: "imaging",
        priority: "urgent", status: "completed", by: "Dr. Ananya Rao", hoursAgo: 30,
        result: {
          summary: "Right lower lobe consolidation, small pleural effusion",
          flag: "abnormal", hoursAgo: 28, verifiedBy: "Dr. S. Pai, Radiology", acknowledged: true,
        },
      },
      {
        id: "ORD-3007", catalogId: "bmp", name: "Basic metabolic panel", type: "lab",
        priority: "routine", status: "placed", by: "Dr. Ananya Rao", hoursAgo: 2,
      },
    ],
    diagnoses: [
      { text: "Community-acquired pneumonia, right lower lobe", kind: "primary", by: "Dr. Ananya Rao", hoursAgo: 28 },
      { text: "Hypertension", kind: "secondary", by: "Dr. Ananya Rao", hoursAgo: 28 },
    ],
    events: [],
  },
  {
    // Tanmay Joshi - IPD, post knee replacement
    mrn: "HOS-2026-1125",
    vitals: [
      { hoursAgo: 5, by: "Nurse George", sys: 124, dia: 76, hr: 78, temp: 37.1, rr: 16, spo2: 97, pain: 4 },
    ],
    orders: [
      {
        id: "ORD-3008", catalogId: "cbc", name: "Complete blood count", type: "lab",
        priority: "routine", status: "completed", by: "Dr. Sarah D'Souza", hoursAgo: 24,
        result: {
          summary: "Hb 10.8 g/dL; WBC 9.1 - within post-op expectations",
          flag: "normal", hoursAgo: 22, verifiedBy: "Dr. K. Desai, Pathology", acknowledged: true,
        },
      },
    ],
    diagnoses: [
      { text: "Post-operative status, total knee replacement (day 3)", kind: "primary", by: "Dr. Sarah D'Souza", hoursAgo: 22 },
    ],
    events: [],
  },
  {
    // Devendra Patil - OPD follow-up, uncontrolled diabetes
    mrn: "HOS-2026-1083",
    vitals: [
      { hoursAgo: 6, by: "Nurse Sunita", sys: 138, dia: 86, hr: 80, temp: 36.9, rr: 16, spo2: 98 },
    ],
    orders: [
      {
        id: "ORD-3009", catalogId: "hba1c", name: "HbA1c", type: "lab",
        priority: "routine", status: "accepted", by: "Dr. Ananya Rao", hoursAgo: 6,
        note: "Quarterly glycaemic control review.",
      },
    ],
    diagnoses: [
      { text: "Type 2 diabetes mellitus - suboptimal control", kind: "primary", by: "Dr. Ananya Rao", hoursAgo: 6 },
    ],
    events: [],
  },
  {
    // Gauri Deshpande - OPD cardiology review
    mrn: "HOS-2026-1104",
    vitals: [
      { hoursAgo: 20, by: "Nurse Kavita", sys: 142, dia: 88, hr: 92, temp: 36.8, rr: 16, spo2: 97 },
    ],
    orders: [
      {
        id: "ORD-3010", catalogId: "bmp", name: "Basic metabolic panel", type: "lab",
        priority: "routine", status: "completed", by: "Dr. Vikram Mehta", hoursAgo: 26,
        result: {
          summary: "Creatinine 1.4 mg/dL (ref 0.6-1.1); K+ 5.6 mmol/L (ref 3.5-5.1)",
          flag: "critical", hoursAgo: 24, verifiedBy: "Dr. K. Desai, Pathology",
          // unacknowledged: second item in the critical queue
        },
      },
    ],
    diagnoses: [
      { text: "Atrial fibrillation", kind: "primary", by: "Dr. Vikram Mehta", hoursAgo: 24 },
    ],
    events: [
      { hoursAgo: 24, actor: "Pathology", description: "Critical result verified: K+ 5.6 mmol/L. Acknowledgment pending.", tone: "critical" },
    ],
  },
  {
    // Sana Qureshi - OPD, wrist injury
    mrn: "HOS-2026-1090",
    vitals: [
      { hoursAgo: 30, by: "Nurse Ramesh", sys: 118, dia: 76, hr: 76, temp: 36.7, rr: 14, spo2: 99, pain: 5 },
    ],
    orders: [
      {
        id: "ORD-3011", catalogId: "cxr", name: "Chest X-ray", type: "imaging",
        priority: "routine", status: "cancelled", by: "Dr. Sarah D'Souza", hoursAgo: 30,
        note: "Ordered in error - wrist X-ray intended.",
      },
    ],
    diagnoses: [],
    events: [],
  },
];
