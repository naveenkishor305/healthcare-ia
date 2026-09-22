import type { UserJourney } from "../../types/journey";

export const outpatientConsultationJourney: UserJourney = {
  id: "outpatient-consultation",
  name: "Outpatient Consultation",
  description:
    "Journey for a clinician to review a patient, conduct an outpatient consultation, and document the encounter.",
  roleId: "doctor",
  steps: [
    {
      id: "consultation-start",
      type: "start",
      label: "Patient arrives for consultation",
      description:
        "The patient arrives for their scheduled outpatient consultation.",
      roleId: "doctor",
      nextStepIds: ["consultation-search-patient"],
    },
    {
      id: "consultation-search-patient",
      type: "screen",
      label: "Search Patient",
      description:
        "Doctor searches for the patient's existing record.",
      screenId: "patient-search",
      moduleId: "patient-management",
      roleId: "doctor",
      nextStepIds: ["consultation-open-profile"],
    },
    {
      id: "consultation-open-profile",
      type: "screen",
      label: "Open Patient Profile",
      description:
        "Doctor opens the patient's profile to review their information.",
      screenId: "patient-profile",
      moduleId: "patient-management",
      roleId: "doctor",
      nextStepIds: ["consultation-review"],
    },
    {
      id: "consultation-review",
      type: "screen",
      label: "Review Patient History",
      description:
        "Doctor reviews the patient's clinical history and previous encounters.",
      screenId: "clinical-notes",
      moduleId: "clinical",
      roleId: "doctor",
      nextStepIds: ["consultation-assessment"],
    },
    {
      id: "consultation-assessment",
      type: "screen",
      label: "Conduct Assessment",
      description:
        "Doctor documents the consultation and conducts clinical assessment.",
      screenId: "encounter",
      moduleId: "clinical",
      roleId: "doctor",
      nextStepIds: ["consultation-decision"],
    },
    {
      id: "consultation-decision",
      type: "decision",
      label: "Further investigation required?",
      description:
        "Determine whether diagnostic investigation or additional clinical action is required.",
      moduleId: "clinical",
      roleId: "doctor",
      nextStepIds: [
        "consultation-order-investigation",
        "consultation-treatment",
      ],
    },
    {
      id: "consultation-order-investigation",
      type: "screen",
      label: "Order Investigation",
      description:
        "Doctor orders an appropriate diagnostic investigation.",
      screenId: "diagnostic-orders",
      moduleId: "diagnostics",
      roleId: "doctor",
      nextStepIds: ["consultation-treatment"],
    },
    {
      id: "consultation-treatment",
      type: "screen",
      label: "Plan Treatment",
      description:
        "Doctor creates orders for the appropriate treatment.",
      screenId: "orders",
      moduleId: "clinical",
      roleId: "doctor",
      nextStepIds: ["consultation-document"],
    },
    {
      id: "consultation-document",
      type: "action",
      label: "Complete Encounter Documentation",
      description:
        "Doctor finalizes the encounter and clinical documentation.",
      moduleId: "clinical",
      roleId: "doctor",
      nextStepIds: ["consultation-end"],
    },
    {
      id: "consultation-end",
      type: "end",
      label: "Consultation complete",
      description:
        "The outpatient consultation and initial clinical documentation are complete.",
      moduleId: "clinical",
      roleId: "doctor",
    },
  ],
};
