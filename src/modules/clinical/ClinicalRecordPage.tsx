import { useState } from "react";
import { ArrowLeft, FlaskConical, Pill, Thermometer, TriangleAlert } from "lucide-react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  AcuityBadge,
  Alert,
  Button,
  InteractionSeverityBadge,
  Panel,
  PanelBody,
  SelectField,
  StatusBadge,
  SystemState,
  TextField,
  Timeline,
} from "../../design-system";
import {
  PlaceOrderDialog,
  RecordResultDialog,
  RecordVitalsDialog,
} from "./clinical-dialogs";
import { PrescriptionDialog } from "./PrescriptionDialog";
import { Dialog } from "../../components/Dialog";
import { ROLE_DEFS, hasPermission, type Permission, type RoleId } from "../../data/roles";
import { doctorById } from "../../data/staff";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import { useClinical } from "../../state/ClinicalContext";
import { AiRecordSummary } from "./AiRecordSummary";
import { useToast } from "../../state/ToastContext";
import {
  ACTIVITY_TONE_MAP,
  PATIENT_STATUS_LABELS,
  PATIENT_STATUS_TONES,
  calculateAge,
  formatDateTime,
  fullName,
  initialsOf,
} from "../../utils/format";
import { findAllergyConflict } from "../../data/clinical-catalog";
import type { DiagnosticOrder, ResultFlag } from "../../types/clinical";

