import type { QueueToken, ResourceRow } from "../design-system";

/**
 * Fictional operational demo data for the scheduling, emergency,
 * inpatient and surgical workspaces. Names and values follow the
 * Spine Design System clinical examples (Meera Nair, Devika Iyer…)
 * and the Hospital IA pack's workflow/screen registry; every figure
 * is demonstration data, not a real hospital census.
 */

export const INITIAL_SCHEDULE: ResourceRow[] = [
  {
    id: "rao-opd4",
    name: "Dr. Ananya Rao — OPD 4",
    slots: [
      { id: "r1", time: "09:00", status: "booked", label: "M. Nair" },
      { id: "r2", time: "09:15", status: "available" },
      { id: "r3", time: "09:30", status: "booked", label: "A. Menon" },
      { id: "r4", time: "09:45", status: "available" },
      { id: "r5", time: "10:00", status: "available" },
      { id: "r6", time: "10:15", status: "blocked", label: "Leave" },
      { id: "r7", time: "10:30", status: "booked", label: "F. Khan" },
      { id: "r8", time: "10:45", status: "available" },
    ],
  },
  {
    id: "rao-cardio",
    name: "Dr. Arun Rao — Cardiology OPD 2",
    slots: [
      { id: "c1", time: "09:00", status: "available" },
      { id: "c2", time: "09:20", status: "booked", label: "S. Patel" },
      { id: "c3", time: "09:40", status: "available" },
      { id: "c4", time: "10:00", status: "available" },
      { id: "c5", time: "10:20", status: "booked", label: "R. Chandran" },
      { id: "c6", time: "10:40", status: "blocked", label: "Cath lab" },
    ],
  },
  {
    id: "iqbal-opd1",
    name: "Dr. Sara Iqbal — General OPD 1",
    slots: [
      { id: "i1", time: "09:00", status: "booked", label: "D. Iyer" },
      { id: "i2", time: "09:15", status: "booked", label: "K. Shah" },
      { id: "i3", time: "09:30", status: "available" },
      { id: "i4", time: "09:45", status: "available" },
      { id: "i5", time: "10:00", status: "available" },
      { id: "i6", time: "10:15", status: "available" },
    ],
  },
];

export const INITIAL_QUEUE_TOKENS: QueueToken[] = [
  { id: "t1", token: "A-014", label: "Meera Nair", status: "called", waitTime: "0 min" },
  { id: "t2", token: "A-015", label: "Arjun Menon", status: "waiting", waitTime: "8 min" },
  { id: "t3", token: "A-016", label: "Farah Khan", status: "in-progress", waitTime: "12 min" },
  { id: "t4", token: "A-017", label: "Ravi Chandran", status: "done", waitTime: "—" },
  { id: "t5", token: "A-018", label: "Sunita Verma", status: "no-show", waitTime: "—" },
];

export interface EdPatient {
  id: string;
  name: string;
  presentation: string;
  protocol: string;
  level: 1 | 2 | 3 | 4 | 5;
  reassessInMinutes: number;
  location: string;
}

export const ED_PATIENTS: EdPatient[] = [
  {
    id: "ed1",
    name: "Aarav Mehta",
    presentation: "Cardiac arrest — ROSC achieved, post-arrest care",
    protocol: "ESI",
    level: 1,
    reassessInMinutes: -4,
    location: "Resus Bay 1",
  },
  {
    id: "ed2",
    name: "Devika Iyer",
    presentation: "Chest pain, diaphoretic · waiting 3 min",
    protocol: "ESI",
    level: 2,
    reassessInMinutes: 12,
    location: "Monitored area",
  },
  {
    id: "ed3",
    name: "Ravi Chandran",
    presentation: "Closed forearm fracture · waiting 18 min",
    protocol: "CTAS",
    level: 3,
    reassessInMinutes: -6,
    location: "Majors 3",
  },
  {
    id: "ed4",
    name: "Farah Khan",
    presentation: "Migraine with vomiting, neuro observations stable",
    protocol: "Manchester",
    level: 4,
    reassessInMinutes: 24,
    location: "Majors 5",
  },
  {
    id: "ed5",
    name: "Sunita Verma",
    presentation: "Sore throat, low-grade fever · waiting 41 min",
    protocol: "Manchester",
    level: 5,
    reassessInMinutes: 54,
    location: "Minors",
  },
];

export interface WardBed {
  id: string;
  bed: string;
  patient: string;
  consultant: string;
  state: "occupied" | "ready" | "cleaning" | "ready-for-discharge";
  fallRisk: "low" | "moderate" | "high";
}

export const WARD_BEDS: WardBed[] = [
  { id: "b1", bed: "Ward 4B · Bed 1", patient: "Meera Nair", consultant: "Dr. Ananya Rao", state: "occupied", fallRisk: "high" },
  { id: "b2", bed: "Ward 4B · Bed 2", patient: "Arjun Menon", consultant: "Dr. Arun Rao", state: "ready-for-discharge", fallRisk: "moderate" },
  { id: "b3", bed: "Ward 4B · Bed 3", patient: "Farah Khan", consultant: "Dr. Sara Iqbal", state: "occupied", fallRisk: "low" },
  { id: "b4", bed: "Ward 4B · Bed 4", patient: "—", consultant: "—", state: "cleaning", fallRisk: "low" },
  { id: "b5", bed: "Ward 4B · Bed 5", patient: "Ravi Chandran", consultant: "Dr. Arun Rao", state: "occupied", fallRisk: "moderate" },
  { id: "b6", bed: "Ward 4B · Bed 6", patient: "—", consultant: "—", state: "ready", fallRisk: "low" },
  { id: "b7", bed: "HDU · Bed 1", patient: "Kabir Shah", consultant: "Dr. Ananya Rao", state: "occupied", fallRisk: "high" },
  { id: "b8", bed: "HDU · Bed 2", patient: "Devika Iyer", consultant: "Dr. Arun Rao", state: "occupied", fallRisk: "moderate" },
];

export interface OtCase {
  id: string;
  theatre: string;
  patient: string;
  procedure: string;
  surgeon: string;
  scheduled: string;
  status: "in-progress" | "next" | "completed" | "delayed";
}

export const OT_CASES: OtCase[] = [
  { id: "ot1", theatre: "OT 1", patient: "Meera Nair", procedure: "Laparoscopic cholecystectomy", surgeon: "Dr. Vikram Sethi", scheduled: "09:00", status: "in-progress" },
  { id: "ot2", theatre: "OT 1", patient: "Arjun Menon", procedure: "Right total hip replacement", surgeon: "Dr. Vikram Sethi", scheduled: "11:30", status: "next" },
  { id: "ot3", theatre: "OT 2", patient: "Farah Khan", procedure: "Diagnostic laparoscopy", surgeon: "Dr. Leela Menon", scheduled: "08:30", status: "completed" },
  { id: "ot4", theatre: "OT 2", patient: "Kabir Shah", procedure: "Exploratory laparotomy", surgeon: "Dr. Leela Menon", scheduled: "12:15", status: "delayed" },
];
