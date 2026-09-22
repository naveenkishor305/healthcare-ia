import { useMemo, useState } from "react";
import { ArrowLeft, ClipboardPen, Pencil, Printer, ReceiptText, Stethoscope } from "lucide-react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  Alert,
  Button,
  Panel,
  PanelBody,
  SelectField,
  StatusBadge,
  SystemState,
  TextField,
  Timeline,
} from "../../design-system";
import { BLOOD_GROUPS, SEVERITY_LABELS } from "./constants";
import { doctorById } from "../../data/staff";
import { ROLE_DEFS, hasPermission, type RoleId } from "../../data/roles";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import { useToast } from "../../state/ToastContext";
import type { Allergy, BloodGroup, Patient } from "../../types/patient";
import {
  ACTIVITY_TONE_MAP,
  PATIENT_STATUS_LABELS,
  PATIENT_STATUS_TONES,
  calculateAge,
  formatDate,
  formatDateTime,
  formatRelativeDay,
  fullName,
  initialsOf,
} from "../../utils/format";
import { validEmail, validPhone } from "../../utils/validation";
import { Dialog } from "../../components/Dialog";

/** Thin wrapper so dialog content reads consistently across this module. */
function DialogShell({
  title,
  description,
  onClose,
  children,
}: {
  title: string;
  description?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <Dialog title={title} description={description} onClose={onClose}>
      {children}
    </Dialog>
  );
}

