export interface ValidationErrors {
  [field: string]: string | undefined;
}

const PHONE_RE = /^[+\d][\d\s-]{6,17}$/;

export function required(value: string, label: string): string | undefined {
  return value.trim().length === 0 ? `${label} is required.` : undefined;
}

export function validPhone(value: string): string | undefined {
  if (!value.trim()) return "Phone number is required.";
  if (!PHONE_RE.test(value.trim())) {
    return "Enter a valid phone number, e.g. +91 98200 41123.";
  }
  return undefined;
}

export function validEmail(value: string): string | undefined {
  const v = value.trim();
  if (!v) return undefined; // optional field
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email address.";
  return undefined;
}

export function validDate(value: string, label: string): string | undefined {
  if (!value) return `${label} is required.`;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return `Enter a valid ${label.toLowerCase()}.`;
  if (d > new Date()) return `${label} cannot be in the future.`;
  return undefined;
}

export function validPostalCode(value: string): string | undefined {
  if (!value.trim()) return undefined; // optional
  if (!/^\d{4,10}$/.test(value.replace(/\s/g, ""))) {
    return "Enter a valid postal code.";
  }
  return undefined;
}
