export type Gender = "male" | "female" | "other";

export type BloodGroup =
  | "A+"
  | "A-"
  | "B+"
  | "B-"
  | "AB+"
  | "AB-"
  | "O+"
  | "O-";

/**
 * Patient status reflects the active encounter state in the hospital.
 * Aligned with the Hospital OS research: OPD / IPD / ER encounter types
 * plus registration and discharge lifecycle states.
 */
export type PatientStatus =
  | "registered"
  | "outpatient"
  | "inpatient"
  | "emergency"
  | "discharged";

export interface Address {
  line1: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface Allergy {
  id: string;
  substance: string;
  severity: "mild" | "moderate" | "severe";
  reaction: string;
}

export interface Medication {
  id: string;
  name: string;
  dose: string;
  route: string;
  frequency: string;
  startDate: string;
  prescriberId: string;
  status: "active" | "completed" | "stopped";
  /** Set when the prescriber overrode a recorded allergy. */
  allergyAlert?: boolean;
  /** Dispensing record (pharmacy module). */
  dispensedBy?: string;
  dispensedAt?: string;
}

export type VisitType = "opd" | "ipd" | "er";

export type VisitStatus = "scheduled" | "in-progress" | "completed" | "cancelled";

export interface Visit {
  id: string;
  date: string; // ISO date-time
  type: VisitType;
  department: string;
  doctorId: string;
  reason: string;
  status: VisitStatus;
}

export interface ClinicalNote {
  id: string;
  authorName: string;
  authorRole: string;
  createdAt: string; // ISO date-time
  text: string;
}

export type ActivityTone = "neutral" | "information" | "success" | "warning" | "critical";

export interface ActivityEntry {
  id: string;
  at: string; // ISO date-time
  actor: string;
  description: string;
  tone?: ActivityTone;
}

export interface Patient {
  mrn: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string; // ISO date
  gender: Gender;
  bloodGroup: BloodGroup;
  phone: string;
  email: string;
  address: Address;
  emergencyContact: EmergencyContact;
  nationalId: string;
  occupation: string;
  maritalStatus: "single" | "married" | "other";
  status: PatientStatus;
  /** Archived records are hidden from default views but never deleted (MPI hygiene). */
  archived?: boolean;
  assignedDoctorId: string;
  registeredAt: string; // ISO date-time
  lastVisitAt: string; // ISO date-time
  conditions: string[];
  allergies: Allergy[];
  medications: Medication[];
  visits: Visit[];
  notes: ClinicalNote[];
  activity: ActivityEntry[];
}

/** Draft shape accepted by patient registration (before MRN assignment). */
export interface PatientDraft {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender | "";
  bloodGroup: BloodGroup | "";
  phone: string;
  email: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
  emergencyContactName: string;
  emergencyContactRelationship: string;
  emergencyContactPhone: string;
  nationalId: string;
  occupation: string;
  maritalStatus: Patient["maritalStatus"];
}