const SEVERITY_TONES = {
  mild: "neutral",
  moderate: "warning",
  severe: "critical",
} as const;

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "personal", label: "Personal & contact" },
  { id: "medical", label: "Medical & allergies" },
  { id: "visits", label: "Visits & appointments" },
  { id: "medications", label: "Medications" },
  { id: "notes", label: "Clinical notes" },
  { id: "activity", label: "Activity" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function PatientProfilePage() {
  const { mrn = "" } = useParams();
  const navigate = useNavigate();
  const { role } = useSession();
  const { getPatient, loading, setArchived } = usePatients();
  const { showToast } = useToast();
  const [confirmingArchive, setConfirmingArchive] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTabParam = searchParams.get("tab");
  const activeTab: TabId = TABS.some((t) => t.id === activeTabParam)
    ? (activeTabParam as TabId)
    : "overview";

  function selectTab(tab: TabId) {
    setSearchParams(tab === "overview" ? {} : { tab });
  }

  const patient = getPatient(mrn);

  if (loading) {
    return (
      <div className="app-page">
        <div className="stack">
          <div className="skeleton-line" style={{ height: 56 }} />
          <div className="skeleton-line" style={{ width: "60%", height: 24 }} />
          <div className="skeleton-line" style={{ height: 200 }} />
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
            <Button onClick={() => navigate("/app/patients")}>Back to patient list</Button>
          }
        />
      </div>
    );
  }

  const activeRole: RoleId = role ?? "receptionist";
  const canEditDemographics = hasPermission(activeRole, "patients.editDemographics");
  const canEditClinical = hasPermission(activeRole, "patients.editClinical");
  const canAddNote = hasPermission(activeRole, "patients.addClinicalNote");
  const canArchive = hasPermission(activeRole, "patients.archive");

  const hasAllergies = patient.allergies.length > 0;
  const severeAllergies = patient.allergies.filter((a) => a.severity === "severe");

  return (
    <div className="app-page">
      <nav className="breadcrumb" aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
        <ArrowLeft size={13} aria-hidden="true" />
        <Link to="/app/patients">Patients</Link>
        <span aria-hidden="true">/</span>
        <span className="breadcrumb-current">{fullName(patient)}</span>
      </nav>

      {/* Print-only compact summary (screen view shows the full workspace). */}
      <section className="patient-print-summary" aria-hidden="true">
        <h2>Hospital OS — patient summary</h2>
        <p>
          {fullName(patient)} · {patient.mrn} · {calculateAge(patient.dateOfBirth)} yrs ·{" "}
          {patient.gender === "female" ? "Female" : patient.gender === "male" ? "Male" : "Other"} ·
          Blood {patient.bloodGroup} · {PATIENT_STATUS_LABELS[patient.status]}
        </p>
        <p>Phone {patient.phone} · {patient.address.line1}, {patient.address.city}</p>
        <p>
          {patient.allergies.length > 0
            ? `Allergies: ${patient.allergies.map((a) => `${a.substance} (${a.severity})`).join(", ")}`
            : "No known allergies"}
        </p>
        <p>
          Conditions: {patient.conditions.length > 0 ? patient.conditions.join(", ") : "None recorded"} ·
          Active medications: {patient.medications.filter((m) => m.status === "active").length}
        </p>
      </section>

      {patient.archived ? (
        <div style={{ marginBottom: 16 }}>
          <Alert
            tone="warning"
            title="This record is archived"
          >
            <div className="stack" style={{ gap: 10 }}>
              <span>
                Archived records are hidden from default lists and queues.
                Restore the record to make it active again.
              </span>
              {canArchive ? (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setArchived(patient.mrn, false, ROLE_DEFS[activeRole].designation);
                    showToast("Record restored.");
                  }}
                >
                  Restore record
                </Button>
              ) : null}
            </div>
          </Alert>
        </div>
      ) : null}

      {/* Safety-critical information is surfaced above every section. */}
      {hasAllergies ? (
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

      <header className="identity" style={{ marginBottom: 20 }}>
        <span className="initials" aria-hidden="true">{initialsOf(patient)}</span>
        <div style={{ minWidth: 0 }}>
          <h1 className="identity-name">{fullName(patient)}</h1>
          <p className="identity-meta">
            <span className="mono-num">{patient.mrn}</span>
            <span>{calculateAge(patient.dateOfBirth)} yrs · {patient.gender === "female" ? "F" : patient.gender === "male" ? "M" : "Other"}</span>
            <span>Blood {patient.bloodGroup}</span>
            <span>Last activity {formatRelativeDay(patient.lastVisitAt).toLowerCase()}</span>
          </p>
        </div>
        <div className="identity-badges">
          <Button
            size="sm"
            variant="secondary"
            startIcon={<Printer size={14} aria-hidden="true" />}
            onClick={() => window.print()}
          >
            Print summary
          </Button>
          {canArchive && !patient.archived ? (
            <Button size="sm" variant="tertiary" onClick={() => setConfirmingArchive(true)}>
              Archive
            </Button>
          ) : null}
          <StatusBadge tone={PATIENT_STATUS_TONES[patient.status]} showDot>
            {PATIENT_STATUS_LABELS[patient.status]}
          </StatusBadge>
        </div>
      </header>

      {confirmingArchive ? (
        <Dialog
          narrow
          title={`Archive ${fullName(patient)}?`}
          description="Archived records are hidden from default lists and queues but remain searchable for audit and MPI hygiene. The record can be restored later."
          onClose={() => setConfirmingArchive(false)}
        >
          <div className="dialog-actions" style={{ paddingTop: 4 }}>
            <Button variant="secondary" onClick={() => setConfirmingArchive(false)}>
              Cancel
            </Button>
            <Button
              variant="critical"
              onClick={() => {
                setArchived(patient.mrn, true, ROLE_DEFS[activeRole].designation);
                setConfirmingArchive(false);
                showToast("Record archived.");
              }}
            >
              Archive record
            </Button>
          </div>
        </Dialog>
      ) : null}

      <div className="app-tabs" role="tablist" aria-label="Patient record sections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-current={activeTab === tab.id}
            className="app-tab"
            data-active={activeTab === tab.id}
            onClick={() => selectTab(tab.id)}
          >
            {tab.label}
            {tab.id === "notes" && patient.notes.length > 0 ? (
              <span className="spine-badge" data-tone="neutral">{patient.notes.length}</span>
            ) : null}
            {tab.id === "medical" && hasAllergies ? (
              <StatusBadge tone={severeAllergies.length > 0 ? "critical" : "warning"}>
                {patient.allergies.length}
              </StatusBadge>
            ) : null}
          </button>
        ))}
      </div>

      {activeTab === "overview" ? (
        <OverviewTab
          patient={patient}
          canViewClinical={hasPermission(activeRole, "clinical.view")}
          canViewBilling={hasPermission(activeRole, "billing.view")}
        />
      ) : activeTab === "personal" ? (
        <PersonalTab
          patient={patient}
          canEdit={canEditDemographics}
          actorRole={ROLE_DEFS[activeRole].designation}
        />
      ) : activeTab === "medical" ? (
        <MedicalTab
          patient={patient}
          canEdit={canEditClinical}
          actorRole={ROLE_DEFS[activeRole].designation}
        />
      ) : activeTab === "visits" ? (
        <VisitsTab patient={patient} />
      ) : activeTab === "medications" ? (
        <MedicationsTab patient={patient} />
      ) : activeTab === "notes" ? (
        <NotesTab
          patient={patient}
          canAdd={canAddNote}
          actorName={ROLE_DEFS[activeRole].designation}
        />
      ) : (
        <ActivityTab patient={patient} />
      )}
    </div>
  );
}

