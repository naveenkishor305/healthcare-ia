import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button, CheckboxField, Panel, PanelBody, SelectField, TextField } from "../../design-system";
import { BLOOD_GROUPS } from "./constants";
import { hasPermission } from "../../data/roles";
import { useSession } from "../../state/SessionContext";
import { usePatients } from "../../state/PatientsContext";
import { useToast } from "../../state/ToastContext";
import type { PatientDraft } from "../../types/patient";
import {
  calculateAge,
  fullName,
} from "../../utils/format";
import {
  required,
  validDate,
  validEmail,
  validPhone,
  validPostalCode,
  type ValidationErrors,
} from "../../utils/validation";

const EMPTY_DRAFT: PatientDraft = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  gender: "",
  bloodGroup: "",
  phone: "",
  email: "",
  addressLine1: "",
  city: "",
  state: "",
  postalCode: "",
  emergencyContactName: "",
  emergencyContactRelationship: "",
  emergencyContactPhone: "",
  nationalId: "",
  occupation: "",
  maritalStatus: "single",
};

function validate(draft: PatientDraft): ValidationErrors {
  const errors: ValidationErrors = {};
  const firstNameError = required(draft.firstName, "First name");
  if (firstNameError) errors.firstName = firstNameError;
  const lastNameError = required(draft.lastName, "Last name");
  if (lastNameError) errors.lastName = lastNameError;

  const dobError = validDate(draft.dateOfBirth, "Date of birth");
  if (dobError) errors.dateOfBirth = dobError;

  if (!draft.gender) errors.gender = "Select a gender.";

  const phoneError = validPhone(draft.phone);
  if (phoneError) errors.phone = phoneError;

  const emailError = validEmail(draft.email);
  if (emailError) errors.email = emailError;

  const addressError = required(draft.addressLine1, "Address");
  if (addressError) errors.addressLine1 = addressError;
  const cityError = required(draft.city, "City");
  if (cityError) errors.city = cityError;
  const stateError = required(draft.state, "State");
  if (stateError) errors.state = stateError;

  const ecNameError = required(draft.emergencyContactName, "Emergency contact name");
  if (ecNameError) errors.emergencyContactName = ecNameError;
  const ecRelError = required(
    draft.emergencyContactRelationship,
    "Relationship",
  );
  if (ecRelError) errors.emergencyContactRelationship = ecRelError;
  const ecPhoneError = validPhone(draft.emergencyContactPhone);
  if (ecPhoneError) errors.emergencyContactPhone = ecPhoneError;

  const postalError = validPostalCode(draft.postalCode);
  if (postalError) errors.postalCode = postalError;

  return errors;
}