const TABS = [
  { id: "vitals", label: "Vitals" },
  { id: "orders", label: "Orders & results" },
  { id: "prescriptions", label: "Prescriptions" },
  { id: "diagnoses", label: "Diagnoses & activity" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const ORDER_STATUS_TONES: Record<DiagnosticOrder["status"], "information" | "warning" | "success" | "neutral"> = {
  placed: "information",
  accepted: "information",
  "in-progress": "warning",
  completed: "success",
  cancelled: "neutral",
};

const RESULT_FLAG_TONES: Record<ResultFlag, "success" | "warning" | "critical"> = {
  normal: "success",
  abnormal: "warning",
  critical: "critical",
};

export function ClinicalRecordPage() {
  const { mrn = "" } = useParams();
  const navigate = useNavigate();
  const { role } = useSession();
  const { getPatient, loading: patientsLoading } = usePatients();
  const {
    vitalsFor,
    ordersFor,
    diagnosesFor,
    activityFor,
    recordVitals,
    placeOrder,
    cancelOrder,
    recordResult,
    acknowledgeResult,
    addDiagnosis,
    loading: clinicalLoading,
  } = useClinical();
  const { addMedication, setMedicationStatus } = usePatients();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeRole: RoleId = role ?? "receptionist";
  const actor = ROLE_DEFS[activeRole].designation;
  const can = (p: Permission) => hasPermission(activeRole, p);

  const tabParam = searchParams.get("tab");
  const activeTab: TabId = TABS.some((t) => t.id === tabParam) ? (tabParam as TabId) : "vitals";
  function selectTab(tab: TabId) {
    setSearchParams(tab === "vitals" ? {} : { tab });
  }

  const patient = getPatient(mrn);

  if (patientsLoading || clinicalLoading) {
    return (
      <div className="app-page">
        <div className="stack">
          <div className="skeleton-line" style={{ height: 56 }} />
          <div className="skeleton-line" style={{ height: 160 }} />
          <div className="skeleton-line" style={{ height: 220 }} />
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="app-page">
        <SystemState
          kind="no-results"
          title={`No patient found for ${mrn}`}
          description="The record may have been removed, or the address is incorrect."
          action={
            <Button onClick={() => navigate("/app/clinical")}>Back to clinical worklist</Button>
          }
        />
      </div>
    );
  }

  if (!can("clinical.view")) {
    return (
      <div className="app-page">
        <SystemState
          kind="restricted"
          title="Clinical record is restricted"
          description="Your role does not include access to clinical records."
          action={<Button onClick={() => navigate("/app/patients")}>Go to Patients</Button>}
        />
      </div>
    );
  }

  const patientVitals = vitalsFor(mrn);
  const patientOrders = ordersFor(mrn);
  const patientDiagnoses = diagnosesFor(mrn);
  const patientActivity = activityFor(mrn);

  const criticalPending = patientOrders.filter(
    (o) => o.result?.flag === "critical" && !o.result.acknowledgedBy,
  );
  const severeAllergies = patient.allergies.filter((a) => a.severity === "severe");

  return (
    <div className="app-page">
      <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
        <ArrowLeft size={13} aria-hidden="true" />
        <Link to="/app/clinical">Clinical</Link>
        <span aria-hidden="true">/</span>
        <span className="breadcrumb-current">{fullName(patient)}</span>
      </nav>

      {patient.allergies.length > 0 ? (
        <div style={{ marginBottom: 16 }}>
          <Alert
            tone={severeAllergies.length > 0 ? "critical" : "warning"}
            title={
              severeAllergies.length > 0
                ? `Severe allergies: ${severeAllergies.map((a) => a.substance).join(", ")}`
                : "Recorded allergies"
            }
          >
            {patient.allergies.map((a) => `${a.substance} (${a.severity})`).join(" · ")} — verify before prescribing or dispensing.
          </Alert>
        </div>
      ) : null}

      <header className="identity" style={{ marginBottom: 16 }}>
        <span className="initials" aria-hidden="true">{initialsOf(patient)}</span>
        <div style={{ minWidth: 0 }}>
          <h1 className="identity-name">{fullName(patient)}</h1>
          <p className="identity-meta">
            <span className="mono-num">{patient.mrn}</span>
            <span>{calculateAge(patient.dateOfBirth)} yrs · {patient.gender === "female" ? "F" : patient.gender === "male" ? "M" : "Other"}</span>
            <span>Blood {patient.bloodGroup}</span>
            <Link to={`/app/patients/${patient.mrn}`} className="cell-link">Full patient record</Link>
          </p>
        </div>
        <div className="identity-badges">
          {patient.status === "emergency" ? (
            <AcuityBadge level={patient.mrn === "HOS-2026-1041" ? 1 : 3} protocol="ESI" />
          ) : null}
          <StatusBadge tone={PATIENT_STATUS_TONES[patient.status]} showDot>
            {PATIENT_STATUS_LABELS[patient.status]}
          </StatusBadge>
        </div>
      </header>

      {criticalPending.length > 0 ? (
        <div style={{ marginBottom: 16 }}>
          <Alert tone="critical" title={`${criticalPending.length} critical result${criticalPending.length > 1 ? "s" : ""} awaiting acknowledgment`}>
            {criticalPending.map((o) => `${o.name}: ${o.result?.summary}`).join(" · ")}
          </Alert>
        </div>
      ) : null}

      <div style={{ marginBottom: 16 }}>
        <AiRecordSummary
          patient={patient}
          vitals={patientVitals}
          orders={patientOrders}
          diagnoses={patientDiagnoses}
        />
      </div>

      <div className="app-tabs" role="tablist" aria-label="Clinical record sections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-current={activeTab === tab.id}
            className="app-tab"
            onClick={() => selectTab(tab.id)}
          >
            {tab.label}
            {tab.id === "orders" && criticalPending.length > 0 ? (
              <StatusBadge tone="critical">{criticalPending.length}</StatusBadge>
            ) : null}
          </button>
        ))}
      </div>

      {activeTab === "vitals" ? (
        <VitalsTab
          readings={patientVitals}
          canRecord={can("clinical.recordVitals")}
          onRecord={(input) => {
            recordVitals(mrn, input, actor);
            showToast("Vitals recorded.");
          }}
        />
      ) : activeTab === "orders" ? (
        <OrdersTab
          orders={patientOrders}
          canOrder={can("clinical.orderDiagnostics")}
          canAcknowledge={can("clinical.acknowledgeCritical")}
          onPlace={(input) => {
            placeOrder(mrn, input, actor);
            showToast("Order placed.");
          }}
          onCancel={(id) => {
            cancelOrder(id, actor);
            showToast("Order cancelled.");
          }}
          onResult={(id, input) => {
            recordResult(id, input, actor);
            showToast("Result recorded.");
          }}
          onAcknowledge={(id) => {
            acknowledgeResult(id, actor);
            showToast("Critical result acknowledged.");
          }}
        />
      ) : activeTab === "prescriptions" ? (
        <PrescriptionsTab
          patientMrn={mrn}
          medications={patient.medications}
          allergies={patient.allergies}
          canPrescribe={can("clinical.prescribe")}
          actor={actor}
          onPrescribe={(input) => {
            addMedication(mrn, { ...input, prescriberId: patient.assignedDoctorId || "dr-rao" }, actor);
            showToast(input.allergyAlert ? "Prescription saved with allergy override." : "Prescription saved.");
          }}
          onStop={(medId) => {
            setMedicationStatus(mrn, medId, "stopped", actor);
            showToast("Prescription stopped.");
          }}
        />
      ) : (
        <DiagnosesTab
          diagnoses={patientDiagnoses}
          activity={patientActivity}
          canDocument={can("clinical.orderDiagnostics")}
          actor={actor}
          onAddDiagnosis={(input) => {
            addDiagnosis(mrn, input, actor);
            showToast("Diagnosis recorded.");
          }}
        />
      )}
    </div>
  );
}