/* ------------------------------ Overview ------------------------------ */

function OverviewTab({
  patient,
  canViewClinical,
  canViewBilling,
}: {
  patient: Patient;
  canViewClinical: boolean;
  canViewBilling: boolean;
}) {
  const doctor = doctorById(patient.assignedDoctorId);
  const upcoming = patient.visits
    .filter((v) => v.status === "scheduled")
    .sort((a, b) => a.date.localeCompare(b.date));
  const lastVisit = [...patient.visits]
    .filter((v) => v.status !== "scheduled")
    .sort((a, b) => b.date.localeCompare(a.date))[0];

  return (
    <div className="stack">
      {canViewClinical || canViewBilling ? (
        <div className="quick-actions">
          {canViewClinical ? (
            <Link to={`/app/clinical/${patient.mrn}`} className="spine-button" data-variant="secondary">
              <Stethoscope size={15} aria-hidden="true" />
              <span>Open clinical record</span>
            </Link>
          ) : null}
          {canViewBilling ? (
            <Link
              to={`/app/billing?patient=${patient.mrn}`}
              className="spine-button"
              data-variant="secondary"
            >
              <ReceiptText size={15} aria-hidden="true" />
              <span>Billing &amp; invoices</span>
            </Link>
          ) : null}
        </div>
      ) : null}
      <Panel elevation="flat">
        <PanelBody>
          <dl className="kv-grid m-0">
            <div className="kv">
              <dt>Status</dt>
              <dd>
                <StatusBadge tone={PATIENT_STATUS_TONES[patient.status]} showDot>
                  {PATIENT_STATUS_LABELS[patient.status]}
                </StatusBadge>
              </dd>
            </div>
            <div className="kv">
              <dt>Assigned doctor</dt>
              <dd>{doctor ? `${doctor.name} · ${doctor.specialty}` : "Unassigned"}</dd>
            </div>
            <div className="kv">
              <dt>Registered</dt>
              <dd>{formatDate(patient.registeredAt)}</dd>
            </div>
            <div className="kv">
              <dt>Last visit</dt>
              <dd>{lastVisit ? formatDateTime(lastVisit.date) : "No completed visits"}</dd>
            </div>
          </dl>
        </PanelBody>
      </Panel>

      {upcoming.length > 0 ? (
        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>Upcoming appointment</p>
            <p className="m-0 text-sm text-[color:var(--ink-primary)]">
              {formatDateTime(upcoming[0].date)} — {upcoming[0].reason},{" "}
              {doctorById(upcoming[0].doctorId)?.name ?? upcoming[0].department}
            </p>
          </PanelBody>
        </Panel>
      ) : null}

      <div className="spread" style={{ alignItems: "flex-start", gap: 16 }}>
        <Panel elevation="flat" className="min-w-0 flex-1">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>Recent activity</p>
            <Timeline
              entries={patient.activity.slice(0, 4).map((entry) => ({
                id: entry.id,
                timestamp: formatDateTime(entry.at),
                actor: entry.actor,
                description: entry.description,
                tone: entry.tone ? ACTIVITY_TONE_MAP[entry.tone] : undefined,
              }))}
            />
            {patient.activity.length > 4 ? (
              <p className="mt-3 mb-0 text-xs text-[color:var(--ink-tertiary)]">
                {patient.activity.length - 4} more in the Activity section.
              </p>
            ) : null}
          </PanelBody>
        </Panel>
      </div>
    </div>
  );
}

