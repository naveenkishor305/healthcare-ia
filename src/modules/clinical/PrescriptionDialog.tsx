import { useMemo, useState } from "react";
import {
  Alert,
  Button,
  CheckboxField,
  InteractionSeverityBadge,
  SelectField,
  TextField,
} from "../../design-system";
import { Dialog } from "../../components/Dialog";
import { findAllergyConflict } from "../../data/clinical-catalog";
import type { Allergy } from "../../types/patient";

const ROUTES = ["oral", "IV", "IM", "subcutaneous", "topical", "inhalation"];
const FREQ_PRESETS = ["OD", "BD", "TDS", "QDS", "SOS", "Stat"];

/**
 * Prescription entry with the Spine medication safety pattern: the
 * patient's recorded allergies are checked live, a conflict raises a
 * graded interaction alert, and saving requires an explicit override.
 */
export function PrescriptionDialog({
  allergies,
  onClose,
  onSave,
}: {
  allergies: Allergy[];
  onClose: () => void;
  onSave: (input: {
    name: string;
    dose: string;
    route: string;
    frequency: string;
    allergyAlert: boolean;
  }) => void;
}) {
  const [form, setForm] = useState({
    name: "",
    dose: "",
    route: "oral",
    frequency: "OD",
    duration: "",
  });
  const [override, setOverride] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});

  const conflict = useMemo(
    () => findAllergyConflict(form.name, allergies),
    [form.name, allergies],
  );

  const conflictSeverity =
    conflict?.severity === "severe"
      ? "contraindicated"
      : conflict?.severity === "moderate"
        ? "major"
        : "moderate";

  const blocked = Boolean(conflict) && !override;

  function handleSave() {
    const e: Record<string, string | undefined> = {};
    if (!form.name.trim()) e.name = "Drug name is required.";
    if (!form.dose.trim()) e.dose = "Dose is required, e.g. 500 mg.";
    setErrors(e);
    if (Object.values(e).some(Boolean)) return;

    onSave({
      name: form.name,
      dose: form.dose,
      route: form.route,
      frequency: form.duration.trim()
        ? `${form.frequency.trim()} x ${form.duration.trim()}`
        : form.frequency.trim(),
      allergyAlert: Boolean(conflict),
    });
  }

  return (
    <Dialog
      title="New prescription"
      description="Allergy context is checked against the patient's recorded allergies."
      onClose={onClose}
    >
      <div className="form-grid">
        <TextField
          id="rx-name"
          label="Drug"
          placeholder="e.g. Amoxicillin"
          error={errors.name}
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
        <TextField
          id="rx-dose"
          label="Dose"
          placeholder="500 mg"
          error={errors.dose}
          value={form.dose}
          onChange={(e) => setForm((f) => ({ ...f, dose: e.target.value }))}
        />
        <SelectField
          id="rx-route"
          label="Route"
          value={form.route}
          onChange={(e) => setForm((f) => ({ ...f, route: e.target.value }))}
        >
          {ROUTES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </SelectField>
        <SelectField
          id="rx-freq"
          label="Frequency"
          value={form.frequency}
          onChange={(e) => setForm((f) => ({ ...f, frequency: e.target.value }))}
        >
          {FREQ_PRESETS.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </SelectField>
        <TextField
          id="rx-duration"
          label="Duration"
          placeholder="e.g. 5 days"
          value={form.duration}
          onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
        />
      </div>

      {conflict ? (
        <Alert
          tone={conflict.severity === "severe" ? "critical" : "warning"}
          title="Allergy interaction detected"
        >
          <div className="stack" style={{ gap: 10 }}>
            <span className="row" style={{ gap: 8, flexWrap: "wrap" }}>
              <InteractionSeverityBadge
                severity={conflictSeverity}
                label={`vs ${conflict.substance}`}
              />
              <span>
                Recorded <strong>{conflict.severity}</strong> allergy to{" "}
                {conflict.substance}
                {conflict.reaction ? ` (${conflict.reaction})` : ""}.
              </span>
            </span>
            <CheckboxField
              id="rx-override"
              label="Override allergy alert"
              description="Required to save. The override is recorded in the audit trail."
              checked={override}
              onChange={(e) => setOverride(e.target.checked)}
            />
          </div>
        </Alert>
      ) : null}

      <div className="dialog-actions">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={blocked}>
          {blocked ? "Override required" : "Prescribe"}
        </Button>
      </div>
    </Dialog>
  );
}
