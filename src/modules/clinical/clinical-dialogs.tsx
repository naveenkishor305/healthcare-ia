import { useState } from "react";
import {
  Alert,
  Button,
  SelectField,
  TextField,
} from "../../design-system";
import { Dialog } from "../../components/Dialog";
import { ORDER_CATALOG } from "../../data/clinical-catalog";
import type {
  NewOrderInput,
  NewResultInput,
  NewVitalsInput,
} from "../../state/ClinicalContext";

/* ---------------------------- Record vitals ---------------------------- */

export function RecordVitalsDialog({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (input: NewVitalsInput) => void;
}) {
  const [form, setForm] = useState({
    systolic: "",
    diastolic: "",
    heartRate: "",
    temperatureC: "",
    respiratoryRate: "",
    spo2: "",
    painScore: "0",
  });
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});

  function num(value: string) {
    return Number.parseFloat(value);
  }

  function validate() {
    const e: Record<string, string | undefined> = {};
    const sys = num(form.systolic);
    if (!form.systolic || !Number.isFinite(sys) || sys < 50 || sys > 300)
      e.systolic = "Systolic must be 50-300.";
    const dia = num(form.diastolic);
    if (!form.diastolic || !Number.isFinite(dia) || dia < 20 || dia > 200)
      e.diastolic = "Diastolic must be 20-200.";
    const hr = num(form.heartRate);
    if (!form.heartRate || !Number.isFinite(hr) || hr < 20 || hr > 250)
      e.heartRate = "Heart rate must be 20-250.";
    const temp = num(form.temperatureC);
    if (!form.temperatureC || !Number.isFinite(temp) || temp < 30 || temp > 45)
      e.temperatureC = "Temperature must be 30-45 C.";
    const rr = num(form.respiratoryRate);
    if (!form.respiratoryRate || !Number.isFinite(rr) || rr < 4 || rr > 80)
      e.respiratoryRate = "Respiratory rate must be 4-80.";
    const spo2 = num(form.spo2);
    if (!form.spo2 || !Number.isFinite(spo2) || spo2 < 40 || spo2 > 100)
      e.spo2 = "SpO2 must be 40-100%.";
    const pain = num(form.painScore);
    if (!Number.isFinite(pain) || pain < 0 || pain > 10)
      e.painScore = "Pain score must be 0-10.";
    setErrors(e);
    return Object.values(e).every((v) => !v);
  }

  function handleSave() {
    if (!validate()) return;
    onSave({
      systolic: num(form.systolic),
      diastolic: num(form.diastolic),
      heartRate: num(form.heartRate),
      temperatureC: num(form.temperatureC),
      respiratoryRate: num(form.respiratoryRate),
      spo2: num(form.spo2),
      painScore: num(form.painScore),
    });
  }

  const fields: Array<{ key: keyof typeof form; label: string; error?: string }> = [
    { key: "systolic", label: "Systolic (mmHg)", error: errors.systolic },
    { key: "diastolic", label: "Diastolic (mmHg)", error: errors.diastolic },
    { key: "heartRate", label: "Heart rate (bpm)", error: errors.heartRate },
    { key: "temperatureC", label: "Temperature (C)", error: errors.temperatureC },
    { key: "respiratoryRate", label: "Respiratory rate (/min)", error: errors.respiratoryRate },
    { key: "spo2", label: "SpO2 (%)", error: errors.spo2 },
    { key: "painScore", label: "Pain score (0-10)", error: errors.painScore },
  ];

  return (
    <Dialog
      title="Record vital signs"
      description="Observations are timestamped and attributed to your role."
      onClose={onClose}
    >
      <div className="form-grid">
        {fields.map((f) => (
          <TextField
            key={f.key}
            id={`vitals-${f.key}`}
            label={f.label}
            inputMode="decimal"
            error={f.error}
            value={form[f.key]}
            onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
          />
        ))}
      </div>
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSave}>Save vitals</Button>
      </div>
    </Dialog>
  );
}

/* ----------------------------- Place order ----------------------------- */

export function PlaceOrderDialog({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (input: NewOrderInput) => void;
}) {
  const [catalogId, setCatalogId] = useState("");
  const [priority, setPriority] = useState<NewOrderInput["priority"]>("routine");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | undefined>();

  const selected = ORDER_CATALOG.find((c) => c.id === catalogId);

  function handleSave() {
    if (!selected) {
      setError("Select an investigation from the catalogue.");
      return;
    }
    onSave({
      catalogId: selected.id,
      name: selected.name,
      type: selected.type,
      priority,
      clinicalNote: note.trim() || undefined,
    });
  }

  return (
    <Dialog
      title="Order diagnostic"
      description="Orders enter the placed state and progress through acceptance and processing."
      onClose={onClose}
    >
      <SelectField
        id="order-catalog"
        label="Investigation"
        error={error}
        value={catalogId}
        onChange={(e) => {
          setCatalogId(e.target.value);
          setError(undefined);
        }}
      >
        <option value="">Select from catalogue...</option>
        {ORDER_CATALOG.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name} ({c.type === "lab" ? "Lab" : "Imaging"}, {c.turnaround})
          </option>
        ))}
      </SelectField>

      <SelectField
        id="order-priority"
        label="Priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value as NewOrderInput["priority"])}
      >
        <option value="routine">Routine</option>
        <option value="urgent">Urgent</option>
        <option value="stat">STAT</option>
      </SelectField>

      <TextField
        id="order-note"
        label="Clinical indication"
        description="Optional; appears on the order for the diagnostics team."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={!selected}>
          Place order
        </Button>
      </div>
    </Dialog>
  );
}

/* ---------------------------- Record result ---------------------------- */

export function RecordResultDialog({
  orderName,
  onClose,
  onSave,
}: {
  orderName: string;
  onClose: () => void;
  onSave: (input: NewResultInput) => void;
}) {
  const [summary, setSummary] = useState("");
  const [flag, setFlag] = useState<NewResultInput["flag"]>("normal");
  const [error, setError] = useState<string | undefined>();

  function handleSave() {
    if (!summary.trim()) {
      setError("Enter the result summary before saving.");
      return;
    }
    onSave({ summary: summary.trim(), flag });
  }

  return (
    <Dialog
      title={`Record result - ${orderName}`}
      description="Recording a result completes the order. Critical results require clinician acknowledgment."
      onClose={onClose}
    >
      <TextField
        id="result-summary"
        label="Result summary"
        description="Value with reference range, e.g. 'Troponin I 4.2 ng/mL (ref < 0.04)'."
        error={error}
        value={summary}
        onChange={(e) => {
          setSummary(e.target.value);
          if (error) setError(undefined);
        }}
      />
      <SelectField
        id="result-flag"
        label="Interpretation"
        value={flag}
        onChange={(e) => setFlag(e.target.value as NewResultInput["flag"])}
      >
        <option value="normal">Normal</option>
        <option value="abnormal">Abnormal</option>
        <option value="critical">Critical</option>
      </SelectField>
      {flag === "critical" ? (
        <Alert tone="critical" title="Critical result protocol">
          The responsible clinician must acknowledge this result; it remains in
          the critical queue until then.
        </Alert>
      ) : null}
      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSave}>Save result</Button>
      </div>
    </Dialog>
  );
}