/* --------------------------- Personal & contact ------------------------ */

interface DemographicsPatch {
  phone: string;
  email: string;
  addressLine1: string;
  city: string;
  state: string;
  postalCode: string;
  emergencyContactName: string;
  emergencyContactRelationship: string;
  emergencyContactPhone: string;
}

function PersonalTab({
  patient,
  canEdit,
  actorRole,
}: {
  patient: Patient;
  canEdit: boolean;
  actorRole: string;
}) {
  const { showToast } = useToast();
  const { updateDemographics } = usePatients();
  const [editing, setEditing] = useState(false);

  function handleSave(patch: DemographicsPatch) {
    updateDemographics(
      patient.mrn,
      {
        phone: patch.phone,
        email: patch.email,
        address: {
          line1: patch.addressLine1,
          city: patch.city,
          state: patch.state,
          postalCode: patch.postalCode,
        },
        emergencyContact: {
          name: patch.emergencyContactName,
          relationship: patch.emergencyContactRelationship,
          phone: patch.emergencyContactPhone,
        },
      },
      actorRole,
    );
    setEditing(false);
    showToast("Contact details updated.");
  }

  return (
    <div className="stack">
      <Panel elevation="flat">
        <PanelBody>
          <div className="spread" style={{ marginBottom: 12 }}>
            <p className="section-label" style={{ margin: 0 }}>Demographics</p>
            {canEdit ? (
              <Button variant="secondary" size="sm" startIcon={<Pencil size={14} aria-hidden="true" />} onClick={() => setEditing(true)}>
                Edit contact details
              </Button>
            ) : (
              <span className="text-xs text-[color:var(--ink-tertiary)]">
                Your role cannot modify contact details.
              </span>
            )}
          </div>
          <dl className="kv-grid m-0">
            <div className="kv"><dt>Date of birth</dt><dd>{formatDate(patient.dateOfBirth)} ({calculateAge(patient.dateOfBirth)} yrs)</dd></div>
            <div className="kv"><dt>Gender</dt><dd className="capitalize">{patient.gender}</dd></div>
            <div className="kv"><dt>Blood group</dt><dd>{patient.bloodGroup}</dd></div>
            <div className="kv"><dt>Marital status</dt><dd className="capitalize">{patient.maritalStatus}</dd></div>
            <div className="kv"><dt>Occupation</dt><dd>{patient.occupation || "—"}</dd></div>
            <div className="kv"><dt>Government ID</dt><dd className="mono-num">{patient.nationalId || "Not recorded"}</dd></div>
          </dl>
        </PanelBody>
      </Panel>

      <Panel elevation="flat">
        <PanelBody>
          <p className="section-label" style={{ marginTop: 0 }}>Contact</p>
          <dl className="kv-grid m-0">
            <div className="kv"><dt>Phone</dt><dd>{patient.phone}</dd></div>
            <div className="kv"><dt>Email</dt><dd>{patient.email || "—"}</dd></div>
            <div className="kv span-full">
              <dt>Address</dt>
              <dd>
                {patient.address.line1}, {patient.address.city}, {patient.address.state} {patient.address.postalCode}
              </dd>
            </div>
          </dl>
        </PanelBody>
      </Panel>

      <Panel elevation="flat">
        <PanelBody>
          <p className="section-label" style={{ marginTop: 0 }}>Emergency contact</p>
          <dl className="kv-grid m-0">
            <div className="kv"><dt>Name</dt><dd>{patient.emergencyContact.name}</dd></div>
            <div className="kv"><dt>Relationship</dt><dd>{patient.emergencyContact.relationship}</dd></div>
            <div className="kv"><dt>Phone</dt><dd>{patient.emergencyContact.phone}</dd></div>
          </dl>
        </PanelBody>
      </Panel>

      {editing ? (
        <EditDemographicsDialog
          patient={patient}
          onClose={() => setEditing(false)}
          onSave={handleSave}
        />
      ) : null}
    </div>
  );
}

