import type { UserJourney } from "../../types/journey";

export const appointmentSchedulingJourney: UserJourney = {
  id: "appointment-scheduling",
  name: "Appointment Scheduling",
  description:
    "Journey for finding availability and scheduling a patient appointment.",
  roleId: "receptionist",
  steps: [
    {
      id: "appointment-start",
      type: "start",
      label: "Scheduling requested",
      description:
        "A patient requests an appointment at the hospital.",
      roleId: "receptionist",
      nextStepIds: ["appointment-search-patient"],
    },
    {
      id: "appointment-search-patient",
      type: "screen",
      label: "Search Patient",
      description:
        "Receptionist searches for the patient before scheduling.",
      screenId: "patient-search",
      moduleId: "patient-management",
      roleId: "receptionist",
      nextStepIds: ["appointment-open"],
    },
    {
      id: "appointment-open",
      type: "screen",
      label: "Open Appointments",
      description:
        "Receptionist opens the appointment scheduling workspace.",
      screenId: "appointments",
      moduleId: "patient-management",
      roleId: "receptionist",
      nextStepIds: ["appointment-check-availability"],
    },
    {
      id: "appointment-check-availability",
      type: "decision",
      label: "Availability found?",
      description:
        "Determine whether a suitable appointment slot is available.",
      moduleId: "patient-management",
      roleId: "receptionist",
      nextStepIds: [
        "appointment-select-slot",
        "appointment-no-availability",
      ],
    },
    {
      id: "appointment-select-slot",
      type: "action",
      label: "Select Appointment Slot",
      description:
        "Receptionist selects an available date and time.",
      moduleId: "patient-management",
      roleId: "receptionist",
      nextStepIds: ["appointment-confirm"],
    },
    {
      id: "appointment-confirm",
      type: "screen",
      label: "Confirm Appointment",
      description:
        "Receptionist views and confirms the appointment details.",
      screenId: "appointment-details",
      moduleId: "patient-management",
      roleId: "receptionist",
      nextStepIds: ["appointment-end"],
    },
    {
      id: "appointment-no-availability",
      type: "action",
      label: "Offer Alternative",
      description:
        "Receptionist offers another appointment date or time.",
      moduleId: "patient-management",
      roleId: "receptionist",
      nextStepIds: ["appointment-end"],
    },
    {
      id: "appointment-end",
      type: "end",
      label: "Appointment scheduled",
      description:
        "The appointment workflow is complete.",
      moduleId: "patient-management",
      roleId: "receptionist",
    },
  ],
};
