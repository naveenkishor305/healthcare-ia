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
import { assembleClinicalSeed } from "../data/mock-clinical";
import { CLINICAL_CASES } from "../data/mock-clinical-cases";
import type {
  ClinicalActivity,
  Diagnosis,
  DiagnosticOrder,
  OrderResult,
  VitalsReading,
} from "../types/clinical";

interface ClinicalState {
  vitals: VitalsReading[];
  orders: DiagnosticOrder[];
  diagnoses: Diagnosis[];
  activity: ClinicalActivity[];
}

export interface NewVitalsInput {
  systolic: number;
  diastolic: number;
  heartRate: number;
  temperatureC: number;
  respiratoryRate: number;
  spo2: number;
  painScore: number;
}

export interface NewOrderInput {
  catalogId: string;
  name: string;
  type: "lab" | "imaging";
  priority: "routine" | "urgent" | "stat";
  clinicalNote?: string;
}

export interface NewResultInput {
  summary: string;
  flag: OrderResult["flag"];
}

export interface NewDiagnosisInput {
  text: string;
  kind: "primary" | "secondary";
}

interface ClinicalContextValue extends ClinicalState {
  loading: boolean;
  vitalsFor: (mrn: string) => VitalsReading[];
  ordersFor: (mrn: string) => DiagnosticOrder[];
  diagnosesFor: (mrn: string) => Diagnosis[];
  activityFor: (mrn: string) => ClinicalActivity[];
  recordVitals: (mrn: string, input: NewVitalsInput, actor: string) => void;
  placeOrder: (mrn: string, input: NewOrderInput, actor: string) => void;
  cancelOrder: (orderId: string, actor: string) => void;
  acceptOrder: (orderId: string, actor: string) => void;
  startProcessing: (orderId: string, actor: string) => void;
  recordResult: (orderId: string, input: NewResultInput, verifier: string) => void;
  acknowledgeResult: (orderId: string, actor: string) => void;
  addDiagnosis: (mrn: string, input: NewDiagnosisInput, actor: string) => void;
  resetClinicalDemoData: () => void;
}

const STORAGE_KEY = "hospital-os.clinical.v1";

function buildSeed(): ClinicalState {
  return assembleClinicalSeed(CLINICAL_CASES);
}

function loadState(): ClinicalState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as ClinicalState;
  } catch {
    // fall through to seed
  }
  return buildSeed();
}

function persistState(state: ClinicalState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // in-memory only
  }
}

let seq = 0;
function nextId(prefix: string) {
  seq += 1;
  return `${prefix}-${Date.now().toString(36)}-${seq}`;
}

const ClinicalContext = createContext<ClinicalContextValue | null>(null);