function EditDemographicsDialog({
  patient,
  onClose,
  onSave,
}: {
  patient: Patient;
  onClose: () => void;
  onSave: (patch: DemographicsPatch) => void;
}) {
  const [form, setForm] = useState<DemographicsPatch>({
    phone: patient.phone,
    email: patient.email,
    addressLine1: patient.address.line1,
    city: patient.address.city,
    state: patient.address.state,
    postalCode: patient.address.postalCode,
    emergencyContactName: patient.emergencyContact.name,
    emergencyContactRelationship: patient.emergencyContact.relationship,
    emergencyContactPhone: patient.emergencyContact.phone,
  });
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});

  function set<K extends keyof DemographicsPatch>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSave() {
    const nextErrors: Record<string, string | undefined> = {
      phone: validPhone(form.phone),
      email: validEmail(form.email),
      emergencyContactPhone: validPhone(form.emergencyContactPhone),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    onSave(form);
  }

  return (
    <DialogShell
      title="Edit contact details"
      description="Changes are recorded against the audit trail."
      onClose={onClose}
    >
      <div className="form-grid">
        <TextField
          id="edit-phone" label="Phone" required type="tel"
          error={errors.phone} value={form.phone}
          onChange={(e) => set("phone", e.target.value)}
        />
        <TextField
          id="edit-email" label="Email" type="email"
          error={errors.email} value={form.email}
          onChange={(e) => set("email", e.target.value)}
        />
        <div className="span-full">
          <TextField
            id="edit-address" label="Address"
            value={form.addressLine1}
            onChange={(e) => set("addressLine1", e.target.value)}
          />
        </div>
        <TextField id="edit-city" label="City" value={form.city} onChange={(e) => set("city", e.target.value)} />
        <TextField id="edit-state" label="State" value={form.state} onChange={(e) => set("state", e.target.value)} />
        <TextField id="edit-postal" label="Postal code" value={form.postalCode} onChange={(e) => set("postalCode", e.target.value)} inputMode="numeric" />
        <TextField id="edit-ec-name" label="Emergency contact name" value={form.emergencyContactName} onChange={(e) => set("emergencyContactName", e.target.value)} />
        <TextField id="edit-ec-rel" label="Relationship" value={form.emergencyContactRelationship} onChange={(e) => set("emergencyContactRelationship", e.target.value)} />
        <div className="span-full">
          <TextField
            id="edit-ec-phone" label="Emergency contact phone" type="tel"
            error={errors.emergencyContactPhone} value={form.emergencyContactPhone}
            onChange={(e) => set("emergencyContactPhone", e.target.value)}
          />
        </div>
      </div>
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave}>Save changes</Button>
      </div>
    </DialogShell>
  );
}

/* ------------------------- Medical & allergies ------------------------- */

function MedicalTab({
  patient,
  canEdit,
  actorRole,
}: {
  patient: Patient;
  canEdit: boolean;
  actorRole: string;
}) {
  const { showToast } = useToast();
  const { updateClinical } = usePatients();
  const [editing, setEditing] = useState(false);

  function handleSave(bloodGroup: BloodGroup | "", conditions: string[]) {
    updateClinical(
      patient.mrn,
      {
        bloodGroup: (bloodGroup || patient.bloodGroup) as BloodGroup,
        conditions,
      },
      actorRole,
    );
    setEditing(false);
    showToast("Medical information updated.");
  }

  return (
    <div className="stack">
      <Panel elevation="flat">
        <PanelBody>
          <div className="spread" style={{ marginBottom: 12 }}>
            <p className="section-label" style={{ margin: 0 }}>Medical information</p>
            {canEdit ? (
              <Button variant="secondary" size="sm" startIcon={<Pencil size={14} aria-hidden="true" />} onClick={() => setEditing(true)}>
                Edit medical info
              </Button>
            ) : (
              <span className="text-xs text-[color:var(--ink-tertiary)]">
                Only clinical roles can modify this section.
              </span>
            )}
          </div>
          <dl className="kv-grid m-0">
            <div className="kv"><dt>Blood group</dt><dd>{patient.bloodGroup}</dd></div>
            <div className="kv span-full">
              <dt>Known conditions</dt>
              <dd>
                {patient.conditions.length > 0 ? (
                  <span className="row-wrap">
                    {patient.conditions.map((c) => (
                      <span key={c} className="spine-badge" data-tone="information">{c}</span>
                    ))}
                  </span>
                ) : (
                  "None recorded"
                )}
              </dd>
            </div>
          </dl>
        </PanelBody>
      </Panel>

      <Panel elevation="flat">
        <PanelBody>
          <p className="section-label" style={{ marginTop: 0 }}>Allergies</p>
          {patient.allergies.length === 0 ? (
            <p className="m-0 text-sm text-[color:var(--ink-tertiary)]">
              No allergies recorded. Verify with the patient at each encounter.
            </p>
          ) : (
            <div className="allergy-list">
              {patient.allergies.map((allergy) => (
                <AllergyRow key={allergy.id} allergy={allergy} />
              ))}
            </div>
          )}
        </PanelBody>
      </Panel>

      {editing ? (
        <EditMedicalDialog
          patient={patient}
          onClose={() => setEditing(false)}
          onSave={handleSave}
        />
      ) : null}
    </div>
  );
}

