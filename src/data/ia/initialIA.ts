import type { IAArchitecture } from "../../types/ia";

export const initialIA: IAArchitecture = {
  nodes: [
    {
      id: "hospital-os",
      type: "system",
      label: "Hospital OS",
      description: "Integrated hospital operating system.",
    },

    {
      id: "patient-management",
      type: "module",
      label: "Patient Management",
      description:
        "Patient registration, records, search, and profile management.",
      parentId: "hospital-os",
      moduleId: "patient-management",
    },

    {
      id: "patient-registration",
      type: "workspace",
      label: "Registration",
      description:
        "Register new patients and capture required demographic information.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist"],
    },

    {
      id: "patient-search",
      type: "page",
      label: "Patient Search",
      description:
        "Search and locate existing patient records.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist", "doctor", "nurse"],
    },

    {
      id: "patient-profile",
      type: "page",
      label: "Patient Profile",
      description:
        "View and manage a patient's demographic and clinical identity.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist", "doctor", "nurse"],
    },

    {
      id: "appointments",
      type: "workspace",
      label: "Appointments",
      description:
        "Manage patient appointments, scheduling, and availability.",
      parentId: "patient-management",
      moduleId: "patient-management",
      roleIds: ["receptionist", "doctor"],
    },

    {
      id: "clinical",
      type: "module",
      label: "Clinical",
      description:
        "Clinical workflows, encounters, orders, notes, and care delivery.",
      parentId: "hospital-os",
      moduleId: "clinical",
    },

    {
      id: "diagnostics",
      type: "module",
      label: "Diagnostics",
      description:
        "Laboratory, radiology, imaging, and diagnostic workflows.",
      parentId: "hospital-os",
      moduleId: "diagnostics",
    },

    {
      id: "pharmacy",
      type: "module",
      label: "Pharmacy",
      description:
        "Medication, prescription, dispensing, and pharmacy workflows.",
      parentId: "hospital-os",
      moduleId: "pharmacy",
    },

    {
      id: "billing",
      type: "module",
      label: "Billing & Finance",
      description:
        "Billing, payments, invoices, insurance, and financial workflows.",
      parentId: "hospital-os",
      moduleId: "billing",
    },

    {
      id: "administration",
      type: "module",
      label: "Administration",
      description:
        "Hospital administration, configuration, users, and reporting.",
      parentId: "hospital-os",
      moduleId: "administration",
    },
  ],

  edges: [
    {
      id: "hospital-os-patient-management",
      source: "hospital-os",
      target: "patient-management",
      type: "contains",
    },

    {
      id: "patient-management-registration",
      source: "patient-management",
      target: "patient-registration",
      type: "contains",
    },

    {
      id: "patient-management-search",
      source: "patient-management",
      target: "patient-search",
      type: "contains",
    },

    {
      id: "patient-management-profile",
      source: "patient-management",
      target: "patient-profile",
      type: "contains",
    },

    {
      id: "patient-management-appointments",
      source: "patient-management",
      target: "appointments",
      type: "contains",
    },

    {
      id: "hospital-os-clinical",
      source: "hospital-os",
      target: "clinical",
      type: "contains",
    },

    {
      id: "hospital-os-diagnostics",
      source: "hospital-os",
      target: "diagnostics",
      type: "contains",
    },

    {
      id: "hospital-os-pharmacy",
      source: "hospital-os",
      target: "pharmacy",
      type: "contains",
    },

    {
      id: "hospital-os-billing",
      source: "hospital-os",
      target: "billing",
      type: "contains",
    },

    {
      id: "hospital-os-administration",
      source: "hospital-os",
      target: "administration",
      type: "contains",
    },
  ],
};
