# Hospital OS — Global Role Registry (RBAC)

Every actor named in any of the 443 workflows resolves to exactly one role here. Seeded from the domain actor lists; grows only when a workflow introduces a genuinely new actor.

**Rule:** a workflow never invents a role. It either references one of these, or adds one here first.

---

## A. External / patient-side

| ID | Role | Notes |
|---|---|---|
| `PATIENT` | Patient | Self-service portal, app, kiosk. Scope always `SELF`. |
| `CARETAKER` | Attendant / Caretaker | Delegated access to a patient record; consent-gated. |
| `REFERRING_DOCTOR` | External referring physician | **`TENANT` scope.** Can issue a referral and track its status. Nothing else. |
| `CORPORATE_HR` | Corporate client contact | **`TENANT` scope.** Covers HR Rep, Corporate Health Coordinator, Corporate Administrator, Occupational Health Officer. Approves employee authorisations. **No clinical access, ever.** |
| `TPA_AGENT` | TPA / Insurer representative | External claims access; heavily scoped. |
| `VENDOR` | Supplier / vendor portal user | Purchase orders, invoices, deliveries. |

## B. Front office & patient access

| ID | Role | Primary domain |
|---|---|---|
| `RECEPTIONIST` | Receptionist | D01 |
| `APPOINTMENT_DESK` | Appointment desk / scheduler | D01 |
| `CALL_CENTRE_AGENT` | Contact centre agent — **voice and chat** | D01 — **`ORG` scope** (books across all branches). Covers source's "Live Customer Support Agent". |
| `CALL_CENTRE_SUPERVISOR` | Contact centre supervisor | D01 — QA, monitoring, agent performance. `ORG` scope. Covers source's "Customer Support Supervisor". |
| `REGISTRATION_CLERK` | Registration clerk | D01 |
| `HELP_DESK` | Help desk / enquiry | D01, D10 |
| `REFERRAL_COORDINATOR` | Referral coordinator | D01 — validation, expiry override authority, coordinator dashboard. `ORG` scope. |
| `CORPORATE_RELATIONSHIP_MANAGER` | Corporate relationship manager | D01, D08 — hospital-side owner of corporate accounts. `ORG` scope. |
| `DEPARTMENT_COORDINATOR` | Department coordinator | D01, D02 — queue & workload for one department. Always `DEPT` scope. |
| `TELEHEALTH_COORDINATOR` | Telehealth coordinator | D01 — teleconsult scheduling, waiting-room oversight, technical support. `ORG` scope. Covers "Telemedicine Support Team". |
| `DISPATCH_COORDINATOR` | Dispatch / home-care coordinator | D01, D03, D10 — mobile workforce assignment, routing, override authority. `ORG` scope. Covers "Home Care Coordinator". |

## C. Clinical

| ID | Role | Primary domain |
|---|---|---|
| `DOCTOR` | Consultant / attending physician | D02–D06 |
| `JUNIOR_DOCTOR` | Resident / RMO | D03, D04 |
| `SURGEON` | Surgeon | D05 |
| `ANAESTHETIST` | Anaesthetist | D05 |
| `INTENSIVIST` | Intensivist | D05 |
| `OT_COORDINATOR` | Operating theatre coordinator | D05 — owns the theatre list, `A` on list changes. `DEPT` scope. |
| `NURSE` | Staff nurse | D02–D05 |
| `NURSE_INCHARGE` | Ward / shift in-charge | D04 |
| `MATRON` | Nursing superintendent | D04, D11 |
| `INFECTION_CONTROL_NURSE` | Infection control nurse | D04 — **`ORG` scope**, infection does not respect ward boundaries. Can mandate and clear isolation. |
| `DISCHARGE_COORDINATOR` | Discharge coordinator | D04 — owns discharge blockers, chases and escalates. `DEPT` scope. |
| `PARAMEDIC` | Paramedic / EMT | D03 |
| `TRIAGE_NURSE` | Triage nurse | D03 |

## D. Diagnostics & therapeutics

