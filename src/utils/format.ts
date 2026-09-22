import type { ActivityTone, PatientStatus } from "../types/patient";
import type { StatusTone } from "../design-system";

export function calculateAge(dateOfBirth: string): number {
  const dob = new Date(dateOfBirth);
  const now = new Date();
  let age = now.getFullYear() - dob.getFullYear();
  const monthDiff = now.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age;
}

export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(isoDate: string): string {
  return new Date(isoDate).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function formatRelativeDay(isoDate: string): string {
  const then = new Date(isoDate);
  const startOfThen = new Date(then.getFullYear(), then.getMonth(), then.getDate());
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const days = Math.round((startOfToday.getTime() - startOfThen.getTime()) / 86_400_000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 30) return `${days} days ago`;
  if (days < 365) return `${Math.floor(days / 30)} mo ago`;
  return `${Math.floor(days / 365)} yr ago`;
}

export function fullName(p: { firstName: string; lastName: string }): string {
  return `${p.firstName} ${p.lastName}`.trim();
}

export function initialsOf(p: { firstName: string; lastName: string }): string {
  return `${p.firstName.charAt(0)}${p.lastName.charAt(0)}`.toUpperCase();
}

export const PATIENT_STATUS_LABELS: Record<PatientStatus, string> = {
  registered: "Registered",
  outpatient: "Outpatient",
  inpatient: "Inpatient",
  emergency: "Emergency",
  discharged: "Discharged",
};

/** Status is never communicated by colour alone — badge pairs tone with a dot + label. */
export const PATIENT_STATUS_TONES: Record<PatientStatus, StatusTone> = {
  registered: "information",
  outpatient: "neutral",
  inpatient: "warning",
  emergency: "critical",
  discharged: "success",
};

export const ACTIVITY_TONE_MAP: Record<ActivityTone | "neutral", StatusTone> = {
  neutral: "neutral",
  information: "information",
  success: "success",
  warning: "warning",
  critical: "critical",
};
