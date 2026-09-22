/* eslint-disable react-refresh/only-export-components -- context + hook live together by design */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { buildSeedPatients } from "../data/mock-patients";
import type { Patient, PatientDraft } from "../types/patient";

interface PatientsContextValue {
  patients: Patient[];
  /** True during the simulated initial load of the record store. */
  loading: boolean;
  getPatient: (mrn: string) => Patient | undefined;
  registerPatient: (draft: PatientDraft) => Patient;
  updateDemographics: (
    mrn: string,
    patch: Partial<Pick<Patient, "phone" | "email" | "address" | "emergencyContact">>,
    actor: string,
  ) => void;
  updateClinical: (
    mrn: string,
    patch: Partial<Pick<Patient, "bloodGroup" | "conditions">>,
    actor: string,
  ) => void;
  addClinicalNote: (mrn: string, text: string, authorName: string, authorRole: string) => void;
  addMedication: (
    mrn: string,
    med: { name: string; dose: string; route: string; frequency: string; prescriberId: string; allergyAlert?: boolean },
    actor: string,
  ) => void;
  setMedicationStatus: (mrn: string, medicationId: string, status: "active" | "stopped" | "completed", actor: string) => void;
  dispenseMedication: (mrn: string, medicationId: string, actor: string) => void;
  setArchived: (mrn: string, archived: boolean, actor: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = "hospital-os.patients.v2";

function loadPatients(): Patient[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Patient[];
  } catch {
    // Fall through to seed data.
  }
  return buildSeedPatients();
}

function persistPatients(patients: Patient[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
  } catch {
    // Storage may be unavailable; state remains in memory.
  }
}

let idCounter = 0;
function nextId(prefix: string) {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

const PatientsContext = createContext<PatientsContextValue | null>(null);

export function PatientsProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPatients(loadPatients());
      setLoading(false);
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) persistPatients(patients);
  }, [patients, loading]);

  const getPatient = useCallback(
    (mrn: string) => patients.find((p) => p.mrn === mrn),
    [patients],
  );

  const registerPatient = useCallback(
    (draft: PatientDraft): Patient => {
      const now = new Date().toISOString();
      let maxSeq = 2000;
      for (const p of patients) {
        const seq = Number.parseInt(p.mrn.split("-")[2] ?? "0", 10);
        if (Number.isFinite(seq) && seq > maxSeq) maxSeq = seq;
      }
      const mrn = `HOS-2026-${String(maxSeq + 7).padStart(4, "0")}`;

      const patient: Patient = {
        mrn,
        firstName: draft.firstName.trim(),
        lastName: draft.lastName.trim(),
        dateOfBirth: draft.dateOfBirth,
        gender: draft.gender as Patient["gender"],
        bloodGroup: draft.bloodGroup as Patient["bloodGroup"],
        phone: draft.phone,
        email: draft.email,
        address: {
          line1: draft.addressLine1,
          city: draft.city,
          state: draft.state,
          postalCode: draft.postalCode,
        },
        emergencyContact: {
          name: draft.emergencyContactName,
          relationship: draft.emergencyContactRelationship,
          phone: draft.emergencyContactPhone,
        },
        nationalId: draft.nationalId,
        occupation: draft.occupation,
        maritalStatus: draft.maritalStatus,
        status: "registered",
        assignedDoctorId: "",
        registeredAt: now,
        lastVisitAt: now,
        conditions: [],
        allergies: [],
        medications: [],
        visits: [],
        notes: [],
        activity: [
          {
            id: nextId(`${mrn}-AC`),
            at: now,
            actor: "Front Office Receptionist",
            description: "Patient registered at front desk. Record created.",
            tone: "success",
          },
        ],
      };

      setPatients((prev) => [patient, ...prev]);
      return patient;
    },
    [patients],
  );

  const mutate = useCallback(
    (mrn: string, updater: (p: Patient) => Patient) => {
      setPatients((prev) =>
        prev.map((p) => (p.mrn === mrn ? updater(p) : p)),
      );
    },
    [],
  );

  const updateDemographics = useCallback<PatientsContextValue["updateDemographics"]>(
    (mrn, patch, actor) => {
      mutate(mrn, (p) => ({
        ...p,
        ...patch,
        activity: [
          {
            id: nextId(`${mrn}-AC`),
            at: new Date().toISOString(),
            actor,
            description: "Demographics and contact details updated.",
            tone: "information",
          },
          ...p.activity,
        ],
      }));
    },
    [mutate],
  );

  const updateClinical = useCallback<PatientsContextValue["updateClinical"]>(
    (mrn, patch, actor) => {
      mutate(mrn, (p) => ({
        ...p,
        ...patch,
        activity: [
          {
            id: nextId(`${mrn}-AC`),
            at: new Date().toISOString(),
            actor,
            description: "Medical information updated.",
            tone: "information",
          },
          ...p.activity,
        ],
      }));
    },
    [mutate],
  );

  const addClinicalNote = useCallback<PatientsContextValue["addClinicalNote"]>(
    (mrn, text, authorName, authorRole) => {
      mutate(mrn, (p) => ({
        ...p,
        notes: [
          {
            id: nextId(`${mrn}-NT`),
            authorName,
            authorRole,
            createdAt: new Date().toISOString(),
            text: text.trim(),
          },
          ...p.notes,
        ],
        activity: [
          {
            id: nextId(`${mrn}-AC`),
            at: new Date().toISOString(),
            actor: authorName,
            description: "Clinical note added to the record.",
            tone: "information",
          },
          ...p.activity,
        ],
      }));
    },
    [mutate],
  );

  const addMedication = useCallback<PatientsContextValue["addMedication"]>(
    (mrn, med, actor) => {
      const now = new Date().toISOString();
      mutate(mrn, (p) => ({
        ...p,
        medications: [
          {
            id: nextId(`${mrn}-RX`),
            name: med.name.trim(),
            dose: med.dose.trim(),
            route: med.route,
            frequency: med.frequency.trim(),
            startDate: now.slice(0, 10),
            prescriberId: med.prescriberId,
            status: "active",
            allergyAlert: med.allergyAlert || undefined,
          },
          ...p.medications,
        ],
        activity: [
          {
            id: nextId(`${mrn}-AC`),
            at: now,
            actor,
            description: `Prescription started: ${med.name.trim()} ${med.dose.trim()} (${med.route}).${med.allergyAlert ? " Allergy alert overridden by prescriber." : ""}`,
            tone: med.allergyAlert ? "warning" : "information",
          },
          ...p.activity,
        ],
      }));
    },
    [mutate],
  );

  const setMedicationStatus = useCallback<PatientsContextValue["setMedicationStatus"]>(
    (mrn, medicationId, status, actor) => {
      mutate(mrn, (p) => {
        const med = p.medications.find((m) => m.id === medicationId);
        return {
          ...p,
          medications: p.medications.map((m) =>
            m.id === medicationId ? { ...m, status } : m,
          ),
          activity: [
            {
              id: nextId(`${mrn}-AC`),
              at: new Date().toISOString(),
              actor,
              description: `Prescription ${med?.name ?? ""} marked ${status}.`,
              tone: status === "stopped" ? "warning" : "information",
            },
            ...p.activity,
          ],
        };
      });
    },
    [mutate],
  );

  const dispenseMedication = useCallback<PatientsContextValue["dispenseMedication"]>(
    (mrn, medicationId, actor) => {
      mutate(mrn, (p) => {
        const med = p.medications.find((m) => m.id === medicationId);
        return {
          ...p,
          medications: p.medications.map((m) =>
            m.id === medicationId
              ? { ...m, dispensedBy: actor, dispensedAt: new Date().toISOString() }
              : m,
          ),
          activity: [
            {
              id: nextId(`${mrn}-AC`),
              at: new Date().toISOString(),
              actor,
              description: `Prescription dispensed: ${med?.name ?? "medication"} ${med?.dose ?? ""} (${med?.route ?? ""}).${med?.allergyAlert ? " Allergy override reviewed by pharmacist." : ""}`,
              tone: "success",
            },
            ...p.activity,
          ],
        };
      });
    },
    [mutate],
  );

  const setArchived = useCallback<PatientsContextValue["setArchived"]>(
    (mrn, archived, actor) => {
      mutate(mrn, (p) => ({
        ...p,
        archived: archived || undefined,
        activity: [
          {
            id: nextId(`${mrn}-AC`),
            at: new Date().toISOString(),
            actor,
            description: archived
              ? "Record archived and hidden from default views (master patient index hygiene)."
              : "Record restored to active views.",
            tone: archived ? "warning" : "success",
          },
          ...p.activity,
        ],
      }));
    },
    [mutate],
  );

  const resetDemoData = useCallback(() => {
    const seed = buildSeedPatients();
    setPatients(seed);
    persistPatients(seed);
  }, []);

  const value = useMemo<PatientsContextValue>(
    () => ({
      patients,
      loading,
      getPatient,
      registerPatient,
      updateDemographics,
      updateClinical,
      addClinicalNote,
      addMedication,
      setMedicationStatus,
      dispenseMedication,
      setArchived,
      resetDemoData,
    }),
    [
      patients,
      loading,
      getPatient,
      registerPatient,
      updateDemographics,
      updateClinical,
      addClinicalNote,
      addMedication,
      setMedicationStatus,
      dispenseMedication,
      setArchived,
      resetDemoData,
    ],
  );

  return <PatientsContext.Provider value={value}>{children}</PatientsContext.Provider>;
}

export function usePatients(): PatientsContextValue {
  const ctx = useContext(PatientsContext);
  if (!ctx) throw new Error("usePatients must be used within PatientsProvider");
  return ctx;
}