export function RegisterPatientPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { role } = useSession();
  const { registerPatient, patients } = usePatients();
  const [draft, setDraft] = useState<PatientDraft>(EMPTY_DRAFT);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [notDuplicateConfirmed, setNotDuplicateConfirmed] = useState(false);

  /** WF-28 Duplicate Patient Detection: phone match OR name + DOB match. */
  const potentialDuplicates = useMemo(() => {
    const phone = draft.phone.replace(/\s/g, "");
    const name = `${draft.firstName.trim()} ${draft.lastName.trim()}`.toLowerCase();
    if (!phone && name.length < 4) return [];
    return patients.filter((p) => {
      const phoneMatch =
        phone.length >= 6 && p.phone.replace(/\s/g, "") === phone;
      const nameDobMatch =
        name.length >= 4 &&
        fullName(p).toLowerCase() === name &&
        draft.dateOfBirth !== "" &&
        p.dateOfBirth === draft.dateOfBirth;
      return phoneMatch || nameDobMatch;
    });
  }, [draft.firstName, draft.lastName, draft.phone, draft.dateOfBirth, patients]);

  const duplicateGate = potentialDuplicates.length > 0 && !notDuplicateConfirmed;

  function setField<K extends keyof PatientDraft>(key: K, value: PatientDraft[K]) {
    setDraft((d) => {
      const next = { ...d, [key]: value };
      if (submitted) setErrors(validate(next));
      return next;
    });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validate(draft);
    setErrors(validation);
    setSubmitted(true);

    if (Object.keys(validation).length > 0) return;
    if (duplicateGate) return;

    const created = registerPatient({
      ...draft,
      gender: draft.gender as PatientDraft["gender"],
      bloodGroup: draft.bloodGroup as PatientDraft["bloodGroup"],
    });
    showToast(`Patient ${created.mrn} registered.`);
    navigate(`/app/patients/${created.mrn}`, { replace: true });
  }

  const canRegister = hasPermission(role ?? "receptionist", "patients.register");

  if (!canRegister) {
    navigate("/app/patients", { replace: true });
    return null;
  }

  const agePreview =
    draft.dateOfBirth && !Number.isNaN(new Date(draft.dateOfBirth).getTime())
      ? calculateAge(draft.dateOfBirth)
      : null;

  return (
    <div className="app-page" style={{ maxWidth: 860 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Register patient</h1>
          <p className="page-subtitle">
            Create a new master patient index record. Fields marked required
            must be completed before the record can be saved.
          </p>
        </div>
      </div>

      {potentialDuplicates.length > 0 ? (
        <div style={{ marginBottom: 16 }}>
          <Alert tone="warning" title={`${potentialDuplicates.length} potential duplicate${potentialDuplicates.length > 1 ? "s" : ""} found`}>
            <div className="stack" style={{ gap: 8 }}>
              {potentialDuplicates.slice(0, 4).map((p) => (
                <span key={p.mrn} className="row" style={{ gap: 8, flexWrap: "wrap" }}>
                  <Link to={`/app/patients/${p.mrn}`} className="cell-strong cell-link">
                    {fullName(p)}
                  </Link>
                  <span className="mono-num text-xs text-[color:var(--ink-tertiary)]">{p.mrn}</span>
                  <span className="text-xs text-[color:var(--ink-tertiary)]">
                    {p.phone} · DOB {p.dateOfBirth}
                  </span>
                </span>
              ))}
              <CheckboxField
                id="dup-confirm"
                label="I have reviewed the matches above and confirm this is a new patient"
                checked={notDuplicateConfirmed}
                onChange={(e) => setNotDuplicateConfirmed(e.target.checked)}
              />
            </div>
          </Alert>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="stack">
        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>Identity</p>
            <div className="form-grid">
              <TextField
                id="reg-first-name"
                label="First name"
                required
                error={errors.firstName}
                value={draft.firstName}
                onChange={(e) => setField("firstName", e.target.value)}
                autoComplete="given-name"
              />
              <TextField
                id="reg-last-name"
                label="Last name"
                required
                error={errors.lastName}
                value={draft.lastName}
                onChange={(e) => setField("lastName", e.target.value)}
                autoComplete="family-name"
              />
              <TextField
                id="reg-dob"
                label="Date of birth"
                description={agePreview !== null ? `Age: ${agePreview}` : undefined}
                required
                type="date"
                max={new Date().toISOString().slice(0, 10)}
                error={errors.dateOfBirth}
                value={draft.dateOfBirth}
                onChange={(e) => setField("dateOfBirth", e.target.value)}
              />
              <SelectField
                id="reg-gender"
                label="Gender"
                required
                error={errors.gender}
                value={draft.gender}
                onChange={(e) => setField("gender", e.target.value as PatientDraft["gender"])}
              >
                <option value="">Select…</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </SelectField>
              <TextField
                id="reg-national-id"
                label="Government ID (Aadhaar / passport)"
                description="Stored masked in this prototype; enter only the last four digits."
                value={draft.nationalId}
                maxLength={4}
                onChange={(e) =>
                  setField("nationalId", e.target.value.replace(/\D/g, "").slice(0, 4))
                }
                placeholder="4821"
              />
              <SelectField
                id="reg-marital"
                label="Marital status"
                value={draft.maritalStatus}
                onChange={(e) =>
                  setField("maritalStatus", e.target.value as PatientDraft["maritalStatus"])
                }
              >
                <option value="single">Single</option>
                <option value="married">Married</option>
                <option value="other">Other</option>
              </SelectField>
              <TextField
                id="reg-occupation"
                label="Occupation"
                value={draft.occupation}
                onChange={(e) => setField("occupation", e.target.value)}
              />
            </div>
          </PanelBody>
        </Panel>

        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>Contact</p>
            <div className="form-grid">
              <TextField
                id="reg-phone"
                label="Phone"
                required
                type="tel"
                error={errors.phone}
                value={draft.phone}
                onChange={(e) => setField("phone", e.target.value)}
                placeholder="+91 98200 41123"
                autoComplete="tel"
              />
              <TextField
                id="reg-email"
                label="Email"
                type="email"
                error={errors.email}
                value={draft.email}
                onChange={(e) => setField("email", e.target.value)}
                autoComplete="email"
              />
              <div className="span-full">
                <TextField
                  id="reg-address"
                  label="Address"
                  required
                  error={errors.addressLine1}
                  value={draft.addressLine1}
                  onChange={(e) => setField("addressLine1", e.target.value)}
                  autoComplete="street-address"
                />
              </div>
              <TextField
                id="reg-city"
                label="City"
                required
                error={errors.city}
                value={draft.city}
                onChange={(e) => setField("city", e.target.value)}
              />
              <TextField
                id="reg-state"
                label="State"
                required
                error={errors.state}
                value={draft.state}
                onChange={(e) => setField("state", e.target.value)}
              />
              <TextField
                id="reg-postal"
                label="Postal code"
                error={errors.postalCode}
                value={draft.postalCode}
                onChange={(e) => setField("postalCode", e.target.value)}
                inputMode="numeric"
              />
            </div>
          </PanelBody>
        </Panel>

        <Panel elevation="flat">
          <PanelBody>
            <p className="section-label" style={{ marginTop: 0 }}>Medical &amp; emergency</p>
            <div className="form-grid">
              <SelectField
                id="reg-blood"
                label="Blood group"
                description="Can be recorded later if unknown at registration."
                value={draft.bloodGroup}
                onChange={(e) => setField("bloodGroup", e.target.value as PatientDraft["bloodGroup"])}
              >
                <option value="">Unknown</option>
                {BLOOD_GROUPS.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </SelectField>
              <div aria-hidden="true" />
              <TextField
                id="reg-ec-name"
                label="Emergency contact name"
                required
                error={errors.emergencyContactName}
                value={draft.emergencyContactName}
                onChange={(e) => setField("emergencyContactName", e.target.value)}
              />
              <TextField
                id="reg-ec-rel"
                label="Relationship"
                required
                error={errors.emergencyContactRelationship}
                value={draft.emergencyContactRelationship}
                onChange={(e) => setField("emergencyContactRelationship", e.target.value)}
                placeholder="Spouse, parent, sibling…"
              />
              <div className="span-full">
                <TextField
                  id="reg-ec-phone"
                  label="Emergency contact phone"
                  required
                  type="tel"
                  error={errors.emergencyContactPhone}
                  value={draft.emergencyContactPhone}
                  onChange={(e) => setField("emergencyContactPhone", e.target.value)}
                  placeholder="+91 …"
                />
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <Alert tone="warning" title="Verify before saving">
                Duplicate records are a patient-safety risk. Confirm the
                patient does not already exist by searching the patient list
                first.
              </Alert>
            </div>
          </PanelBody>
        </Panel>

        <div className="dialog-actions">
          <Button variant="secondary" type="button" onClick={() => navigate("/app/patients")}>
            Cancel
          </Button>
          <Button type="submit" disabled={duplicateGate}>
            {duplicateGate ? "Resolve duplicates to continue" : "Register patient"}
          </Button>
        </div>
      </form>
    </div>
  );
}