export function ClinicalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ClinicalState>({ vitals: [], orders: [], diagnoses: [], activity: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setState(loadState());
      setLoading(false);
    }, 400);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!loading) persistState(state);
  }, [state, loading]);

  const pushActivity = useCallback(
    (mrn: string, actor: string, description: string, tone?: ClinicalActivity["tone"]) => {
      setState((prev) => ({
        ...prev,
        activity: [
          { id: nextId(`${mrn}-CL`), mrn, at: new Date().toISOString(), actor, description, tone },
          ...prev.activity,
        ],
      }));
    },
    [],
  );

  const vitalsFor = useCallback(
    (mrn: string) => state.vitals.filter((v) => v.mrn === mrn),
    [state.vitals],
  );
  const ordersFor = useCallback(
    (mrn: string) => state.orders.filter((o) => o.mrn === mrn),
    [state.orders],
  );
  const diagnosesFor = useCallback(
    (mrn: string) => state.diagnoses.filter((d) => d.mrn === mrn),
    [state.diagnoses],
  );
  const activityFor = useCallback(
    (mrn: string) => state.activity.filter((a) => a.mrn === mrn),
    [state.activity],
  );

  const recordVitals = useCallback<ClinicalContextValue["recordVitals"]>(
    (mrn, input, actor) => {
      setState((prev) => ({
        ...prev,
        vitals: [
          {
            id: nextId(`${mrn}-VT`),
            mrn,
            recordedAt: new Date().toISOString(),
            recordedBy: actor,
            ...input,
          },
          ...prev.vitals,
        ],
      }));
      pushActivity(mrn, actor, "Vital signs recorded.", "information");
    },
    [pushActivity],
  );

  const placeOrder = useCallback<ClinicalContextValue["placeOrder"]>(
    (mrn, input, actor) => {
      const order: DiagnosticOrder = {
        id: nextId("ORD"),
        mrn,
        catalogId: input.catalogId,
        name: input.name,
        type: input.type,
        priority: input.priority,
        status: "placed",
        orderedBy: actor,
        orderedAt: new Date().toISOString(),
        clinicalNote: input.clinicalNote,
      };
      setState((prev) => ({ ...prev, orders: [order, ...prev.orders] }));
      pushActivity(
        mrn,
        actor,
        `${input.priority.toUpperCase()} order placed: ${input.name}.`,
        "information",
      );
    },
    [pushActivity],
  );

  const cancelOrder = useCallback<ClinicalContextValue["cancelOrder"]>(
    (orderId, actor) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId && o.status !== "completed" ? { ...o, status: "cancelled" } : o,
        ),
      }));
      const order = state.orders.find((o) => o.id === orderId);
      if (order) pushActivity(order.mrn, actor, `Order cancelled: ${order.name}.`, "warning");
    },
    [state.orders, pushActivity],
  );

  const acceptOrder = useCallback<ClinicalContextValue["acceptOrder"]>(
    (orderId, actor) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId && o.status === "placed" ? { ...o, status: "accepted" } : o,
        ),
      }));
      const order = state.orders.find((o) => o.id === orderId);
      if (order) {
        pushActivity(
          order.mrn,
          actor,
          `Order accepted by diagnostics: ${order.name}.`,
          "information",
        );
      }
    },
    [state.orders, pushActivity],
  );

  const startProcessing = useCallback<ClinicalContextValue["startProcessing"]>(
    (orderId, actor) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId && o.status === "accepted"
            ? { ...o, status: "in-progress" }
            : o,
        ),
      }));
      const order = state.orders.find((o) => o.id === orderId);
      if (order) {
        pushActivity(
          order.mrn,
          actor,
          `Processing started: ${order.name}.`,
          "information",
        );
      }
    },
    [state.orders, pushActivity],
  );

  const recordResult = useCallback<ClinicalContextValue["recordResult"]>(
    (orderId, input, verifier) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status: "completed",
                result: {
                  id: nextId("RES"),
                  summary: input.summary,
                  flag: input.flag,
                  resultedAt: new Date().toISOString(),
                  verifiedBy: verifier,
                  verifiedAt: new Date().toISOString(),
                },
              }
            : o,
        ),
      }));
      const order = state.orders.find((o) => o.id === orderId);
      if (order) {
        pushActivity(
          order.mrn,
          verifier,
          `Result recorded for ${order.name} (${input.flag}).`,
          input.flag === "critical" ? "critical" : input.flag === "abnormal" ? "warning" : "success",
        );
      }
    },
    [state.orders, pushActivity],
  );

  const acknowledgeResult = useCallback<ClinicalContextValue["acknowledgeResult"]>(
    (orderId, actor) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId && o.result
            ? {
                ...o,
                result: {
                  ...o.result,
                  acknowledgedBy: actor,
                  acknowledgedAt: new Date().toISOString(),
                },
              }
            : o,
        ),
      }));
      const order = state.orders.find((o) => o.id === orderId);
      if (order) pushActivity(order.mrn, actor, `Critical result acknowledged: ${order.name}.`, "success");
    },
    [state.orders, pushActivity],
  );

  const addDiagnosis = useCallback<ClinicalContextValue["addDiagnosis"]>(
    (mrn, input, actor) => {
      setState((prev) => ({
        ...prev,
        diagnoses: [
          {
            id: nextId(`${mrn}-DX`),
            mrn,
            text: input.text.trim(),
            kind: input.kind,
            recordedBy: actor,
            recordedAt: new Date().toISOString(),
          },
          ...prev.diagnoses,
        ],
      }));
      pushActivity(mrn, actor, `Diagnosis recorded: ${input.text.trim()} (${input.kind}).`, "information");
    },
    [pushActivity],
  );

  const resetClinicalDemoData = useCallback(() => {
    const seed = buildSeed();
    setState(seed);
    persistState(seed);
  }, []);

  const value = useMemo<ClinicalContextValue>(
    () => ({
      ...state,
      loading,
      vitalsFor,
      ordersFor,
      diagnosesFor,
      activityFor,
      recordVitals,
      placeOrder,
      cancelOrder,
      acceptOrder,
      startProcessing,
      recordResult,
      acknowledgeResult,
      addDiagnosis,
      resetClinicalDemoData,
    }),
    [
      state,
      loading,
      vitalsFor,
      ordersFor,
      diagnosesFor,
      activityFor,
      recordVitals,
      placeOrder,
      cancelOrder,
      acceptOrder,
      startProcessing,
      recordResult,
      acknowledgeResult,
      addDiagnosis,
      resetClinicalDemoData,
    ],
  );

  return <ClinicalContext.Provider value={value}>{children}</ClinicalContext.Provider>;
}

export function useClinical(): ClinicalContextValue {
  const ctx = useContext(ClinicalContext);
  if (!ctx) throw new Error("useClinical must be used within ClinicalProvider");
  return ctx;
}