| ID | Role | Primary domain |
|---|---|---|
| `LAB_TECHNICIAN` | Lab technician | D06 |
| `PATHOLOGIST` | Pathologist | D06 |
| `RADIOLOGIST` | Radiologist | D06 |
| `RADIOGRAPHER` | Radiographer / imaging tech | D06 |
| `PHYSIOTHERAPIST` | Physiotherapist | D06 |
| `SAMPLE_COLLECTOR` | Phlebotomist / sample collector | D06 |

## E. Pharmacy

| ID | Role | Primary domain |
|---|---|---|
| `PHARMACIST` | Dispensing pharmacist | D07 |
| `CLINICAL_PHARMACIST` | Clinical pharmacist | D07 |
| `PHARMACY_STOREKEEPER` | Pharmacy store keeper | D07, D09 |

## F. Finance & revenue cycle

| ID | Role | Primary domain |
|---|---|---|
| `BILLING_EXECUTIVE` | Billing executive | D08 |
| `CASHIER` | Cashier | D08 |
| `INSURANCE_DESK` | Insurance / TPA desk | D08 |
| `CLAIMS_EXECUTIVE` | Claims / RCM executive | D08 |
| `CODING_SPECIALIST` | Medical coder / CDI | D08 |
| `BILLING_MANAGER` | Billing manager | D08 |
| `FINANCE_CONTROLLER` | Finance controller / CFO | D08, D11 |

## G. Supply chain

| ID | Role | Primary domain |
|---|---|---|
| `STORE_MANAGER` | Central store manager | D09 |
| `PROCUREMENT_OFFICER` | Procurement officer | D09 |
| `BIOMEDICAL_ENGINEER` | Biomedical engineer | D09, D10 |
| `RECEIVING_CLERK` | Goods receiving clerk | D09 |

## H. Support & ancillary

| ID | Role | Primary domain |
|---|---|---|
| `HOUSEKEEPING_SUPERVISOR` | Housekeeping supervisor | D10 |
| `DIETICIAN` | Dietician / nutritionist | D10 |
| `AMBULANCE_COORDINATOR` | Ambulance / fleet / transport coordinator | D03, D10 — also covers "Fleet Coordinator" |
| `SECURITY_OFFICER` | Security officer | D10 |
| `MORTUARY_ATTENDANT` | Mortuary attendant | D10 |
| `MAINTENANCE_TECH` | Facility maintenance technician | D10 |
| `LAUNDRY_SUPERVISOR` | Linen / laundry supervisor | D10 |
| `MEDICAL_RECORDS_OFFICER` | Medical records officer (MRD) | D10, D11 |

## I. Administration & governance

| ID | Role | Primary domain |
|---|---|---|
| `HOSPITAL_ADMINISTRATOR` | Hospital administrator | D11 |
| `MEDICAL_SUPERINTENDENT` | Medical superintendent | D11 |
| `QUALITY_MANAGER` | Quality / NABH coordinator | D11 |
| `COMPLIANCE_OFFICER` | Compliance & legal officer | D11 |
| `HR_MANAGER` | HR manager | D11 |
| `IT_ADMINISTRATOR` | IT administrator | D11 |
| `DATA_PROTECTION_OFFICER` | DPO / privacy officer | D11 |
| `EXECUTIVE` | CXO / management | D11 |
| `AUDITOR` | Internal / external auditor | D11 |

## J. Non-human

| ID | Role | Notes |
|---|---|---|
| `SYSTEM` | Automated system action (bot, scheduler, rules engine) | No UI. Gets `X` execute; **never `A` approve or `D` delete**. May need `SYSTEM:<service>` granularity from D06. |

---

## Role count: 65 · in play so far: 59 (WF-001 – WF-125)

## Design notes

- **Role vs. designation.** These are *permission* roles, not HR job titles. One person can hold several (`DOCTOR` + `MEDICAL_SUPERINTENDENT`). The UI must support role-switching, not force one login per role.
- **Scope does the heavy lifting.** `NURSE` in an ICU and `NURSE` in OPD are the same role with different `DEPT` scope. Resist creating `ICU_NURSE`.
- **Emergency override is a modifier, not a role.** ER workflows grant temporary elevated scope (break-glass) with mandatory audit — model it as a flag on the session, not a separate role.