/* -------------------------------- Vitals ------------------------------- */

function VitalsTab({
  readings,
  canRecord,
  onRecord,
}: {
  readings: ReturnType<ReturnType<typeof useClinical>["vitalsFor"]>;
  canRecord: boolean;
  onRecord: (input: Parameters<ReturnType<typeof useClinical>["recordVitals"]>[1]) => void;
}) {
  const [recording, setRecording] = useState(false);
  const latest = readings[0];

  return (
    <div className="stack">
      <Panel elevation="flat">
        <PanelBody>
          <div className="spread" style={{ marginBottom: 12 }}>
            <p className="section-label row" style={{ margin: 0, gap: 6 }}>
              <Thermometer size={12} aria-hidden="true" /> Latest observations
            </p>
            {canRecord ? (
              <Button size="sm" onClick={() => setRecording(true)}>
                Record vitals
              </Button>
            ) : (
              <span className="text-xs text-[color:var(--ink-tertiary)]">
                Vitals are recorded by nursing and medical staff.
              </span>
            )}
          </div>

          {latest ? (
            <dl className="kv-grid m-0">
              <div className="kv"><dt>Blood pressure</dt><dd>{latest.systolic}/{latest.diastolic} mmHg</dd></div>
              <div className="kv"><dt>Heart rate</dt><dd>{latest.heartRate} bpm</dd></div>
              <div className="kv"><dt>Temperature</dt><dd>{latest.temperatureC} C</dd></div>
              <div className="kv"><dt>SpO2</dt><dd>{latest.spo2}%</dd></div>
              <div className="kv"><dt>Respiratory rate</dt><dd>{latest.respiratoryRate}/min</dd></div>
              <div className="kv"><dt>Pain score</dt><dd>{latest.painScore}/10</dd></div>
              <div className="kv span-full">
                <dt>Recorded</dt>
                <dd>{formatDateTime(latest.recordedAt)} by {latest.recordedBy}</dd>
              </div>
            </dl>
          ) : (
            <SystemState
              kind="empty"
              title="No vitals recorded"
              description="Nursing observations will appear here once recorded for this encounter."
              action={canRecord ? <Button onClick={() => setRecording(true)}>Record first vitals</Button> : undefined}
            />
          )}
        </PanelBody>
      </Panel>

      {readings.length > 1 ? (
        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>Observation history</p>
            <div className="table-scroll" style={{ boxShadow: "none" }}>
              <table className="app-table">
                <thead>
                  <tr>
                    <th>Recorded</th>
                    <th>BP</th>
                    <th>HR</th>
                    <th>Temp</th>
                    <th>SpO2</th>
                    <th>RR</th>
                    <th>Pain</th>
                    <th>By</th>
                  </tr>
                </thead>
                <tbody>
                  {readings.map((v) => (
                    <tr key={v.id}>
                      <td className="whitespace-nowrap">{formatDateTime(v.recordedAt)}</td>
                      <td className="mono-num">{v.systolic}/{v.diastolic}</td>
                      <td className="mono-num">{v.heartRate}</td>
                      <td className="mono-num">{v.temperatureC}</td>
                      <td className="mono-num">{v.spo2}%</td>
                      <td className="mono-num">{v.respiratoryRate}</td>
                      <td className="mono-num">{v.painScore}</td>
                      <td className="whitespace-nowrap">{v.recordedBy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </PanelBody>
        </Panel>
      ) : null}

      {recording ? (
        <RecordVitalsDialog
          onClose={() => setRecording(false)}
          onSave={(input) => {
            onRecord(input);
            setRecording(false);
          }}
        />
      ) : null}
    </div>
  );
}

/* --------------------------- Orders & results -------------------------- */

function OrdersTab({
  orders,
  canOrder,
  canAcknowledge,
  onPlace,
  onCancel,
  onResult,
  onAcknowledge,
}: {
  orders: DiagnosticOrder[];
  canOrder: boolean;
  canAcknowledge: boolean;
  onPlace: (input: Parameters<ReturnType<typeof useClinical>["placeOrder"]>[1]) => void;
  onCancel: (orderId: string) => void;
  onResult: (orderId: string, input: Parameters<ReturnType<typeof useClinical>["recordResult"]>[1]) => void;
  onAcknowledge: (orderId: string) => void;
}) {
  const [placing, setPlacing] = useState(false);
  const [resultingOrder, setResultingOrder] = useState<DiagnosticOrder | null>(null);

  return (
    <div className="stack">
      <div className="spread">
        <p className="section-label" style={{ margin: 0 }}>
          Diagnostic orders follow the placed / accepted / in-progress / completed lifecycle.
        </p>
        {canOrder ? (
          <Button size="sm" startIcon={<FlaskConical size={14} aria-hidden="true" />} onClick={() => setPlacing(true)}>
            New order
          </Button>
        ) : null}
      </div>

      {orders.length === 0 ? (
        <SystemState
          kind="empty"
          title="No orders for this patient"
          description="Laboratory and imaging orders will appear here with their results."
          action={canOrder ? <Button onClick={() => setPlacing(true)}>Place first order</Button> : undefined}
        />
      ) : (
        <div className="table-scroll">
          <table className="app-table">
            <thead>
              <tr>
                <th>Investigation</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Ordered</th>
                <th>Result</th>
                <th style={{ width: 210 }}><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <span className="cell-strong block">{order.name}</span>
                    <span className="text-xs text-[color:var(--ink-tertiary)]">
                      {order.type === "lab" ? "Lab" : "Imaging"} · {order.orderedBy}
                      {order.clinicalNote ? ` · ${order.clinicalNote}` : ""}
                    </span>
                  </td>
                  <td>
                    <StatusBadge tone={order.priority === "stat" ? "critical" : order.priority === "urgent" ? "warning" : "neutral"}>
                      {order.priority.toUpperCase()}
                    </StatusBadge>
                  </td>
                  <td>
                    <StatusBadge tone={ORDER_STATUS_TONES[order.status]} showDot>
                      {order.status === "in-progress" ? "In progress" : order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </StatusBadge>
                  </td>
                  <td className="whitespace-nowrap">{formatDateTime(order.orderedAt)}</td>
                  <td style={{ maxWidth: 260 }}>
                    {order.result ? (
                      <div className="stack" style={{ gap: 6 }}>
                        <span className="text-sm">{order.result.summary}</span>
                        <span className="row-wrap">
                          <StatusBadge tone={RESULT_FLAG_TONES[order.result.flag]} showDot>
                            {order.result.flag}
                          </StatusBadge>
                          <span className="text-xs text-[color:var(--ink-tertiary)]">
                            Verified {formatDateTime(order.result.verifiedAt)} by {order.result.verifiedBy}
                          </span>
                        </span>
                        {order.result.flag === "critical" ? (
                          order.result.acknowledgedBy ? (
                            <span className="text-xs text-[color:var(--success)]">
                              Acknowledged by {order.result.acknowledgedBy}
                            </span>
                          ) : (
                            <span className="text-xs text-[color:var(--critical)]">
                              Awaiting acknowledgment
                            </span>
                          )
                        ) : null}
                      </div>
                    ) : order.status === "cancelled" ? (
                      <span className="text-[color:var(--ink-tertiary)]">Cancelled</span>
                    ) : (
                      <span className="text-[color:var(--ink-tertiary)]">Awaiting result</span>
                    )}
                  </td>
                  <td>
                    <div className="row-wrap">
                      {order.result?.flag === "critical" && !order.result.acknowledgedBy ? (
                        canAcknowledge ? (
                          <Button
                            size="sm"
                            variant="critical"
                            startIcon={<TriangleAlert size={13} aria-hidden="true" />}
                            onClick={() => onAcknowledge(order.id)}
                          >
                            Acknowledge
                          </Button>
                        ) : (
                          <span className="text-xs text-[color:var(--ink-tertiary)]">Clinician ack. required</span>
                        )
                      ) : null}
                      {order.status !== "completed" && order.status !== "cancelled" ? (
                        <>
                          <Button size="sm" variant="secondary" onClick={() => setResultingOrder(order)}>
                            Record result
                          </Button>
                          <Button size="sm" variant="tertiary" onClick={() => onCancel(order.id)}>
                            Cancel
                          </Button>
                        </>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {placing ? (
        <PlaceOrderDialog
          onClose={() => setPlacing(false)}
          onSave={(input) => {
            onPlace(input);
            setPlacing(false);
          }}
        />
      ) : null}

      {resultingOrder ? (
        <RecordResultDialog
          orderName={resultingOrder.name}
          onClose={() => setResultingOrder(null)}
          onSave={(input) => {
            onResult(resultingOrder.id, input);
            setResultingOrder(null);
          }}
        />
      ) : null}
    </div>
  );
}

/* ----------------------------- Prescriptions --------------------------- */

function PrescriptionsTab({
  patientMrn,
  medications,
  allergies,
  canPrescribe,
  actor,
  onPrescribe,
  onStop,
}: {
  patientMrn: string;
  medications: Array<{
    id: string;
    name: string;
    dose: string;
    route: string;
    frequency: string;
    startDate: string;
    prescriberId: string;
    status: string;
  }>;
  allergies: import("../../types/patient").Allergy[];
  canPrescribe: boolean;
  actor: string;
  onPrescribe: (input: { name: string; dose: string; route: string; frequency: string; allergyAlert: boolean }) => void;
  onStop: (medicationId: string) => void;
}) {
  const [prescribing, setPrescribing] = useState(false);
  void patientMrn;
  void actor;

  return (
    <div className="stack">
      <div className="spread">
        <p className="section-label" style={{ margin: 0 }}>
          Active and historical prescriptions with allergy context.
        </p>
        {canPrescribe ? (
          <Button size="sm" startIcon={<Pill size={14} aria-hidden="true" />} onClick={() => setPrescribing(true)}>
            New prescription
          </Button>
        ) : (
          <span className="text-xs text-[color:var(--ink-tertiary)]">Prescribing is restricted to doctors.</span>
        )}
      </div>

      {medications.length === 0 ? (
        <SystemState
          kind="empty"
          title="No prescriptions on file"
          description="Medication orders will appear here once a prescriber issues them."
          action={canPrescribe ? <Button onClick={() => setPrescribing(true)}>Write first prescription</Button> : undefined}
        />
      ) : (
        <div className="table-scroll">
          <table className="app-table">
            <thead>
              <tr>
                <th>Medication</th>
                <th>Dose</th>
                <th>Route</th>
                <th>Frequency</th>
                <th>Started</th>
                <th>Prescriber</th>
                <th>Status</th>
                <th style={{ width: 110 }}><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {medications.map((med) => {
                const conflict = findAllergyConflict(med.name, allergies);
                return (
                  <tr key={med.id}>
                    <td>
                      <span className="cell-strong">{med.name}</span>
                      {conflict ? (
                        <InteractionSeverityBadge
                          severity="major"
                          label={`allergy: ${conflict.substance}`}
                        />
                      ) : null}
                    </td>
                    <td>{med.dose}</td>
                    <td className="capitalize">{med.route}</td>
                    <td>{med.frequency}</td>
                    <td className="whitespace-nowrap">{med.startDate}</td>
                    <td className="whitespace-nowrap">{doctorById(med.prescriberId)?.name ?? "—"}</td>
                    <td>
                      <StatusBadge tone={med.status === "active" ? "success" : "neutral"} showDot className="capitalize">
                        {med.status}
                      </StatusBadge>
                    </td>
                    <td>
                      {canPrescribe && med.status === "active" ? (
                        <Button size="sm" variant="tertiary" onClick={() => onStop(med.id)}>
                          Stop
                        </Button>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {prescribing ? (
        <PrescriptionDialog
          allergies={allergies}
          onClose={() => setPrescribing(false)}
          onSave={(input) => {
            onPrescribe(input);
            setPrescribing(false);
          }}
        />
      ) : null}
    </div>
  );
}

/* -------------------------- Diagnoses & activity ------------------------ */

function DiagnosesTab({
  diagnoses,
  activity,
  canDocument,
  actor,
  onAddDiagnosis,
}: {
  diagnoses: Array<{ id: string; text: string; kind: string; recordedBy: string; recordedAt: string }>;
  activity: Array<{ id: string; at: string; actor: string; description: string; tone?: string }>;
  canDocument: boolean;
  actor: string;
  onAddDiagnosis: (input: { text: string; kind: "primary" | "secondary" }) => void;
}) {
  const [text, setText] = useState("");
  const [kind, setKind] = useState<"primary" | "secondary">("primary");
  const [error, setError] = useState<string | undefined>();
  const [adding, setAdding] = useState(false);
  const [confirming, setConfirming] = useState(false);

  function handleAdd() {
    if (!text.trim()) {
      setError("Enter the diagnosis text.");
      return;
    }
    onAddDiagnosis({ text, kind });
    setText("");
    setError(undefined);
    setAdding(false);
  }

  return (
    <div className="stack">
      <Panel elevation="flat">
        <PanelBody>
          <div className="spread" style={{ marginBottom: 12 }}>
            <p className="section-label" style={{ margin: 0 }}>Diagnoses</p>
            {canDocument ? (
              <Button size="sm" variant="secondary" onClick={() => setAdding((v) => !v)} aria-expanded={adding}>
                {adding ? "Close" : "Add diagnosis"}
              </Button>
            ) : null}
          </div>

          {adding ? (
            <div className="stack" style={{ marginBottom: 16 }}>
              <TextField
                id="dx-text"
                label="Diagnosis"
                error={error}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  if (error) setError(undefined);
                }}
                placeholder="e.g. Community-acquired pneumonia"
              />
              <SelectField
                id="dx-kind"
                label="Type"
                value={kind}
                onChange={(e) => setKind(e.target.value as "primary" | "secondary")}
              >
                <option value="primary">Primary</option>
                <option value="secondary">Secondary</option>
              </SelectField>
              <div className="dialog-actions">
                <Button onClick={handleAdd}>Save diagnosis</Button>
              </div>
            </div>
          ) : null}

          {diagnoses.length === 0 ? (
            <p className="m-0 text-sm text-[color:var(--ink-tertiary)]">
              No diagnoses recorded for this patient yet.
            </p>
          ) : (
            <div className="allergy-list">
              {diagnoses.map((d) => (
                <div key={d.id} className="allergy-item">
                  <StatusBadge tone={d.kind === "primary" ? "information" : "neutral"}>
                    {d.kind}
                  </StatusBadge>
                  <span className="cell-strong">{d.text}</span>
                  <span className="text-xs text-[color:var(--ink-tertiary)]">
                    {formatDateTime(d.recordedAt)} · {d.recordedBy}
                  </span>
                </div>
              ))}
            </div>
          )}
        </PanelBody>
      </Panel>

      <Panel elevation="flat">
        <PanelBody>
          <div className="spread" style={{ marginBottom: 12 }}>
            <p className="section-label" style={{ margin: 0 }}>Clinical activity</p>
            <Button
              size="sm"
              variant="tertiary"
              onClick={() => setConfirming(true)}
              title="Opens a confirmation dialog"
            >
              Sign off encounter notes
            </Button>
          </div>
          {activity.length === 0 ? (
            <p className="m-0 text-sm text-[color:var(--ink-tertiary)]">
              Orders, vitals and result events will be listed here.
            </p>
          ) : (
            <Timeline
              entries={[...activity]
                .sort((a, b) => b.at.localeCompare(a.at))
                .map((entry) => ({
                  id: entry.id,
                  timestamp: formatDateTime(entry.at),
                  actor: entry.actor,
                  description: entry.description,
                  tone: entry.tone ? ACTIVITY_TONE_MAP[entry.tone as keyof typeof ACTIVITY_TONE_MAP] : undefined,
                }))}
            />
          )}
        </PanelBody>
      </Panel>

      {confirming ? (
        <Dialog
          narrow
          title="Sign off encounter notes?"
          description={`Notes will be signed off as ${actor}. In the prototype this only records the event.`}
          onClose={() => setConfirming(false)}
        >
          <div className="dialog-actions" style={{ paddingTop: 4 }}>
            <Button variant="secondary" onClick={() => setConfirming(false)}>Cancel</Button>
            <Button onClick={() => setConfirming(false)}>Sign off</Button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}
