export interface Module {
  id: string;
  name: string;
  description: string;
}

export const modules: Module[] = [
  {
    id: "patient-management",
    name: "Patient Management",
    description: "Patient registration, records, search, and profile management.",
  },
  {
    id: "clinical",
    name: "Clinical",
    description: "Clinical workflows, encounters, orders, notes, and care delivery.",
  },
  {
    id: "diagnostics",
    name: "Diagnostics",
    description: "Laboratory, radiology, imaging, and diagnostic workflows.",
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    description: "Medication, prescription, dispensing, and pharmacy workflows.",
  },
  {
    id: "billing",
    name: "Billing & Finance",
    description: "Billing, payments, invoices, insurance, and financial workflows.",
  },
  {
    id: "administration",
    name: "Administration",
    description: "Hospital administration, configuration, users, and operational management.",
  },
];