function AllergyRow({ allergy }: { allergy: Allergy }) {
  return (
    <div className="allergy-item">
      <strong className="text-[color:var(--ink-primary)]">{allergy.substance}</strong>
      <StatusBadge tone={SEVERITY_TONES[allergy.severity]} showDot>
        {SEVERITY_LABELS[allergy.severity]}
      </StatusBadge>
      <span className="text-[color:var(--ink-secondary)]">{allergy.reaction}</span>
    </div>
  );
}

function EditMedicalDialog({
  patient,
  onClose,
  onSave,
}: {
  patient: Patient;
  onClose: () => void;
  onSave: (bloodGroup: BloodGroup | "", conditions: string[]) => void;
}) {
  const [bloodGroup, setBloodGroup] = useState<string>(patient.bloodGroup);
  const [conditionsText, setConditionsText] = useState(patient.conditions.join(", "));

  function handleSave() {
    const conditions = conditionsText
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);
    onSave(bloodGroup as BloodGroup | "", conditions);
  }

  return (
    <DialogShell
      title="Edit medical information"
      description="Blood group and known chronic conditions."
      onClose={onClose}
    >
      <SelectField
        id="edit-blood"
        label="Blood group"
        value={bloodGroup}
        onChange={(e) => setBloodGroup(e.target.value)}
      >
        {BLOOD_GROUPS.map((b) => (
          <option key={b} value={b}>{b}</option>
        ))}
      </SelectField>
      <TextField
        id="edit-conditions"
        label="Known conditions"
        description="Separate multiple conditions with commas."
        value={conditionsText}
        onChange={(e) => setConditionsText(e.target.value)}
        placeholder="Type 2 diabetes, Hypertension"
      />
      <Alert tone="information" title="Allergies are managed clinically">
        Allergy entries are added through medication reconciliation and cannot
        be edited here in the prototype.
      </Alert>
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave}>Save changes</Button>
      </div>
    </DialogShell>
  );
}

/* -------------------------------- Visits ------------------------------- */

