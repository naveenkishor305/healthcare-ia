export interface Role {
  id: string;
  name: string;
  description: string;
}

export const roles: Role[] = [
  {
    id: "receptionist",
    name: "Receptionist",
    description: "Handles registration, appointments, and front-desk workflows.",
  },
  {
    id: "doctor",
    name: "Doctor",
    description: "Handles clinical assessment, diagnosis, orders, and treatment.",
  },
  {
    id: "nurse",
    name: "Nurse",
    description: "Handles nursing workflows, observations, medication, and care.",
  },
  {
    id: "billing",
    name: "Billing Staff",
    description: "Handles billing, payments, invoices, and financial workflows.",
  },
  {
    id: "administrator",
    name: "Administrator",
    description: "Manages hospital operations, users, configuration, and reporting.",
  },
  {
    id: "patient",
    name: "Patient",
    description: "Interacts with patient-facing services and healthcare workflows.",
  },
];
