/**
 * Role model for the Hospital OS prototype.
 *
 * Grounded in the Hospital OS research role registry (research pack,
 * `ROLE_REGISTRY.md`): roles are permission roles, not HR designations,
 * and the UI must support switching rather than one login per role.
 * The registry defines 65 roles; this prototype ships the five the
 * product phase requires and is structured so more can be added by
 * extending ROLE_DEFS only.
 */

export type RoleId =
  | "administrator"
  | "doctor"
  | "nurse"
  | "receptionist"
  | "clinical-staff"
  | "diagnostics"
  | "pharmacist"
  | "billing";

export type Permission =
  | "patients.view"
  | "patients.register"
  | "patients.editDemographics"
  | "patients.editClinical"
  | "patients.addClinicalNote"
  | "patients.archive"
  | "clinical.view"
  | "clinical.recordVitals"
  | "clinical.orderDiagnostics"
  | "clinical.prescribe"
  | "clinical.acknowledgeCritical"
  | "diagnostics.view"
  | "diagnostics.process"
  | "pharmacy.view"
  | "pharmacy.dispense"
  | "billing.view"
  | "billing.collect"
  | "billing.claims"
  | "scheduling.view"
  | "scheduling.manage"
  | "emergency.view"
  | "inpatient.view"
  | "surgical.view"
  | "system.settings";

export interface RoleDef {
  id: RoleId;
  /** Display name shown on sign-in and in the shell. */
  name: string;
  /** Registry-aligned designation used for audit/actor labels. */
  designation: string;
  description: string;
  permissions: Permission[];
}

export const ROLE_DEFS: Record<RoleId, RoleDef> = {
  administrator: {
    id: "administrator",
    name: "Administrator",
    designation: "Hospital Administrator",
    description:
      "Manages hospital operations, users, configuration, and reporting.",
    permissions: [
      "patients.view",
      "patients.register",
      "patients.editDemographics",
      "patients.archive",
      "clinical.view",
      "pharmacy.view",
      "billing.view",
      "scheduling.view",
      "emergency.view",
      "inpatient.view",
      "surgical.view",
      "system.settings",
    ],
  },
  doctor: {
    id: "doctor",
    name: "Doctor",
    designation: "Consultant / Attending Physician",
    description:
      "Handles clinical assessment, diagnosis, orders, and treatment.",
    permissions: [
      "patients.view",
      "patients.editDemographics",
      "patients.editClinical",
      "patients.addClinicalNote",
      "clinical.view",
      "clinical.recordVitals",
      "clinical.orderDiagnostics",
      "clinical.prescribe",
      "clinical.acknowledgeCritical",
      "scheduling.view",
      "emergency.view",
      "inpatient.view",
      "surgical.view",
    ],
  },
  nurse: {
    id: "nurse",
    name: "Nurse",
    designation: "Staff Nurse",
    description:
      "Handles nursing workflows, observations, medication, and care.",
    permissions: [
      "patients.view",
      "patients.editClinical",
      "patients.addClinicalNote",
      "clinical.view",
      "clinical.recordVitals",
      "clinical.acknowledgeCritical",
      "scheduling.view",
      "emergency.view",
      "inpatient.view",
      "surgical.view",
    ],
  },
  receptionist: {
    id: "receptionist",
    name: "Receptionist",
    designation: "Front Office Receptionist",
    description:
      "Handles registration, appointments, and front-desk workflows.",
    permissions: [
      "patients.view",
      "patients.register",
      "patients.editDemographics",
      "scheduling.view",
      "scheduling.manage",
    ],
  },
  "clinical-staff": {
    id: "clinical-staff",
    name: "Other Clinical Staff",
    designation: "Allied Health / Clinical Support",
    description:
      "Clinical support roles with read access to patient records.",
    permissions: [
      "patients.view",
      "clinical.view",
      "scheduling.view",
      "emergency.view",
      "inpatient.view",
      "surgical.view",
    ],
  },
  diagnostics: {
    id: "diagnostics",
    name: "Diagnostics Staff",
    designation: "Laboratory / Imaging Technologist",
    description:
      "Processes diagnostic orders: accepts, tracks and verifies lab and imaging results.",
    permissions: [
      "patients.view",
      "clinical.view",
      "diagnostics.view",
      "diagnostics.process",
    ],
  },
  pharmacist: {
    id: "pharmacist",
    name: "Pharmacist",
    designation: "Dispensing Pharmacist",
    description:
      "Verifies prescriptions, checks allergy and interaction context, and dispenses medication.",
    permissions: [
      "patients.view",
      "clinical.view",
      "pharmacy.view",
      "pharmacy.dispense",
    ],
  },
  billing: {
    id: "billing",
    name: "Billing Staff",
    designation: "Billing Executive / Cashier",
    description:
      "Handles billing, payments, invoices, insurance claims, and collections.",
    permissions: [
      "patients.view",
      "billing.view",
      "billing.collect",
      "billing.claims",
    ],
  },
};

export const LOGIN_ROLE_ORDER: RoleId[] = [
  "receptionist",
  "doctor",
  "nurse",
  "diagnostics",
  "pharmacist",
  "billing",
  "administrator",
  "clinical-staff",
];

export function hasPermission(role: RoleId, permission: Permission): boolean {
  return ROLE_DEFS[role].permissions.includes(permission);
}

/** Display labels for the RBAC matrix in the administration module. */
export const PERMISSION_LABELS: Record<Permission, string> = {
  "patients.view": "View patients",
  "patients.register": "Register patients",
  "patients.editDemographics": "Edit demographics",
  "patients.editClinical": "Edit medical information",
    "patients.addClinicalNote": "Add clinical notes",
    "patients.archive": "Archive / restore records",
  "clinical.view": "View clinical records",
  "clinical.recordVitals": "Record vitals",
  "clinical.orderDiagnostics": "Order diagnostics & document",
  "clinical.prescribe": "Prescribe medication",
  "clinical.acknowledgeCritical": "Acknowledge critical results",
  "diagnostics.view": "View diagnostics queue",
  "diagnostics.process": "Process orders & verify results",
  "pharmacy.view": "View pharmacy queue",
  "pharmacy.dispense": "Dispense prescriptions",
  "billing.view": "View billing & invoices",
  "billing.collect": "Collect payments",
  "billing.claims": "Manage insurance claims",
  "scheduling.view": "View appointment book & queues",
  "scheduling.manage": "Book / reschedule appointments",
  "emergency.view": "View emergency department",
  "inpatient.view": "View inpatient wards",
  "surgical.view": "View surgical & critical care",
  "system.settings": "System administration",
};

export const ALL_PERMISSIONS = Object.keys(PERMISSION_LABELS) as Permission[];