function VisitsTab({ patient }: { patient: Patient }) {
  const visits = useMemo(
    () => [...patient.visits].sort((a, b) => b.date.localeCompare(a.date)),
    [patient.visits],
  );

  if (visits.length === 0) {
    return (
      <SystemState
        kind="empty"
        title="No visits recorded yet"
        description="Encounters will appear here once the patient attends OPD, IPD or Emergency."
      />
    );
  }

  const VISIT_TYPE_LABELS = { opd: "OPD", ipd: "IPD", er: "Emergency" } as const;
  const VISIT_STATUS_TONES = {
    scheduled: "information",
    "in-progress": "warning",
    completed: "success",
    cancelled: "neutral",
  } as const;

  return (
    <div className="table-scroll">
      <table className="app-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Department</th>
            <th>Doctor</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {visits.map((visit) => (
            <tr key={visit.id}>
              <td className="whitespace-nowrap">{formatDateTime(visit.date)}</td>
              <td>{VISIT_TYPE_LABELS[visit.type]}</td>
              <td>{visit.department}</td>
              <td className="whitespace-nowrap">{doctorById(visit.doctorId)?.name ?? "—"}</td>
              <td>{visit.reason}</td>
              <td>
                <StatusBadge tone={VISIT_STATUS_TONES[visit.status]} showDot className="capitalize">
                  {visit.status.replace("-", " ")}
                </StatusBadge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ----------------------------- Medications ----------------------------- */

function MedicationsTab({ patient }: { patient: Patient }) {
  if (patient.medications.length === 0) {
    return (
      <SystemState
        kind="empty"
        title="No medications on file"
        description="Prescriptions will appear here once a clinician orders medication for this patient."
      />
    );
  }

  return (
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
          </tr>
        </thead>
        <tbody>
          {patient.medications.map((med) => (
            <tr key={med.id}>
              <td className="cell-strong whitespace-nowrap">{med.name}</td>
              <td>{med.dose}</td>
              <td className="uppercase">{med.route}</td>
              <td>{med.frequency}</td>
              <td className="whitespace-nowrap">{formatDate(med.startDate)}</td>
              <td className="whitespace-nowrap">{doctorById(med.prescriberId)?.name ?? "—"}</td>
              <td>
                <StatusBadge tone={med.status === "active" ? "success" : "neutral"} showDot className="capitalize">
                  {med.status}
                </StatusBadge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------- Notes --------------------------------- */

function NotesTab({
  patient,
  canAdd,
  actorName,
}: {
  patient: Patient;
  canAdd: boolean;
  actorName: string;
}) {
  const { showToast } = useToast();
  const { addClinicalNote } = usePatients();
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | undefined>();

  function handleSubmit() {
    const trimmed = draft.trim();
    if (!trimmed) {
      setError("Enter a note before saving.");
      return;
    }
    addClinicalNote(patient.mrn, trimmed, actorName, actorName);
    setDraft("");
    setError(undefined);
    showToast("Clinical note added.");
  }

  return (
    <div className="stack">
      {canAdd ? (
        <Panel elevation="flat">
          <PanelBody>
            <TextField
              id="new-note"
              label="Add clinical note"
              description={`Will be recorded against your role (${actorName}).`}
              error={error}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (error) setError(undefined);
              }}
              placeholder="Observation, assessment or instruction…"
            />
            <div className="dialog-actions">
              <Button
                startIcon={<ClipboardPen size={15} aria-hidden="true" />}
                onClick={handleSubmit}
                disabled={!draft.trim()}
              >
                Save note
              </Button>
            </div>
          </PanelBody>
        </Panel>
      ) : (
        <Alert tone="restricted" title="Read-only section">
          Clinical notes can be added by doctors and nurses. You can review
          existing notes below.
        </Alert>
      )}

      {patient.notes.length === 0 ? (
        <SystemState
          kind="empty"
          title="No clinical notes yet"
          description="Notes recorded during consultations and ward rounds will appear here."
        />
      ) : (
        <Panel elevation="flat">
          <PanelBody>
            {patient.notes.map((note) => (
              <article key={note.id} className="note-item">
                <p className="m-0 text-sm leading-relaxed text-[color:var(--ink-primary)]">
                  {note.text}
                </p>
                <p className="mt-2 mb-0 text-xs text-[color:var(--ink-tertiary)]">
                  {formatDateTime(note.createdAt)} · {note.authorName}, {note.authorRole}
                </p>
              </article>
            ))}
          </PanelBody>
        </Panel>
      )}
    </div>
  );
}

/* ------------------------------ Activity ------------------------------- */

function ActivityTab({ patient }: { patient: Patient }) {
  if (patient.activity.length === 0) {
    return (
      <SystemState
        kind="empty"
        title="No activity recorded"
        description="Actions taken on this record will be listed here with actor and time."
      />
    );
  }

  return (
    <Panel elevation="flat">
      <PanelBody>
        <Timeline
          entries={[...patient.activity]
            .sort((a, b) => b.at.localeCompare(a.at))
            .map((entry) => ({
              id: entry.id,
              timestamp: formatDateTime(entry.at),
              actor: entry.actor,
              description: entry.description,
              tone: entry.tone ? ACTIVITY_TONE_MAP[entry.tone] : undefined,
            }))}
        />
      </PanelBody>
    </Panel>
  );
}
