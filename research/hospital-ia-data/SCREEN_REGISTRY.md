# Hospital OS — Global Screen & Surface Registry

> **Generated file.** Run `03_Tools/build_dataset.py` then `03_Tools/build_registry.py`.
> Edit the workflow notes (for structure) or `01_Registries/screen_purpose.json` (for purpose lines).
> Everything between the MANUAL markers at the foot of this file is hand-written and preserved.

**Every screen in the product is listed here.** Each entry carries what the screen is for, which workflows use it, who may do what on it, and the states it can be in.

---

## 1 · Running totals

| | Count |
|---|---|
| Workflows mapped | 164 / 443 |
| **Distinct screens** | **117** |
| Screen uses | 868 |
| **Reuse ratio** | **7.42** |
| Conversational surfaces | 9 |
| Roles in play | 59 |
| Services | 30 |

| Module | Screens |
|---|---|
| `M00` Platform (shared) | 49 |
| `M01` Patient Access | 30 |
| `M02` Outpatient (OPD) | 1 |
| `M03` Emergency (ER) | 4 |
| `M04` Inpatient (IPD) | 4 |
| `M05` Surgical & Critical Care | 9 |
| `M06` Diagnostics & Therapeutics | 2 |
| `M08` Revenue Cycle | 6 |
| `M09` Supply Chain | 1 |
| `M11` Administration & Governance | 11 |
| | **117 total** |

---

## 2 · Master index — all screens

| ID | Screen | Module | First defined | Uses |
|---|---|---|---|---|
| [`SCR-ADM-001`](#scr-adm-001) | Provider Schedule Configuration | `M11` | WF-001 | 5 |
| [`SCR-ADM-002`](#scr-adm-002) | IVR and Call Routing Configuration | `M11` | WF-003 | 1 |
| [`SCR-ADM-003`](#scr-adm-003) | Chatbot Flow and Template Configuration | `M11` | WF-004 | 1 |
| [`SCR-ADM-004`](#scr-adm-004) | Kiosk Fleet Management | `M11` | WF-006 | 1 |
| [`SCR-ADM-010`](#scr-adm-010) | Corporate Contract Management | `M11` | WF-008 | 1 |
| [`SCR-ADM-012`](#scr-adm-012) | Service Area Configuration | `M11` | WF-010 | 1 |
| [`SCR-ADM-020`](#scr-adm-020) | Holiday and Calendar Configuration | `M11` | WF-019 | 1 |
| [`SCR-ADM-021`](#scr-adm-021) | Leave Conflict Resolution | `M11` | WF-020 | 1 |
| [`SCR-ADM-022`](#scr-adm-022) | Priority and Reserved Capacity Configuration | `M11` | WF-021 | 2 |
| [`SCR-ADM-030`](#scr-adm-030) | Identity Matching Configuration | `M11` | WF-028 | 1 |
| [`SCR-ADM-040`](#scr-adm-040) | Clinical Decision Support Configuration | `M11` | WF-042 | 13 |
| [`SCR-BIL-001`](#scr-bil-001) | Payment Checkout | `M08` | WF-001 | 9 |
| [`SCR-BIL-002`](#scr-bil-002) | Charge Summary and Receipt | `M08` | WF-002 | 16 |
| [`SCR-BIL-003`](#scr-bil-003) | Payment Link Generation and Status | `M08` | WF-003 | 2 |
| [`SCR-BIL-010`](#scr-bil-010) | Insurance Authorisation Check | `M08` | WF-007 | 7 |
| [`SCR-BIL-011`](#scr-bil-011) | Corporate Authorisation Request and Status | `M08` | WF-008 | 1 |
| [`SCR-BIL-020`](#scr-bil-020) | Refund and Billing Adjustment | `M08` | WF-011 | 4 |
| [`SCR-DX-001`](#scr-dx-001) | Laboratory Workflow | `M06` | WF-147 | 6 |
| [`SCR-DX-002`](#scr-dx-002) | Imaging Workflow | `M06` | WF-147 | 3 |
| [`SCR-ER-001`](#scr-er-001) | Emergency Arrival and Registration | `M03` | WF-056 | 4 |
| [`SCR-ER-002`](#scr-er-002) | Triage | `M03` | WF-058 | 4 |
| [`SCR-ER-003`](#scr-er-003) | Emergency Activation | `M03` | WF-058 | 6 |
| [`SCR-ER-004`](#scr-er-004) | Emergency Disposition | `M03` | WF-075 | 4 |
| [`SCR-ICU-001`](#scr-icu-001) | Ventilation Management | `M05` | WF-132 | 1 |
| [`SCR-ICU-002`](#scr-icu-002) | Haemodynamic and Organ Support | `M05` | WF-132 | 4 |
| [`SCR-IPD-001`](#scr-ipd-001) | Admission and Ward Check-in | `M04` | WF-083 | 2 |
| [`SCR-IPD-002`](#scr-ipd-002) | Ward Round | `M04` | WF-087 | 7 |
| [`SCR-IPD-003`](#scr-ipd-003) | Temporary Leave and Pass | `M04` | WF-106 | 1 |
| [`SCR-IPD-004`](#scr-ipd-004) | Discharge Planning | `M04` | WF-107 | 4 |
| [`SCR-OPD-001`](#scr-opd-001) | Patient Check-in | `M02` | WF-031 | 5 |
| [`SCR-OT-001`](#scr-ot-001) | Surgical Planning | `M05` | WF-114 | 3 |
| [`SCR-OT-002`](#scr-ot-002) | OT Scheduling | `M05` | WF-115 | 2 |
| [`SCR-OT-003`](#scr-ot-003) | Theatre Readiness and Turnover | `M05` | WF-119 | 3 |
| [`SCR-OT-004`](#scr-ot-004) | Surgical Safety Checklist | `M05` | WF-121 | 2 |
| [`SCR-OT-005`](#scr-ot-005) | Anaesthesia Record | `M05` | WF-121 | 2 |
| [`SCR-OT-006`](#scr-ot-006) | Intraoperative Record | `M05` | WF-121 | 2 |
| [`SCR-OT-007`](#scr-ot-007) | Post-Anaesthesia Recovery | `M05` | WF-126 | 3 |
| [`SCR-PA-001`](#scr-pa-001) | Service Discovery | `M01` | WF-001 | 2 |
| [`SCR-PA-002`](#scr-pa-002) | Search and Filter | `M01` | WF-001 | 3 |
| [`SCR-PA-003`](#scr-pa-003) | Doctor Results List | `M01` | WF-001 | 3 |
| [`SCR-PA-004`](#scr-pa-004) | Doctor Profile | `M01` | WF-001 | 4 |
| [`SCR-PA-005`](#scr-pa-005) | Slot Calendar | `M01` | WF-001 | 17 |
| [`SCR-PA-006`](#scr-pa-006) | Patient Details Form | `M01` | WF-001 | 12 |
| [`SCR-PA-007`](#scr-pa-007) | Document Upload | `M01` | WF-001 | 8 |
| [`SCR-PA-008`](#scr-pa-008) | Booking Review | `M01` | WF-001 | 3 |
| [`SCR-PA-009`](#scr-pa-009) | Booking Confirmation | `M01` | WF-001 | 10 |
| [`SCR-PA-010`](#scr-pa-010) | My Appointments | `M01` | WF-001 | 4 |
| [`SCR-PA-011`](#scr-pa-011) | Appointment Modification | `M01` | WF-011 | 9 |
| [`SCR-PA-012`](#scr-pa-012) | Waitlist Management | `M01` | WF-015 | 4 |
| [`SCR-PA-013`](#scr-pa-013) | Follow-up Recommendation | `M01` | WF-015 | 8 |
| [`SCR-PA-014`](#scr-pa-014) | Follow-up Compliance Tracker | `M01` | WF-015 | 4 |
| [`SCR-PA-020`](#scr-pa-020) | Appointment and Capacity Dashboard | `M01` | WF-001 | 14 |
| [`SCR-PA-021`](#scr-pa-021) | Doctor Calendar View | `M01` | WF-001 | 11 |
| [`SCR-PA-030`](#scr-pa-030) | Walk-in Registration Console | `M01` | WF-002 | 1 |
| [`SCR-PA-040`](#scr-pa-040) | Contact Centre Console | `M01` | WF-003 | 2 |
| [`SCR-PA-041`](#scr-pa-041) | Call Log and Disposition | `M01` | WF-003 | 1 |
| [`SCR-PA-061`](#scr-pa-061) | Digital Appointment Pass | `M01` | WF-005 | 4 |
| [`SCR-PA-080`](#scr-pa-080) | Referral Intake and Validation | `M01` | WF-007 | 3 |
| [`SCR-PA-081`](#scr-pa-081) | Referral Coordinator Dashboard | `M01` | WF-007 | 1 |
| [`SCR-PA-082`](#scr-pa-082) | Referral Status Tracker | `M01` | WF-007 | 2 |
| [`SCR-PA-090`](#scr-pa-090) | Corporate Eligibility Check | `M01` | WF-008 | 1 |
| [`SCR-PA-092`](#scr-pa-092) | HR Corporate Dashboard | `M01` | WF-008 | 1 |
| [`SCR-PA-100`](#scr-pa-100) | Teleconsult Eligibility Check | `M01` | WF-009 | 1 |
| [`SCR-PA-101`](#scr-pa-101) | Device and Network Pre-check | `M01` | WF-009 | 1 |
| [`SCR-PA-102`](#scr-pa-102) | Virtual Waiting Room | `M01` | WF-009 | 1 |
| [`SCR-PA-103`](#scr-pa-103) | Teleconsult Session | `M01` | WF-009 | 1 |
| [`SCR-PA-110`](#scr-pa-110) | Home Visit Request and Location Validation | `M01` | WF-010 | 1 |
| [`SCR-PLT-001`](#scr-plt-001) | Login / OTP Authentication | `M00` | WF-001 | 5 |
| [`SCR-PLT-002`](#scr-plt-002) | Patient Registration | `M00` | WF-001 | 11 |
| [`SCR-PLT-010`](#scr-plt-010) | Duplicate Patient Resolution | `M00` | WF-001 | 11 |
| [`SCR-PLT-011`](#scr-plt-011) | Patient Search | `M00` | WF-002 | 13 |
| [`SCR-PLT-012`](#scr-plt-012) | Identity Verification Challenge | `M00` | WF-003 | 9 |
| [`SCR-PLT-013`](#scr-plt-013) | Conversation Transcript Viewer | `M00` | WF-004 | 1 |
| [`SCR-PLT-020`](#scr-plt-020) | Notification Delivery Log | `M00` | WF-001 | 31 |
| [`SCR-PLT-030`](#scr-plt-030) | Audit Log Viewer | `M00` | WF-001 | 40 |
| [`SCR-PLT-040`](#scr-plt-040) | Channel Performance Dashboard | `M00` | WF-003 | 2 |
| [`SCR-PLT-050`](#scr-plt-050) | Account and Privacy Settings | `M00` | WF-005 | 2 |
| [`SCR-PLT-060`](#scr-plt-060) | Clinical Document Viewer | `M00` | WF-007 | 9 |
| [`SCR-PLT-070`](#scr-plt-070) | Digital Consent | `M00` | WF-009 | 26 |
| [`SCR-PLT-080`](#scr-plt-080) | Approval Request and Decision | `M00` | WF-001 | 13 |
| [`SCR-PLT-090`](#scr-plt-090) | Dispatch and Assignment Console | `M00` | WF-010 | 1 |
| [`SCR-PLT-091`](#scr-plt-091) | Field Worker App | `M00` | WF-010 | 2 |
| [`SCR-PLT-092`](#scr-plt-092) | Visit Tracking | `M00` | WF-010 | 2 |
| [`SCR-PLT-100`](#scr-plt-100) | Token and Queue Entry | `M00` | WF-002 | 9 |
| [`SCR-PLT-101`](#scr-plt-101) | Queue Display Board | `M00` | WF-002 | 4 |
| [`SCR-PLT-102`](#scr-plt-102) | Queue Management Console | `M00` | WF-034 | 11 |
| [`SCR-PLT-110`](#scr-plt-110) | Patient Home Dashboard | `M00` | WF-005 | 3 |
| [`SCR-PLT-120`](#scr-plt-120) | Shared Terminal Session Shell | `M00` | WF-006 | 2 |
| [`SCR-PLT-130`](#scr-plt-130) | Restricted Record Access | `M00` | WF-025 | 2 |
| [`SCR-PLT-140`](#scr-plt-140) | Vitals Recording | `M00` | WF-037 | 24 |
| [`SCR-PLT-141`](#scr-plt-141) | Allergy and Adverse Reaction | `M00` | WF-037 | 22 |
| [`SCR-PLT-142`](#scr-plt-142) | Medication Reconciliation | `M00` | WF-037 | 12 |
| [`SCR-PLT-143`](#scr-plt-143) | Clinical Assessment | `M00` | WF-037 | 24 |
| [`SCR-PLT-150`](#scr-plt-150) | Clinical Note | `M00` | WF-042 | 23 |
| [`SCR-PLT-151`](#scr-plt-151) | Diagnosis and Problem List | `M00` | WF-042 | 17 |
| [`SCR-PLT-160`](#scr-plt-160) | Order Entry | `M00` | WF-047 | 32 |
| [`SCR-PLT-161`](#scr-plt-161) | Prescription | `M00` | WF-047 | 29 |
| [`SCR-PLT-162`](#scr-plt-162) | Patient Instructions and Education | `M00` | WF-050 | 10 |
| [`SCR-PLT-163`](#scr-plt-163) | Referral Creation | `M00` | WF-051 | 12 |
| [`SCR-PLT-164`](#scr-plt-164) | Blood Product Request and Transfusion | `M00` | WF-070 | 4 |
| [`SCR-PLT-165`](#scr-plt-165) | Implant and Device Registry | `M00` | WF-121 | 3 |
| [`SCR-PLT-166`](#scr-plt-166) | Specimen Management | `M00` | WF-121 | 8 |
| [`SCR-PLT-167`](#scr-plt-167) | Result Review and Acknowledgement | `M00` | WF-148 | 11 |
| [`SCR-PLT-168`](#scr-plt-168) | Chemotherapy and High-Risk Protocol Therapy | `M00` | WF-159 | 3 |
| [`SCR-PLT-170`](#scr-plt-170) | Bed and Area Management | `M00` | WF-075 | 15 |
| [`SCR-PLT-171`](#scr-plt-171) | Patient Transfer and Handover | `M00` | WF-076 | 21 |
| [`SCR-PLT-180`](#scr-plt-180) | Death Documentation and Certification | `M00` | WF-080 | 4 |
| [`SCR-PLT-181`](#scr-plt-181) | Encounter Closure | `M00` | WF-054 | 10 |
| [`SCR-PLT-190`](#scr-plt-190) | Clinical Workspace | `M00` | WF-042 | 13 |
| [`SCR-PLT-191`](#scr-plt-191) | Care Plan | `M00` | WF-087 | 16 |
| [`SCR-PLT-192`](#scr-plt-192) | Nursing Care and Task Management | `M00` | WF-087 | 15 |
| [`SCR-PLT-193`](#scr-plt-193) | Medication Administration Record | `M00` | WF-087 | 11 |
| [`SCR-PLT-200`](#scr-plt-200) | Safety Risk and Incident Management | `M00` | WF-101 | 15 |
| [`SCR-PLT-201`](#scr-plt-201) | Infection Prevention and Isolation | `M00` | WF-101 | 4 |
| [`SCR-PLT-210`](#scr-plt-210) | Goals of Care and Family Communication | `M00` | WF-127 | 6 |
| [`SCR-PLT-211`](#scr-plt-211) | Care Pathway and Longitudinal Management | `M00` | WF-150 | 8 |
| [`SCR-SCM-001`](#scr-scm-001) | Equipment and Supply Reservation | `M09` | WF-010 | 15 |

---

## 3 · Most-reused screens

The health metric of this IA. High reuse means the product is one system, not eleven.

| ID | Screen | Module | Uses |
|---|---|---|---|
| `SCR-PLT-030` | Audit Log Viewer | `M00` | **40** |
| `SCR-PLT-160` | Order Entry | `M00` | **32** |
| `SCR-PLT-020` | Notification Delivery Log | `M00` | **31** |
| `SCR-PLT-161` | Prescription | `M00` | **29** |
| `SCR-PLT-070` | Digital Consent | `M00` | **26** |
| `SCR-PLT-140` | Vitals Recording | `M00` | **24** |
| `SCR-PLT-143` | Clinical Assessment | `M00` | **24** |
| `SCR-PLT-150` | Clinical Note | `M00` | **23** |
| `SCR-PLT-141` | Allergy and Adverse Reaction | `M00` | **22** |
| `SCR-PLT-171` | Patient Transfer and Handover | `M00` | **21** |
| `SCR-PA-005` | Slot Calendar | `M01` | **17** |
| `SCR-PLT-151` | Diagnosis and Problem List | `M00` | **17** |
| `SCR-BIL-002` | Charge Summary and Receipt | `M08` | **16** |
| `SCR-PLT-191` | Care Plan | `M00` | **16** |
| `SCR-PLT-170` | Bed and Area Management | `M00` | **15** |

---

## 4 · Screen detail by module

## `M00` · Platform (shared)  ·  49 screens

<a id="scr-plt-001"></a>
### `SCR-PLT-001` · Login / OTP Authentication

**Module** `M00` · **First defined** WF-001 · **Uses** 5 · **Roles** 6

Authenticates a person into the product by OTP or credential, across patient app, staff web and kiosk.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `X` | SELF |
| `DOCTOR` | `V` `X` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `X` | SELF |
| `IT_ADMINISTRATOR` | `V` `X` `S` | ORG |
| `PATIENT` | `V` `X` | SELF |
| `RECEPTIONIST` | `V` `X` | SELF |

**Key content** — Mobile or email · OTP

**Actions** — Request OTP · Resend · Verify · Social login

**States** — OTP expired · Attempts exceeded · Rate limited

**Used by** — WF-001, WF-005, WF-006, WF-009, WF-010

<a id="scr-plt-002"></a>
### `SCR-PLT-002` · Patient Registration

**Module** `M00` · **First defined** WF-001 · **Uses** 11 · **Roles** 10

Creates the patient record — the single identity every other screen hangs off.

> Registration is one screen with channel-specific shells (kiosk, desk, app), not one screen per channel.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `E` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` `C` `E` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` `C` `E` | ORG |
| `CARETAKER` | `V` `C` | SELF |
| `DISPATCH_COORDINATOR` | `V` `C` `E` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` | ORG |
| `PATIENT` | `V` `C` | SELF |
| `RECEPTIONIST` | `V` `C` `E` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` `C` `E` | ORG |
| `SYSTEM` | `C` | ORG |

**Key content** — Name · Date of birth · Gender · Mobile · Address · Emergency contact

**Actions** — Register

**Reads** — Duplicate check

**States** — Duplicate found · UHID assigned

**Used by** — WF-001–WF-056 · 11 workflows

<a id="scr-plt-010"></a>
### `SCR-PLT-010` · Duplicate Patient Resolution

**Module** `M00` · **First defined** WF-001 · **Uses** 11 · **Roles** 7

Resolves suspected duplicate patient records into one, or confirms them as genuinely distinct.

> Merge is reversible for a defined window; an unreversed wrong merge is the worst data event in the product.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `E` `A` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` `E` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` `E` `A` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `D` `A` | ORG |
| `MEDICAL_RECORDS_OFFICER` | `V` `E` `A` | ORG |
| `RECEPTIONIST` | `V` `E` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` `E` `A` | ORG |

**Key content** — Field-level merge selection

**Actions** — Merge - requires approval · Mark as distinct persons

**Reads** — Side-by-side compare · Match confidence score

**States** — Merge is irreversible

**Used by** — WF-001–WF-057 · 11 workflows

<a id="scr-plt-011"></a>
### `SCR-PLT-011` · Patient Search

**Module** `M00` · **First defined** WF-002 · **Uses** 13 · **Roles** 15

Finds an existing patient by name, ID, phone or MRN before anything else happens.

> Widest role list in the product — almost everyone searches; almost nobody may edit.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` | ORG |
| `CASHIER` | `V` | BRANCH |
| `CORPORATE_RELATIONSHIP_MANAGER` | `V` | ORG |
| `DEPARTMENT_COORDINATOR` | `V` | DEPT |
| `DISPATCH_COORDINATOR` | `V` | ORG |
| `DOCTOR` | `V` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `MEDICAL_RECORDS_OFFICER` | `V` `R` | ORG |
| `RECEPTIONIST` | `V` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` | ORG |
| `SYSTEM` | `X` | ORG |
| `TELEHEALTH_COORDINATOR` | `V` | ORG |
| `TRIAGE_NURSE` | `V` | DEPT |

**Key content** — UHID · Mobile number · Name · Aadhaar · Date of birth

**Actions** — Search · Clear · Create new patient · Open profile

**Reads** — Fuzzy match results · Match confidence · Recent visits

**States** — No results - offer create · Too many results - refine · Possible duplicates flagged · Partial match suggestions

**Used by** — WF-002–WF-083 · 13 workflows

<a id="scr-plt-012"></a>
### `SCR-PLT-012` · Identity Verification Challenge

**Module** `M00` · **First defined** WF-003 · **Uses** 9 · **Roles** 11

Challenges a caller or portal user to prove they are who they claim before releasing anything.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `X` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` `X` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` `X` `R` | ORG |
| `DISPATCH_COORDINATOR` | `V` `X` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `NURSE` | `V` `X` | ASSIGNED |
| `PATIENT` | `V` `X` | SELF |
| `RECEPTIONIST` | `V` `X` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` `X` | ORG |
| `SYSTEM` | `X` | ORG |
| `TELEHEALTH_COORDINATOR` | `V` `X` | ORG |

**Key content** — Date of birth · Registered mobile · Last visit date · Address

**Actions** — Verify · Fail · Escalate · Supervisor override

**Reads** — Expected values - masked · Attempt count

**States** — Verified · Failed - do not disclose · Attempts exceeded - locked · Supervisor override - audited

**Used by** — WF-003–WF-032 · 9 workflows

<a id="scr-plt-013"></a>
### `SCR-PLT-013` · Conversation Transcript Viewer

**Module** `M00` · **First defined** WF-004 · **Uses** 1 · **Roles** 5

Shows the full transcript of a chatbot or voice conversation as evidence of what was said.

| Role | Verbs | Scope |
|---|---|---|
| `CALL_CENTRE_AGENT` | `V` | ASSIGNED |
| `CALL_CENTRE_SUPERVISOR` | `V` `R` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `IT_ADMINISTRATOR` | `V` | ORG |
| `PATIENT` | `V` | SELF |

**Key content** — Date range · Channel filter · Patient filter

**Actions** — Search · Export · Redact

**Reads** — Full transcript · Channel · Timestamps · Bot vs human turns · Escalation point

**States** — Immutable · Redaction requires approval

**Used by** — WF-004

<a id="scr-plt-020"></a>
### `SCR-PLT-020` · Notification Delivery Log

**Module** `M00` · **First defined** WF-001 · **Uses** 31 · **Roles** 10

The delivery ledger for every notification the product sends — channel, attempt, outcome.

> Second-most-reused screen. Anything that must reach a human passes through here, including critical results.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` | SELF |
| `CALL_CENTRE_SUPERVISOR` | `V` `R` | ORG |
| `DISPATCH_COORDINATOR` | `V` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `IT_ADMINISTRATOR` | `V` `R` `S` | ORG |
| `QUALITY_MANAGER` | `V` `R` | ORG |
| `REFERRAL_COORDINATOR` | `V` | ORG |
| `SYSTEM` | `X` | ALL |
| `TELEHEALTH_COORDINATOR` | `V` | ORG |

**Actions** — Resend

**Reads** — Channel · Delivery status · Retry count

**States** — Delivery failed

**Used by** — WF-001–WF-157 · 31 workflows

<a id="scr-plt-030"></a>
### `SCR-PLT-030` · Audit Log Viewer

**Module** `M00` · **First defined** WF-001 · **Uses** 40 · **Roles** 8

Immutable record of who did what, when, to which record.

> Most-reused screen in the product. Never editable by anyone, including administrators.

| Role | Verbs | Scope |
|---|---|---|
| `CALL_CENTRE_SUPERVISOR` | `V` `R` | ORG |
| `COMPLIANCE_OFFICER` | `V` `R` | ORG |
| `DATA_PROTECTION_OFFICER` | `V` `R` | ORG |
| `FINANCE_CONTROLLER` | `V` `R` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `IT_ADMINISTRATOR` | `V` `R` | ORG |
| `MEDICAL_SUPERINTENDENT` | `V` `R` | ORG |
| `QUALITY_MANAGER` | `V` `R` | ORG |

**Actions** — Export

**Reads** — Actor · Action · Timestamp · IP · Before and after values

**States** — Immutable - no edit or delete

**Used by** — WF-001–WF-161 · 40 workflows

<a id="scr-plt-040"></a>
### `SCR-PLT-040` · Channel Performance Dashboard

**Module** `M00` · **First defined** WF-003 · **Uses** 2 · **Roles** 4 · **Supersedes** `SCR-PA-042`

Compares booking and service volume across channels — app, IVR, chat, kiosk, desk.

| Role | Verbs | Scope |
|---|---|---|
| `CALL_CENTRE_AGENT` | `V` | SELF |
| `CALL_CENTRE_SUPERVISOR` | `V` `E` `R` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `IT_ADMINISTRATOR` | `V` `S` | ORG |

**Key content** — Channel selector - voice · Date range · Agent filter · Queue filter · Channel selector

**Actions** — Drill into agent · Export · Drill down · Configure metrics

**Reads** — Average handling time · First call resolution · Abandonment rate · Conversion rate · CSAT · Call wait time · Agent productivity · Repeat call rate · Per-channel metric set - configurable · Payment completion

**States** — SLA breach alert · Queue overflow · SLA breach · Channel outage · Low resolution rate

**Used by** — WF-003, WF-004

<a id="scr-plt-050"></a>
### `SCR-PLT-050` · Account and Privacy Settings

**Module** `M00` · **First defined** WF-005 · **Uses** 2 · **Roles** 3

Patient-controlled account, contact preference and privacy settings.

| Role | Verbs | Scope |
|---|---|---|
| `HOSPITAL_ADMINISTRATOR` | `V` `R` `S` | ORG |
| `IT_ADMINISTRATOR` | `V` `S` | ORG |
| `PATIENT` | `V` `E` | SELF |

**Key content** — Biometric toggle · PIN · Notification preferences per channel · Calendar sync consent · Data sharing consents · Preferred language

**Actions** — Save · Revoke consent · Delete account · Export my data

**Reads** — Consent history with timestamps

**States** — Consent revoked · Pending verification · Consent required before sync

**Used by** — WF-005, WF-009

<a id="scr-plt-060"></a>
### `SCR-PLT-060` · Clinical Document Viewer

**Module** `M00` · **First defined** WF-007 · **Uses** 9 · **Roles** 10

Reads any clinical document or image attached to a patient — reports, scans, uploads.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` | DEPT |
| `DOCTOR` | `V` `E` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `INSURANCE_DESK` | `V` | BRANCH |
| `NURSE` | `V` | ASSIGNED |
| `PATIENT` | `V` | SELF |
| `RADIOLOGIST` | `V` `E` | ORG |
| `REFERRAL_COORDINATOR` | `V` | ORG |
| `REFERRING_DOCTOR` | `V` | SELF |

**Key content** — Annotation text

**Actions** — View · Zoom · Rotate · Page · Annotate · Download · Print · Compare

**Reads** — Lab reports · Imaging studies · Prescription history · Clinical notes · Referral letter

**States** — Loading · Unsupported format · Large file · Annotation saved · View is audited

**Used by** — WF-007–WF-149 · 9 workflows

<a id="scr-plt-070"></a>
### `SCR-PLT-070` · Digital Consent

**Module** `M00` · **First defined** WF-009 · **Uses** 26 · **Roles** 9

Captures informed consent of any type, with the explanation given and the person who gave it.

> One screen, many consent templates — procedure, anaesthesia, blood, genetic, research, photography.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `C` | ASSIGNED |
| `CARETAKER` | `V` `X` | SELF |
| `DOCTOR` | `V` `C` `X` | ASSIGNED, DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` `S` | ORG |
| `IT_ADMINISTRATOR` | `V` | ORG |
| `NURSE` | `V` | ASSIGNED |
| `PATIENT` | `V` `X` | SELF |
| `SURGEON` | `V` `C` | ASSIGNED |
| `TELEHEALTH_COORDINATOR` | `V` | ORG |

**Key content** — Acknowledgement · Signature or OTP

**Actions** — Read · Accept · Decline · Revoke · Download copy

**Reads** — Versioned consent text · Privacy notice · Terms of service · Prior consent history

**States** — Not given · Given with timestamp version and identity · Declined · Revoked · Superseded by new version · Immutable once recorded

**Used by** — WF-009–WF-162 · 26 workflows

<a id="scr-plt-080"></a>
### `SCR-PLT-080` · Approval Request and Decision

**Module** `M00` · **First defined** WF-001 · **Uses** 13 · **Roles** 7

Requests a decision from someone with authority and records the answer with its reason.

> The universal override and escalation mechanism; every exception path in the product terminates here.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `A` `X` | BRANCH |
| `COMPLIANCE_OFFICER` | `V` `R` | ORG |
| `DOCTOR` | `V` `X` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `A` `R` | ORG |
| `IT_ADMINISTRATOR` | `V` `R` | ORG |
| `MEDICAL_SUPERINTENDENT` | `V` `A` `R` | ORG |
| `NURSE_INCHARGE` | `V` `X` | DEPT |

**Key content** — Request type · Reason for override · Supporting justification

**Actions** — Request · Approve · Deny with reason · Escalate · Withdraw

**Reads** — Requester identity · Approver role required · Original blocking rule · Request history

**States** — Pending · Approved - audited · Denied with reason · Escalated · Expired · Immutable once decided

**Used by** — WF-001–WF-045 · 13 workflows

<a id="scr-plt-090"></a>
### `SCR-PLT-090` · Dispatch and Assignment Console

**Module** `M00` · **First defined** WF-010 · **Uses** 1 · **Roles** 6

Assigns mobile work — home visits, ambulances, field staff — to people and routes.

| Role | Verbs | Scope |
|---|---|---|
| `AMBULANCE_COORDINATOR` | `V` `E` | ORG |
| `DISPATCH_COORDINATOR` | `V` `C` `E` `A` `X` | ORG |
| `DOCTOR` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `NURSE` | `V` | SELF |
| `STORE_MANAGER` | `V` | BRANCH |

**Key content** — Date filter · Zone filter · Service type filter

**Actions** — Assign · Reassign · Optimise route · Override assignment - requires approval · Mark clinician unavailable

**Reads** — Clinician skills · Availability · Current location · Existing route · Workload · Travel time · Equipment status

**States** — Unassigned visits · Route overloaded · Clinician unavailable · Traffic delay · Visit at risk of SLA breach

**Used by** — WF-010

<a id="scr-plt-091"></a>
### `SCR-PLT-091` · Field Worker App

**Module** `M00` · **First defined** WF-010 · **Uses** 2 · **Roles** 7

The field worker's own app: today's visits, capture at the point of care, offline-tolerant.

> A shell over the same clinical core screens, not a parallel record.

| Role | Verbs | Scope |
|---|---|---|
| `AMBULANCE_COORDINATOR` | `V` | ORG |
| `DISPATCH_COORDINATOR` | `V` | ORG |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `NURSE` | `V` `C` `E` `X` | ASSIGNED |
| `PHYSIOTHERAPIST` | `V` `C` `E` `X` | ASSIGNED |
| `SAMPLE_COLLECTOR` | `V` `C` `E` `X` | ASSIGNED |

**Key content** — Clinical findings · Vitals · Notes · Materials used

**Actions** — Navigate · Check in · Check out · Document · Capture photo · Request support · Emergency escalate · Mark location unsafe

**Reads** — Today's route · Patient record - assigned only · Visit instructions · Equipment checklist

**States** — Offline - queued for sync · En route · On site · Completed · Patient unavailable · Unsafe location · Emergency escalated

**Used by** — WF-010, WF-158

<a id="scr-plt-092"></a>
### `SCR-PLT-092` · Visit Tracking

**Module** `M00` · **First defined** WF-010 · **Uses** 2 · **Roles** 5

Tracks a field visit from dispatch to completion with location and timestamps.

| Role | Verbs | Scope |
|---|---|---|
| `AMBULANCE_COORDINATOR` | `V` | ORG |
| `DISPATCH_COORDINATOR` | `V` `E` | ORG |
| `DOCTOR` | `V` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `PATIENT` | `V` | SELF |

**Actions** — Reschedule · Cancel · Contact clinician

**Reads** — Assigned clinician name and photo · Estimated arrival time · Visit status

**States** — Scheduled · Clinician en route · Delayed · Arrived · Completed · Cancelled

**Used by** — WF-010, WF-011

<a id="scr-plt-100"></a>
### `SCR-PLT-100` · Token and Queue Entry

**Module** `M00` · **First defined** WF-002 · **Uses** 9 · **Roles** 8

Issues a queue token and shows the patient their position.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `E` `X` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` `C` `E` `X` | DEPT |
| `DOCTOR` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `NURSE` | `V` `E` | DEPT |
| `PATIENT` | `V` | SELF |
| `RECEPTIONIST` | `V` `C` `E` `X` | BRANCH |
| `TRIAGE_NURSE` | `V` `C` `X` | DEPT |

**Key content** — Department · Visit priority

**Actions** — Generate token · Reprint token · Reassign queue · Call next

**Reads** — Queue position · Estimated wait · Department workload

**States** — Queue full · Department closed · Priority override applied · Offline mode - manual token

**Used by** — WF-002–WF-056 · 9 workflows

<a id="scr-plt-101"></a>
### `SCR-PLT-101` · Queue Display Board

**Module** `M00` · **First defined** WF-002 · **Uses** 4 · **Roles** 4

Public-facing display board of now-serving and next tokens.

| Role | Verbs | Scope |
|---|---|---|
| `DEPARTMENT_COORDINATOR` | `V` | DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `S` | ORG |
| `PATIENT` | `V` | SELF |
| `RECEPTIONIST` | `V` | BRANCH |

**Reads** — Token now serving · Next tokens · Room or counter · Average wait

**States** — Offline · Department closed · No identifying patient data

**Used by** — WF-002, WF-031, WF-034, WF-036

<a id="scr-plt-102"></a>
### `SCR-PLT-102` · Queue Management Console

**Module** `M00` · **First defined** WF-034 · **Uses** 11 · **Roles** 7

Staff-side control of a queue — call, recall, skip, reprioritise, reassign.

| Role | Verbs | Scope |
|---|---|---|
| `DEPARTMENT_COORDINATOR` | `V` `C` `E` `X` | DEPT |
| `DOCTOR` | `V` `X` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `NURSE` | `V` `E` | DEPT |
| `NURSE_INCHARGE` | `V` `E` `X` | DEPT |
| `RECEPTIONIST` | `V` | BRANCH |
| `TRIAGE_NURSE` | `V` `E` `X` | DEPT |

**Key content** — Department filter · Clinician filter · Queue type filter

**Actions** — Assign · Reassign with reason · Call next · Recall skipped · Mark detour · Hold queue · Release · Escalate

**Reads** — Queue composition · Wait times · Longest wait · Skipped count · Patients on detour · Clinician running-late delta · Queue versus schedule drift

**States** — Normal · Queue drifting · Patient skipped repeatedly · Detour overdue · Clinician late · Queue held · Department over capacity

**Used by** — WF-034–WF-084 · 11 workflows

<a id="scr-plt-110"></a>
### `SCR-PLT-110` · Patient Home Dashboard

**Module** `M00` · **First defined** WF-005 · **Uses** 3 · **Roles** 5

The patient's landing surface: upcoming appointments, results, bills, instructions.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `CORPORATE_RELATIONSHIP_MANAGER` | `V` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `S` | ORG |
| `IT_ADMINISTRATOR` | `V` | ORG |
| `PATIENT` | `V` | SELF |

**Actions** — Book appointment · Quick actions · Dismiss reminder · Book covered service · View corporate appointment history

**Reads** — Upcoming appointments · Previous consultations · Recommended doctors · Health reminders · Active campaigns · Covered services · Benefit limit · Consumed to date · Remaining balance · Validity period · Covered versus non-covered display

**States** — First-run empty state · Offline cached · No upcoming appointments · App update required · Approaching limit · Limit reached · Contract expiring soon

**Used by** — WF-005, WF-008, WF-032

<a id="scr-plt-120"></a>
### `SCR-PLT-120` · Shared Terminal Session Shell

**Module** `M00` · **First defined** WF-006 · **Uses** 2 · **Roles** 4

Session wrapper for shared devices (kiosks, ward terminals) with aggressive timeout and no residue.

> Exists because a shared terminal left logged in is a data breach waiting to happen.

| Role | Verbs | Scope |
|---|---|---|
| `HOSPITAL_ADMINISTRATOR` | `V` `S` | ORG |
| `IT_ADMINISTRATOR` | `V` `S` | ORG |
| `PATIENT` | `V` `X` | SELF |
| `RECEPTIONIST` | `V` `X` | BRANCH |

**Key content** — Language - English, Hindi, regional

**Actions** — Book appointment · Check in · Register · View upcoming · Print slip · Need Help · Restart

**Reads** — Kiosk branch · Hardware status · Session timer

**States** — Inactivity warning · Session expired - PII cleared · Resume via mobile or QR · Staff assist active · Degraded - printer offline · Offline - booking disabled

**Used by** — WF-006, WF-032

<a id="scr-plt-130"></a>
### `SCR-PLT-130` · Restricted Record Access

**Module** `M00` · **First defined** WF-025 · **Uses** 2 · **Roles** 5

Gate for records that need more than role permission — VIP, staff, genetic, psychiatric.

> Access requires a stated justification and is logged for review, not merely permitted.

| Role | Verbs | Scope |
|---|---|---|
| `COMPLIANCE_OFFICER` | `V` `R` | ORG |
| `DATA_PROTECTION_OFFICER` | `V` `C` `E` `A` `R` `S` | ORG |
| `DOCTOR` | `V` `X` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `C` `E` `A` `R` | ORG |
| `NURSE` | `V` `X` | ASSIGNED |

**Key content** — Restriction reason · Break-glass justification

**Actions** — Flag record as restricted · Request access · Break-glass open · Remove restriction - requires approval

**Reads** — Access log with viewer identity and reason · Unusual access pattern alerts · Restriction basis

**States** — Unrestricted · Restricted · Break-glass access active · Privacy officer alerted · Access denied and logged

**Used by** — WF-025, WF-152

<a id="scr-plt-140"></a>
### `SCR-PLT-140` · Vitals Recording

**Module** `M00` · **First defined** WF-037 · **Uses** 24 · **Roles** 7

Records observations and computes the early-warning score that drives escalation.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` `E` | ASSIGNED, DEPT |
| `INTENSIVIST` | `V` `E` | ASSIGNED |
| `NURSE` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `PATIENT` | `V` | SELF |
| `PHYSIOTHERAPIST` | `V` `C` | ASSIGNED |
| `SYSTEM` | `C` | ORG |
| `TRIAGE_NURSE` | `V` `C` `E` | DEPT |

**Key content** — Temperature · Pulse · Respiratory rate · Blood pressure · SpO2 · Height · Weight · BMI · Pain score · Blood glucose · GCS where relevant

**Actions** — Record · Correct - supersede · Mark not taken with reason · Escalate

**Reads** — Age-appropriate normal ranges · Prior values · Trend

**States** — Within range · Out of range · Critical - escalation triggered · Not taken · Device-captured · Manually corrected

**Used by** — WF-037–WF-162 · 24 workflows

<a id="scr-plt-141"></a>
### `SCR-PLT-141` · Allergy and Adverse Reaction

**Module** `M00` · **First defined** WF-037 · **Uses** 22 · **Roles** 10

The allergy, reaction and lifelong-flag spine: allergies, transfusion requirements, pharmacogenomics.

> Anything that must be visible at prescribing time in five years lives here, not in a report.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `C` `E` | ASSIGNED |
| `CLINICAL_PHARMACIST` | `V` `C` `E` | ORG |
| `DOCTOR` | `V` `C` `E` | ASSIGNED, DEPT |
| `NURSE` | `V` `C` `E` | ASSIGNED |
| `PATHOLOGIST` | `V` `C` `E` | DEPT |
| `PATIENT` | `V` `C` | SELF |
| `PHARMACIST` | `V` | ORG |
| `RADIOGRAPHER` | `V` `C` | DEPT |
| `RADIOLOGIST` | `V` | ASSIGNED |
| `TRIAGE_NURSE` | `V` `C` | DEPT |

**Key content** — Substance - coded · Reaction type - allergy, intolerance, side effect · Manifestation · Severity · Onset · Informant · Certainty

**Actions** — Add · Supersede · Refute with reason · Assert no known allergies

**Reads** — Prior entries · Cross-reference to active prescriptions

**States** — Active · Superseded · Refuted · Asserted none - asked and answered · Not yet assessed · Unverifiable - unconscious patient

**Used by** — WF-037–WF-165 · 22 workflows

<a id="scr-plt-142"></a>
### `SCR-PLT-142` · Medication Reconciliation

**Module** `M00` · **First defined** WF-037 · **Uses** 12 · **Roles** 5

Reconciles home, current and discharge medication lists so nothing is silently dropped.

| Role | Verbs | Scope |
|---|---|---|
| `CLINICAL_PHARMACIST` | `V` `C` `E` `A` | ORG |
| `DOCTOR` | `V` `C` `E` | ASSIGNED, DEPT |
| `NURSE` | `V` `C` `E` | ASSIGNED |
| `PATIENT` | `V` | SELF |
| `PHARMACIST` | `V` | ORG |

**Key content** — Drug · Dose · Frequency · Route · Source of information · Outcome - continue, stop, modify · Reason

**Actions** — Reconcile each item · Add omitted · Mark unknown · Complete

**Reads** — Prescribed list · Dispensed history · Patient-reported list · Discrepancies highlighted

**States** — Discrepancies unresolved · Reconciled · Patient could not recall · Incomplete - flagged to prescriber

**Used by** — WF-037–WF-157 · 12 workflows

<a id="scr-plt-143"></a>
### `SCR-PLT-143` · Clinical Assessment

**Module** `M00` · **First defined** WF-037 · **Uses** 24 · **Roles** 12

Structured clinical assessment — history, examination, and instrument-based scoring.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `C` `E` `A` | ASSIGNED, DEPT |
| `DEPARTMENT_COORDINATOR` | `V` | DEPT |
| `DIETICIAN` | `V` `C` `E` | ASSIGNED |
| `DOCTOR` | `V` `C` `E` | ASSIGNED, DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `INTENSIVIST` | `V` `C` `E` | ASSIGNED |
| `JUNIOR_DOCTOR` | `V` `C` `E` | ASSIGNED, DEPT |
| `NURSE` | `V` `C` `E` | ASSIGNED, DEPT |
| `NURSE_INCHARGE` | `V` `E` `A` | DEPT |
| `PHYSIOTHERAPIST` | `V` `C` `E` | ASSIGNED |
| `SURGEON` | `V` `C` `E` | ASSIGNED, DEPT |
| `TRIAGE_NURSE` | `V` `C` `E` | DEPT |

**Key content** — Chief complaint · History of presenting illness · Nursing observations · Mobility · Falls risk screen · Nutrition risk screen

**Actions** — Start assessment · Complete · Escalate to clinician · Mark patient unfit to wait

**Reads** — Appointment context · Prior assessments · Queue position

**States** — In progress · Complete · Incomplete - flagged to clinician · Escalated

**Used by** — WF-037–WF-164 · 24 workflows

<a id="scr-plt-150"></a>
### `SCR-PLT-150` · Clinical Note

**Module** `M00` · **First defined** WF-042 · **Uses** 23 · **Roles** 10

The clinical note, in every flavour: consultation, progress, procedure, discharge summary.

> Unsigned notes age, escalate and appear on a departmental backlog — the pattern later reused for results.

| Role | Verbs | Scope |
|---|---|---|
| `CLINICAL_PHARMACIST` | `V` `C` | ORG |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `INTENSIVIST` | `V` `C` `E` | ASSIGNED |
| `JUNIOR_DOCTOR` | `V` `C` `E` | ASSIGNED, DEPT |
| `MEDICAL_SUPERINTENDENT` | `V` `A` `R` | ORG |
| `NURSE` | `V` `C` | ASSIGNED, DEPT |
| `PATIENT` | `V` | SELF |
| `PHYSIOTHERAPIST` | `V` `C` | ASSIGNED |
| `SURGEON` | `V` `C` `E` | ASSIGNED |
| `TRIAGE_NURSE` | `V` `C` | DEPT |

**Key content** — Subjective · Objective · Assessment · Plan · Note type · Addendum text

**Actions** — Save draft · Sign · Add addendum · Counter-sign

**Reads** — Prior notes · Care team entries · Templates by specialty

**States** — Draft - author only · Signed - immutable · Addendum · Awaiting counter-signature · Unsigned beyond threshold - escalated

**Used by** — WF-042–WF-162 · 23 workflows

<a id="scr-plt-151"></a>
### `SCR-PLT-151` · Diagnosis and Problem List

**Module** `M00` · **First defined** WF-042 · **Uses** 17 · **Roles** 6

Diagnosis capture and the running problem list, coded and dated.

| Role | Verbs | Scope |
|---|---|---|
| `CLAIMS_EXECUTIVE` | `V` | BRANCH |
| `CODING_SPECIALIST` | `V` `E` | ORG |
| `DOCTOR` | `V` `C` `E` | ASSIGNED, DEPT |
| `JUNIOR_DOCTOR` | `V` `C` `E` | ASSIGNED |
| `PATIENT` | `V` | SELF |
| `QUALITY_MANAGER` | `V` `R` | ORG |

**Key content** — Coded diagnosis - ICD · Clinician's own phrasing · Certainty - provisional, confirmed, ruled out · Onset · Laterality

**Actions** — Add · Confirm · Rule out with reason · Resolve · Reorder problem list

**Reads** — Active problem list · Prior diagnoses · Coding suggestions from CDS

**States** — Provisional · Confirmed · Ruled out · Resolved · Uncoded - blocks claim

**Used by** — WF-042–WF-164 · 17 workflows

<a id="scr-plt-160"></a>
### `SCR-PLT-160` · Order Entry

**Module** `M00` · **First defined** WF-047 · **Uses** 32 · **Roles** 15

Orders anything that is not a drug — tests, imaging, procedures, diets, referrals to services.

> Deliberately separate from prescribing: a wrong test costs money, a wrong dose kills people.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `C` `X` | ASSIGNED |
| `DEPARTMENT_COORDINATOR` | `V` `R` | DEPT |
| `DIETICIAN` | `V` `C` `E` `X` | ASSIGNED |
| `DOCTOR` | `V` `C` `E` `D` `X` | ASSIGNED, DEPT |
| `INTENSIVIST` | `V` `C` `E` `X` | ASSIGNED |
| `JUNIOR_DOCTOR` | `V` `C` `E` `X` | ASSIGNED |
| `LAB_TECHNICIAN` | `V` `X` | DEPT |
| `NURSE` | `V` `C` `X` | ASSIGNED, DEPT |
| `PATIENT` | `V` | SELF |
| `PHYSIOTHERAPIST` | `V` | ASSIGNED |
| `RADIOGRAPHER` | `V` `X` | DEPT |
| `RADIOLOGIST` | `V` `E` | ASSIGNED, ORG |
| `SAMPLE_COLLECTOR` | `V` `X` | DEPT |
| `SURGEON` | `V` `C` `X` | ASSIGNED |
| `TRIAGE_NURSE` | `V` `C` | DEPT |

**Key content** — Order type - lab, imaging, procedure · Item - coded · Clinical justification · Priority - routine, urgent, stat · Body part and laterality · Preferred date · Special instructions · Fasting requirement

**Actions** — Order · Apply order set · Repeat previous · Cancel · Amend · Counter-sign

**Reads** — Duplicate order within window · Prior results · Allergy and pregnancy status · Implant register · Cost and coverage

**States** — Draft · Placed · Safety check failed · Scheduled · Collected or performed · Reported · Cancelled · Duplicate warning overridden

**Used by** — WF-047–WF-164 · 32 workflows

<a id="scr-plt-161"></a>
### `SCR-PLT-161` · Prescription

**Module** `M00` · **First defined** WF-047 · **Uses** 29 · **Roles** 11

Prescribes medication in every context — outpatient, inpatient, discharge, day care.

> Context is a property of the prescription, not a different screen.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `C` `E` `X` | ASSIGNED |
| `CLINICAL_PHARMACIST` | `V` `E` `A` `X` `R` | ORG |
| `DIETICIAN` | `V` `C` | ASSIGNED |
| `DOCTOR` | `V` `C` `E` `D` `X` | ASSIGNED, DEPT |
| `INTENSIVIST` | `V` `C` `E` `X` | ASSIGNED |
| `JUNIOR_DOCTOR` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `MEDICAL_SUPERINTENDENT` | `V` `A` `R` | ORG |
| `NURSE` | `V` `C` `X` | ASSIGNED, DEPT |
| `PATIENT` | `V` | SELF |
| `PHARMACIST` | `V` `E` `X` | ORG |
| `QUALITY_MANAGER` | `V` `R` | ORG |

**Key content** — Drug - coded · Dose · Route · Frequency · Duration · Quantity · Indication · Substitution allowed · Refills

**Actions** — Prescribe · Use favourite · Taper · Discontinue · Renew · Print · Electronically transmit

**Reads** — Active medication list · Allergies · Renal and hepatic function · Weight · Interaction and duplicate-therapy alerts · Formulary and stock · Controlled substance schedule

**States** — Draft · Signed and issued · Dispensed · Partially dispensed · Discontinued · Expired · Blocked - absolute contraindication

**Used by** — WF-047–WF-165 · 29 workflows

<a id="scr-plt-162"></a>
### `SCR-PLT-162` · Patient Instructions and Education

**Module** `M00` · **First defined** WF-050 · **Uses** 10 · **Roles** 8

Patient-facing instructions, education material and self-management plans.

| Role | Verbs | Scope |
|---|---|---|
| `CARETAKER` | `V` `R` | SELF |
| `CLINICAL_PHARMACIST` | `V` `C` | ORG |
| `DIETICIAN` | `V` `C` | ASSIGNED |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `NURSE` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `PATIENT` | `V` `C` `R` | SELF |
| `PHYSIOTHERAPIST` | `V` `C` | ASSIGNED |
| `QUALITY_MANAGER` | `V` `R` `S` | ORG |

**Key content** — Selected content · Custom instructions · Language · Red-flag criteria - mandatory · Delivery channel

**Actions** — Assemble from library · Amend · Generate medication guidance · Print · Email · Send to app · Record verbal explanation · Record acknowledgement

**Reads** — Content library filtered by diagnosis, procedure and prescription · Patient language preference · Literacy-appropriate variants · Prior instructions given

**States** — Draft · Issued · Delivered - channel and timestamp recorded · Acknowledged by patient · Red-flag advice missing - blocks issue

**Used by** — WF-050–WF-164 · 10 workflows

<a id="scr-plt-163"></a>
### `SCR-PLT-163` · Referral Creation

**Module** `M00` · **First defined** WF-051 · **Uses** 12 · **Roles** 7

Creates a referral to another clinician, department or external provider.

| Role | Verbs | Scope |
|---|---|---|
| `DEPARTMENT_COORDINATOR` | `V` | DEPT |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `JUNIOR_DOCTOR` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `NURSE` | `V` `C` | ASSIGNED |
| `PATIENT` | `V` | SELF |
| `REFERRAL_COORDINATOR` | `V` `E` | ORG |

**Key content** — Referral type - internal or external · Recipient - department, clinician or organisation · Clinical question - mandatory free text · Urgency · Provisional diagnosis · Selected supporting evidence · Data-sharing consent reference

**Actions** — Compose · Attach selected evidence · Send · Withdraw with reason · Chase · Accept response

**Reads** — Recipient directory · Receiving service availability · Prior referrals for this patient · Relevant results surfaced for selection

**States** — Draft · Sent · Acknowledged · Accepted · Declined with reason · Unanswered beyond SLA · Completed · Withdrawn

**Used by** — WF-051–WF-115 · 12 workflows

<a id="scr-plt-164"></a>
### `SCR-PLT-164` · Blood Product Request and Transfusion

**Module** `M00` · **First defined** WF-070 · **Uses** 4 · **Roles** 11

Requests, crossmatches, issues and records transfusion of blood products.

> Separate from prescribing for the two-person bedside check, the cold chain and permanent traceability.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `C` `X` | ASSIGNED |
| `COMPLIANCE_OFFICER` | `V` `R` | ORG |
| `DOCTOR` | `V` `C` `E` `A` `X` | ASSIGNED, DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `JUNIOR_DOCTOR` | `V` `C` `X` | DEPT |
| `LAB_TECHNICIAN` | `V` `C` `E` `X` | DEPT |
| `NURSE` | `V` `E` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `A` `X` | DEPT |
| `PATHOLOGIST` | `V` `E` `A` `R` | DEPT, ORG |
| `PATIENT` | `V` | SELF |
| `QUALITY_MANAGER` | `V` `R` | ORG |

**Key content** — Product type and units · Indication · Urgency tier - emergency O-negative, group-specific, full crossmatch · Patient blood group · Antibody screen · Special requirements - irradiated, leucodepleted, CMV-negative · Consent reference · Bedside check - two independent authentications · Start and end time · Observations during transfusion

**Actions** — Request · Emergency release · Record sample taken · Crossmatch · Issue · Collect · Bedside check · Start transfusion · Complete · Return unused · Report reaction

**Reads** — Current group and history · Previous antibodies · Prior transfusion reactions · Stock by group · Cold chain state · Time since issue

**States** — Requested · Sample pending · Crossmatching · Ready · Issued · Cold-chain clock running · Transfusing · Complete · Returned · Reaction reported · Wasted

**Used by** — WF-070, WF-094, WF-121, WF-161

<a id="scr-plt-165"></a>
### `SCR-PLT-165` · Implant and Device Registry

**Module** `M00` · **First defined** WF-121 · **Uses** 3 · **Roles** 8

Registers every implanted device with serial, lot and site for lifetime traceability.

| Role | Verbs | Scope |
|---|---|---|
| `BIOMEDICAL_ENGINEER` | `V` `E` `R` | ORG |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED |
| `NURSE` | `V` `C` `X` | ASSIGNED |
| `PATIENT` | `V` `R` | SELF |
| `QUALITY_MANAGER` | `V` `R` | ORG |
| `RADIOLOGIST` | `V` | ORG |
| `STORE_MANAGER` | `V` `E` `R` | BRANCH |
| `SURGEON` | `V` `C` `E` | ASSIGNED |

**Key content** — Manufacturer · Model · Lot or serial number · Expiry · Side · Site · Implanting surgeon · Date

**Actions** — Scan and record · Explant · Flag recall · Identify affected patients

**Reads** — Device catalogue · MRI conditionality · Recall notices

**States** — Implanted · Explanted · Recalled - patient identification required · MRI-conditional

**Used by** — WF-121, WF-124, WF-162

<a id="scr-plt-166"></a>
### `SCR-PLT-166` · Specimen Management

**Module** `M00` · **First defined** WF-121 · **Uses** 8 · **Roles** 8

Collects, labels and tracks specimens with unbroken chain of custody.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` `C` | ASSIGNED |
| `LAB_TECHNICIAN` | `V` `E` `X` | DEPT |
| `NURSE` | `V` `C` `X` | ASSIGNED |
| `PATHOLOGIST` | `V` `E` `A` `X` | ORG |
| `PATIENT` | `V` | SELF |
| `QUALITY_MANAGER` | `V` `R` | ORG |
| `SAMPLE_COLLECTOR` | `V` `C` `X` | ASSIGNED |
| `SURGEON` | `V` `C` | ASSIGNED |

**Key content** — Specimen type · Site · Laterality · Container · Fixative · Label applied at the patient · Requesting clinician · Urgency

**Actions** — Label at patient · Record chain of custody · Dispatch · Accept · Reject mislabelled

**Reads** — Requesting order · Prior specimens · Transport status

**States** — Collected · Labelled at patient · In transit · Accepted · Rejected - reportable incident · Reported

**Used by** — WF-121, WF-125, WF-147, WF-148, WF-150, WF-151, WF-152, WF-161

<a id="scr-plt-167"></a>
### `SCR-PLT-167` · Result Review and Acknowledgement

**Module** `M00` · **First defined** WF-148 · **Uses** 11 · **Roles** 13

The return journey of every diagnostic result, and the acknowledgement that closes it.

> A result is complete only when acknowledged. Unacknowledged results age, escalate and hit a departmental backlog.

| Role | Verbs | Scope |
|---|---|---|
| `CLINICAL_PHARMACIST` | `V` `X` | ORG |
| `DEPARTMENT_COORDINATOR` | `V` `E` `R` | DEPT |
| `DOCTOR` | `V` `E` `X` `R` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `JUNIOR_DOCTOR` | `V` `E` `X` | ASSIGNED |
| `LAB_TECHNICIAN` | `V` `C` `E` `X` | DEPT |
| `MEDICAL_SUPERINTENDENT` | `V` `A` `X` `R` | ORG |
| `NURSE` | `V` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `X` | DEPT |
| `PATHOLOGIST` | `V` `E` `X` `R` | DEPT, ORG |
| `PATIENT` | `V` | SELF |
| `QUALITY_MANAGER` | `V` `R` | ORG |
| `RADIOLOGIST` | `V` `E` `X` `R` | DEPT, ORG |

**Key content** — Result · Reference range · Flag - normal, abnormal, critical · Acknowledgement state · Action taken · Critical result conversation and read-back

**Actions** — View · Acknowledge · Delegate with reason · Act - order, prescribe, refer · Record critical-result conversation

**Reads** — Prior comparison · Ordering clinician · Ageing unacknowledged results · Departmental backlog

**States** — Unviewed · Viewed not acknowledged · Acknowledged · Unacknowledged and ageing · Escalated · Critical - active communication in progress · Action recorded

**Used by** — WF-148–WF-164 · 11 workflows

<a id="scr-plt-168"></a>
### `SCR-PLT-168` · Chemotherapy and High-Risk Protocol Therapy

**Module** `M00` · **First defined** WF-159 · **Uses** 3 · **Roles** 8

Prescribes, verifies, compounds and administers cytotoxic and high-risk protocol therapy.

> Separate from prescribing: protocols and cycles, BSA dosing, lifetime cumulative limits, three independent checks.

| Role | Verbs | Scope |
|---|---|---|
| `CLINICAL_PHARMACIST` | `V` `E` `A` `X` | ORG |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED |
| `MEDICAL_SUPERINTENDENT` | `V` `A` `R` | ORG |
| `NURSE` | `V` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `A` `X` | DEPT |
| `PATIENT` | `V` | SELF |
| `PHARMACIST` | `V` `X` | ORG |
| `QUALITY_MANAGER` | `V` `R` | ORG |

**Key content** — Protocol name and version · Cycle number · BSA and weight · Calculated dose · Dose modification with reason · Cumulative lifetime dose per agent · Pre-cycle criteria - counts, renal, hepatic, toxicity grades · Route - hard non-defaultable choice · Verification signatures · Compounding record · Administration record · Extravasation protocol

**Actions** — Prescribe protocol · Verify - pharmacist · Release compounded product · Check pre-cycle criteria · Override with reason · Administer with two-nurse check · Grade toxicity · Trigger extravasation protocol

**Reads** — Prior cycle toxicity · Cumulative dose across all providers · Lifetime ceiling per agent · Protocol library

**States** — Prescribed · Awaiting pharmacist verification · Verified · Compounded · Awaiting pre-cycle criteria · Criteria met · Administering · Complete · Delayed · Dose reduced · Cumulative ceiling approaching · Extravasation

**Used by** — WF-159, WF-160, WF-165

<a id="scr-plt-170"></a>
### `SCR-PLT-170` · Bed and Area Management

**Module** `M00` · **First defined** WF-075 · **Uses** 15 · **Roles** 8

Manages beds and physical areas — occupancy, cleaning, blocking, capability.

> Cleaning is an explicit state; a bed is not free the moment a patient leaves it.

| Role | Verbs | Scope |
|---|---|---|
| `DEPARTMENT_COORDINATOR` | `V` `E` | DEPT |
| `DOCTOR` | `V` | DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `HOUSEKEEPING_SUPERVISOR` | `V` `E` `X` | BRANCH |
| `INTENSIVIST` | `V` `E` `A` | DEPT |
| `MAINTENANCE_TECH` | `V` `E` | BRANCH |
| `MATRON` | `V` `E` `A` `X` | ORG |
| `NURSE_INCHARGE` | `V` `E` `A` `X` | DEPT |

**Key content** — Ward · Bed · Bay · Level of care · Isolation capability · Gender designation

**Actions** — Allocate · Hold · Release · Mark for cleaning · Mark unavailable · Block

**Reads** — Occupancy · Expected discharges · Cleaning status · Staffing ratio · Beds blocked and why

**States** — Available · Allocated - awaiting patient · Occupied · Awaiting cleaning · Blocked · Unavailable

**Used by** — WF-075–WF-132 · 15 workflows

<a id="scr-plt-171"></a>
### `SCR-PLT-171` · Patient Transfer and Handover

**Module** `M00` · **First defined** WF-076 · **Uses** 21 · **Roles** 10

Moves a patient between any two places and captures the handover that must travel with them.

> One transfer screen for ward, ICU, theatre, department and external destinations.

| Role | Verbs | Scope |
|---|---|---|
| `AMBULANCE_COORDINATOR` | `V` `E` `X` | ORG |
| `ANAESTHETIST` | `V` `C` `X` | ASSIGNED, DEPT |
| `DISPATCH_COORDINATOR` | `V` `E` `X` | ORG |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `INTENSIVIST` | `V` `C` `E` `A` `X` | DEPT |
| `JUNIOR_DOCTOR` | `V` `C` `X` | DEPT |
| `MORTUARY_ATTENDANT` | `V` `X` | BRANCH |
| `NURSE` | `V` `C` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `E` `A` `X` | DEPT |
| `PATIENT` | `V` | SELF |

**Key content** — From location · To location · Level of care · Structured handover - SBAR · Lines and drains · Infection status · Pending results · Outstanding tasks · Escort required · Transport mode

**Actions** — Request transfer · Accept · Decline with reason · Handover · Confirm arrival · Cancel

**Reads** — Receiving unit capability · Transport availability · Patient stability

**States** — Requested · Awaiting acceptance · Accepted · In transit · Arrived - handover pending · Complete · Declined

**Used by** — WF-076–WF-145 · 21 workflows

<a id="scr-plt-180"></a>
### `SCR-PLT-180` · Death Documentation and Certification

**Module** `M00` · **First defined** WF-080 · **Uses** 4 · **Roles** 9

Documents death, certifies cause, and drives the downstream administrative chain.

| Role | Verbs | Scope |
|---|---|---|
| `CARETAKER` | `V` `R` | SELF |
| `COMPLIANCE_OFFICER` | `V` `R` | ORG |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `INTENSIVIST` | `V` `C` `E` `X` | ASSIGNED |
| `JUNIOR_DOCTOR` | `V` `C` | DEPT |
| `MEDICAL_RECORDS_OFFICER` | `V` `E` `R` | ORG |
| `MEDICAL_SUPERINTENDENT` | `V` `E` `A` `R` | ORG |
| `MORTUARY_ATTENDANT` | `V` `E` `X` | BRANCH |
| `NURSE_INCHARGE` | `V` `C` | DEPT |

**Key content** — Verification time and verifier · Cause of death - immediate, antecedent, underlying · Contributing conditions · Manner of death · Medico-legal criteria checklist · Informant · Body identification · Valuables · Organ donation eligibility and conversation · Release authorisation

**Actions** — Verify death · Certify cause · Refer to coroner or police · Notify next of kin · Release body · Record donation discussion · Print certificate

**Reads** — Encounter history · Admission time · Prior medico-legal flag · Statutory criteria · Donation criteria

**States** — Verified - cause pending · Certified · Medico-legal - certification blocked · Referred · Body in mortuary · Released · Donation discussion recorded

**Used by** — WF-080, WF-110, WF-142, WF-146

<a id="scr-plt-181"></a>
### `SCR-PLT-181` · Encounter Closure

**Module** `M00` · **First defined** WF-054 · **Uses** 10 · **Roles** 12

Closes an encounter — and surfaces everything still open that should stop it closing cleanly.

> Closing an encounter does not close its pending results.

| Role | Verbs | Scope |
|---|---|---|
| `BILLING_EXECUTIVE` | `V` `E` | BRANCH |
| `CARETAKER` | `V` `R` | SELF |
| `CLAIMS_EXECUTIVE` | `V` `E` `X` | BRANCH |
| `CLINICAL_PHARMACIST` | `V` `A` | ORG |
| `CODING_SPECIALIST` | `V` `E` | ORG |
| `DOCTOR` | `V` `E` `A` `X` | ASSIGNED, DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `A` `R` | ORG |
| `NURSE` | `V` `E` | DEPT |
| `NURSE_INCHARGE` | `V` `E` | DEPT |
| `PATIENT` | `V` `R` | SELF |
| `RECEPTIONIST` | `V` `E` `X` | BRANCH |
| `SYSTEM` | `X` | ORG |

**Key content** — Closure reason · Outstanding item disposition · Patient departure confirmation

**Actions** — Review checklist · Resolve item · Waive with reason · Close encounter · Reopen - requires approval · Print summary

**Reads** — Completion checklist with block or warn status · Unsigned notes · Undispositioned orders · Uncaptured charges · Unresolved check-in flags · Follow-up status

**States** — Incomplete - blocking items · Complete with warnings · Closed · Auto-closed - outstanding items listed · Reopened - visibly marked

**Used by** — WF-054–WF-153 · 10 workflows

<a id="scr-plt-190"></a>
### `SCR-PLT-190` · Clinical Workspace

**Module** `M00` · **First defined** WF-042 · **Uses** 13 · **Roles** 5

The clinician's working surface: the patient in front of them and everything they need in one place.

> A container that composes other screens, not a duplicate record.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `JUNIOR_DOCTOR` | `V` `C` `E` `X` | ASSIGNED, DEPT |
| `NURSE` | `V` | ASSIGNED |
| `SURGEON` | `V` `C` `E` `X` | ASSIGNED |

**Key content** — Examination findings · Clinical impression

**Actions** — Call next patient · Examine · Order investigation · Prescribe · Refer · Admit · Close encounter

**Reads** — Nursing assessment · Vitals and trend · Allergies · Current medication · Prior notes · Recent results · Referral context

**States** — In consultation · Awaiting results · Encounter open · Encounter closed · Overran allocated time

**Used by** — WF-042–WF-164 · 13 workflows

<a id="scr-plt-191"></a>
### `SCR-PLT-191` · Care Plan

**Module** `M00` · **First defined** WF-087 · **Uses** 16 · **Roles** 9

The care plan: goals, interventions and reviews within an episode of care.

| Role | Verbs | Scope |
|---|---|---|
| `CLINICAL_PHARMACIST` | `V` `C` `E` | ORG |
| `DEPARTMENT_COORDINATOR` | `V` `R` | DEPT |
| `DIETICIAN` | `V` `C` `E` | ASSIGNED |
| `DOCTOR` | `V` `C` `E` | ASSIGNED |
| `INTENSIVIST` | `V` `C` `E` | ASSIGNED |
| `NURSE` | `V` `C` `E` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `E` `A` | DEPT |
| `PATIENT` | `V` | SELF |
| `PHYSIOTHERAPIST` | `V` `C` `E` `A` | ASSIGNED |

**Key content** — Problem · Goal - patient-level and shared · Target date · Interventions by discipline · Responsible role · Review frequency

**Actions** — Add goal · Add intervention · Review · Mark achieved · Discontinue with reason

**Reads** — Risk screens from admission · Active problems · Discipline inputs · Progress against goals

**States** — Active · Goal overdue for review · Achieved · Discontinued · Risk screen with no intervention - flagged gap

**Used by** — WF-087–WF-164 · 16 workflows

<a id="scr-plt-192"></a>
### `SCR-PLT-192` · Nursing Care and Task Management

**Module** `M00` · **First defined** WF-087 · **Uses** 15 · **Roles** 6

Nursing task management — what is due, by when, for whom, and what was done.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` | ASSIGNED |
| `MATRON` | `V` `E` `R` | ORG |
| `NURSE` | `V` `C` `E` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `C` `E` `A` | DEPT |
| `PHYSIOTHERAPIST` | `V` `E` `X` | ASSIGNED |
| `SURGEON` | `V` `X` | ASSIGNED |

**Key content** — Task · Due time · Assigned nurse · Completion · Variance reason

**Actions** — Assign · Reassign · Complete · Defer with reason · Escalate · Handover

**Reads** — Care plan interventions · Shift roster · Workload per nurse · Overdue tasks

**States** — Due · In progress · Complete · Overdue · Deferred with reason · Handed over to next shift

**Used by** — WF-087–WF-163 · 15 workflows

<a id="scr-plt-193"></a>
### `SCR-PLT-193` · Medication Administration Record

**Module** `M00` · **First defined** WF-087 · **Uses** 11 · **Roles** 8

The electronic medication administration record: due doses, barcode check, given or omitted with reason.

> A blank is never an omission record.

| Role | Verbs | Scope |
|---|---|---|
| `CLINICAL_PHARMACIST` | `V` `E` `R` | ORG |
| `DOCTOR` | `V` `E` | ASSIGNED |
| `MATRON` | `V` `R` | BRANCH |
| `NURSE` | `V` `C` `E` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `E` `A` `X` `R` | DEPT |
| `PATIENT` | `V` | SELF |
| `PHARMACIST` | `V` | ORG |
| `QUALITY_MANAGER` | `V` `R` | ORG |

**Key content** — Drug · Dose · Route · Scheduled time · Administration state · Actual time · Administering nurse · Second checker · Omission reason

**Actions** — Administer with barcode scan · Record refusal · Omit with reason · Hold · Record self-administration

**Reads** — Active prescriptions · Allergies · Last dose · High-alert flag · Stock availability

**States** — Due · Given · Refused by patient · Omitted with reason · Held · Unavailable · Overdue · Self-administered

**Used by** — WF-087–WF-160 · 11 workflows

<a id="scr-plt-200"></a>
### `SCR-PLT-200` · Safety Risk and Incident Management

**Module** `M00` · **First defined** WF-101 · **Uses** 15 · **Roles** 11

Reports and manages safety incidents, near-misses and clinical risks.

| Role | Verbs | Scope |
|---|---|---|
| `CARETAKER` | `V` `X` | SELF |
| `CLINICAL_PHARMACIST` | `V` `C` `X` | ORG |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED |
| `JUNIOR_DOCTOR` | `V` `C` `X` | ASSIGNED |
| `MATRON` | `V` `E` `R` | ORG |
| `NURSE` | `V` `C` `E` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `C` `E` `X` | DEPT |
| `PHYSIOTHERAPIST` | `V` `C` | ASSIGNED |
| `QUALITY_MANAGER` | `V` `C` `E` `A` `R` | ORG |
| `RADIOGRAPHER` | `V` `C` `X` | DEPT |
| `SECURITY_OFFICER` | `V` `C` | BRANCH |

**Key content** — Risk type - falls, pressure injury, VTE, delirium, absconding, self-harm, medication · Score · Intervention · Incident type · Severity · Contributing factors · Immediate actions

**Actions** — Score risk · Link intervention · Report incident · Escalate · Request rapid response · Record deterioration outcome

**Reads** — Risk scores from assessment · Interventions in care plan · Early warning trend · Prior incidents

**States** — Risk scored - no intervention (flagged gap) · Intervention active · Deterioration - ladder firing · Incident reported · Under investigation

**Used by** — WF-101–WF-162 · 15 workflows

<a id="scr-plt-201"></a>
### `SCR-PLT-201` · Infection Prevention and Isolation

**Module** `M00` · **First defined** WF-101 · **Uses** 4 · **Roles** 9

Infection prevention: isolation status, precautions and outbreak linkage.

> Owned by an ORG-scoped infection control role, because infection ignores ward boundaries.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` `C` `E` | ASSIGNED |
| `HOUSEKEEPING_SUPERVISOR` | `V` | BRANCH |
| `INFECTION_CONTROL_NURSE` | `V` `C` `E` `A` `X` `R` | ORG |
| `INTENSIVIST` | `V` `C` `E` | ASSIGNED |
| `MATRON` | `V` `E` | ORG |
| `MEDICAL_SUPERINTENDENT` | `V` `A` `R` | ORG |
| `NURSE` | `V` `C` `E` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `C` `E` | DEPT |
| `QUALITY_MANAGER` | `V` `R` | ORG |

**Key content** — Organism · Status - suspected, confirmed, cleared · Precaution type - contact, droplet, airborne, protective · Isolation requirement · Clearance criteria · Notifiable flag · Contact list

**Actions** — Flag · Apply precautions · Request isolation · Cohort with documented decision · Initiate contact tracing · Clear - requires approval · Notify authority

**Reads** — Bed isolation capability · Current outbreaks · Ward colonisation · Notification deadlines

**States** — Suspected - precautions active · Confirmed · Isolation required but unavailable - escalated · Cohorted · Cleared · Notifiable - reporting due

**Used by** — WF-101, WF-115, WF-139, WF-151

<a id="scr-plt-210"></a>
### `SCR-PLT-210` · Goals of Care and Family Communication

**Module** `M00` · **First defined** WF-127 · **Uses** 6 · **Roles** 10

Records goals of care, treatment limitations and family communication.

> Each intervention is recorded separately — 'not for CPR' is routinely misread as 'not for treatment'.

| Role | Verbs | Scope |
|---|---|---|
| `CARETAKER` | `V` | SELF |
| `COMPLIANCE_OFFICER` | `V` `R` | ORG |
| `DOCTOR` | `V` `C` `E` `A` | ASSIGNED |
| `INTENSIVIST` | `V` `C` `E` `A` | ASSIGNED |
| `JUNIOR_DOCTOR` | `V` | ASSIGNED |
| `MEDICAL_SUPERINTENDENT` | `V` `A` `R` | ORG |
| `NURSE` | `V` `C` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `C` | DEPT |
| `PATIENT` | `V` `C` | SELF |
| `SURGEON` | `V` `C` `E` `A` | ASSIGNED |

**Key content** — Overall goal - cure, life prolongation, symptom control, comfort · CPR appropriate · Intubation appropriate · ICU admission appropriate · Dialysis appropriate · Vasopressors appropriate · Antibiotics appropriate · Artificial nutrition appropriate · Transfusion appropriate · Capacity status · Decision basis - patient, advance directive, proxy, next of kin, best interests · Participants · Date · Review date · Family conversation log

**Actions** — Set goals · Review · Revise with reason · Record family conversation · Record disagreement · Escalate to ethics

**Reads** — Prior goals and changes · Advance directives · Prior conversations · Clinical trajectory

**States** — Not yet discussed · Agreed · Under review · Disagreement - escalated · Superseded

**Used by** — WF-127, WF-129, WF-137, WF-142, WF-146, WF-165

<a id="scr-plt-211"></a>
### `SCR-PLT-211` · Care Pathway and Longitudinal Management

**Module** `M00` · **First defined** WF-150 · **Uses** 8 · **Roles** 9

Longitudinal management of a condition across every encounter, for months or years.

> The only screen in the product not scoped to an encounter. Carries care gaps, trajectory, adherence and outcomes.

| Role | Verbs | Scope |
|---|---|---|
| `CARETAKER` | `V` | SELF |
| `CLINICAL_PHARMACIST` | `V` `E` | ORG |
| `DEPARTMENT_COORDINATOR` | `V` `E` `R` | DEPT |
| `DIETICIAN` | `V` `C` `E` | ASSIGNED |
| `DOCTOR` | `V` `C` `E` `A` | ASSIGNED |
| `NURSE` | `V` `C` `E` | ASSIGNED |
| `PATIENT` | `V` `C` | SELF |
| `PHYSIOTHERAPIST` | `V` `C` `E` | ASSIGNED |
| `QUALITY_MANAGER` | `V` `R` | ORG |

**Key content** — Condition · Protocol and version · Responsible clinician · Review interval · Target parameters · Current values and trend · Care gaps with due dates · Adherence indicators · PROMs · Escalation criteria · Self-management plan

**Actions** — Enrol · Review · Adjust targets · Close gap · Record PROM · Escalate · Discharge from pathway

**Reads** — Trajectory over years · Dispensing-inferred adherence · Overdue reviews · Outcome trends

**States** — Enrolled · On target · Off target · Gap overdue · Review overdue · Adherence concern · Escalated · Discharged from pathway

**Used by** — WF-150, WF-152, WF-153, WF-154, WF-162, WF-163, WF-164, WF-165

---

## `M01` · Patient Access  ·  30 screens

<a id="scr-pa-001"></a>
### `SCR-PA-001` · Service Discovery

**Module** `M01` · **First defined** WF-001 · **Uses** 2 · **Roles** 5

Entry point: what services this hospital offers and where.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `IT_ADMINISTRATOR` | `V` | ORG |
| `PATIENT` | `V` | SELF |
| `RECEPTIONIST` | `V` | BRANCH |

**Key content** — Branch selector

**Actions** — Global search · Language toggle

**Reads** — Department grid · Specialty grid · Doctor spotlight

**Used by** — WF-001, WF-005

<a id="scr-pa-002"></a>
### `SCR-PA-002` · Search and Filter

**Module** `M01` · **First defined** WF-001 · **Uses** 3 · **Roles** 4

Search and filter across services, doctors, locations and availability.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `PATIENT` | `V` | SELF |
| `RECEPTIONIST` | `V` | BRANCH |

**Key content** — Query - name/specialty/disease · Filter - branch · Filter - gender · Filter - language · Filter - fee · Filter - availability window

**Actions** — Apply · Clear

**States** — No doctors match

**Used by** — WF-001, WF-005, WF-006

<a id="scr-pa-003"></a>
### `SCR-PA-003` · Doctor Results List

**Module** `M01` · **First defined** WF-001 · **Uses** 3 · **Roles** 4

Ranked list of doctors matching a search.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `PATIENT` | `V` | SELF |
| `RECEPTIONIST` | `V` | BRANCH |

**Actions** — Sort · Open profile

**Reads** — Ranked doctor list

**States** — Empty results

**Used by** — WF-001, WF-005, WF-006

<a id="scr-pa-004"></a>
### `SCR-PA-004` · Doctor Profile

**Module** `M01` · **First defined** WF-001 · **Uses** 4 · **Roles** 5

A doctor's public profile: credentials, availability, fees, languages.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `DOCTOR` | `V` `E` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` | ORG |
| `PATIENT` | `V` | SELF |
| `RECEPTIONIST` | `V` | BRANCH |

**Actions** — Book appointment

**Reads** — Qualification · Experience · Consultation fee · Languages · Next available slot

**States** — Fully booked

**Used by** — WF-001, WF-005, WF-006, WF-009

<a id="scr-pa-005"></a>
### `SCR-PA-005` · Slot Calendar

**Module** `M01` · **First defined** WF-001 · **Uses** 17 · **Roles** 13

The slot calendar — the single booking core behind every channel.

> Most-reused patient-access screen. App, IVR, chat, kiosk and desk are shells over it.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `E` `A` `X` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` `C` `E` `X` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` `C` `E` `X` | ORG |
| `CORPORATE_HR` | `V` `C` | ORG |
| `DEPARTMENT_COORDINATOR` | `V` `C` `E` `X` | DEPT |
| `DOCTOR` | `V` `E` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `S` | ORG |
| `PATIENT` | `V` `X` | SELF |
| `RECEPTIONIST` | `V` `C` `X` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` `C` `E` `X` | ORG |
| `SYSTEM` | `X` | ORG |
| `TELEHEALTH_COORDINATOR` | `V` `C` `E` `X` | ORG |
| `TRIAGE_NURSE` | `V` `X` | DEPT |

**Key content** — Date · Slot · Visit type - new or follow-up · Consultation type - in-person or tele

**Actions** — Select slot · Release slot

**Reads** — Availability · Holidays · Leave · Slot capacity

**States** — Hold timer mm:ss · Slot taken - live invalidation · Outside booking window

**Used by** — WF-001–WF-163 · 17 workflows

<a id="scr-pa-006"></a>
### `SCR-PA-006` · Patient Details Form

**Module** `M01` · **First defined** WF-001 · **Uses** 12 · **Roles** 11

Captures or confirms the patient details a booking needs.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `E` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` `C` `E` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` `C` `E` | ORG |
| `CARETAKER` | `V` | SELF |
| `DISPATCH_COORDINATOR` | `V` `C` `E` | ORG |
| `DOCTOR` | `V` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `PATIENT` | `V` `C` `E` | SELF |
| `RECEPTIONIST` | `V` `C` `E` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` `C` `E` | ORG |
| `SYSTEM` | `C` `E` | ORG |

**Key content** — Full name · Date of birth · Age · Gender · Mobile number · Email · Address · Government ID - optional · Existing UHID · Chief complaint · Symptoms

**Actions** — Prefill from previous visit · Continue

**Reads** — Existing profile by UHID

**States** — Mandatory field validation · Duplicate warning

**Used by** — WF-001–WF-039 · 12 workflows

<a id="scr-pa-007"></a>
### `SCR-PA-007` · Document Upload

**Module** `M01` · **First defined** WF-001 · **Uses** 8 · **Roles** 7

Uploads documents — ID, insurance, prior reports, referral letters.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` | BRANCH |
| `DOCTOR` | `V` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `PATIENT` | `V` `C` `D` | SELF |
| `RECEPTIONIST` | `V` `C` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` `C` `E` | ORG |
| `REFERRING_DOCTOR` | `C` | SELF |

**Key content** — Referral letter · Previous reports · Insurance card

**Actions** — Upload · Skip · Remove

**States** — File type and size limit · Upload failed · Referral mandatory for specialty

**Used by** — WF-001, WF-002, WF-005, WF-007, WF-008, WF-009, WF-010, WF-031

<a id="scr-pa-008"></a>
### `SCR-PA-008` · Booking Review

**Module** `M01` · **First defined** WF-001 · **Uses** 3 · **Roles** 4

Final review before a booking is committed, including what it will cost.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `X` | BRANCH |
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `PATIENT` | `V` `X` | SELF |
| `RECEPTIONIST` | `V` `X` | BRANCH |

**Key content** — Insurance coverage · Corporate coverage · Cancellation policy consent

**Actions** — Confirm · Edit prior step

**Reads** — Doctor · Date · Time · Branch · Fee breakdown

**States** — Fee recalculating · Hold expiring

**Used by** — WF-001, WF-005, WF-006

<a id="scr-pa-009"></a>
### `SCR-PA-009` · Booking Confirmation

**Module** `M01` · **First defined** WF-001 · **Uses** 10 · **Roles** 10

Confirms a booking and issues the reference the patient will actually use.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `R` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` `R` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` `R` | ORG |
| `CARETAKER` | `V` `R` | SELF |
| `CASHIER` | `V` `R` | BRANCH |
| `DISPATCH_COORDINATOR` | `V` `R` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `PATIENT` | `V` `R` | SELF |
| `RECEPTIONIST` | `V` `R` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` `R` | ORG |

**Actions** — Add to calendar · Download receipt · Directions · Reschedule or cancel

**Reads** — Appointment ID · Token

**Used by** — WF-001–WF-015 · 10 workflows

<a id="scr-pa-010"></a>
### `SCR-PA-010` · My Appointments

**Module** `M01` · **First defined** WF-001 · **Uses** 4 · **Roles** 2

The patient's own list of upcoming and past appointments.

| Role | Verbs | Scope |
|---|---|---|
| `CARETAKER` | `V` `E` `D` | SELF |
| `PATIENT` | `V` `E` `D` | SELF |

**Actions** — Reschedule · Cancel · Rebook

**Reads** — Upcoming appointments · Past appointments

**States** — Empty state

**Used by** — WF-001, WF-005, WF-011, WF-015

<a id="scr-pa-011"></a>
### `SCR-PA-011` · Appointment Modification

**Module** `M01` · **First defined** WF-011 · **Uses** 9 · **Roles** 9

Reschedules, modifies or cancels an existing appointment.

> Modification is atomic — a failed change rolls back to the original appointment, never to nothing.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `E` `D` `A` | BRANCH |
| `BILLING_EXECUTIVE` | `V` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` `E` `D` | ORG |
| `CARETAKER` | `V` `E` `D` | SELF |
| `DEPARTMENT_COORDINATOR` | `V` `E` | DEPT |
| `DOCTOR` | `V` `E` `D` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `D` `A` | ORG |
| `PATIENT` | `V` `E` `D` | SELF |
| `RECEPTIONIST` | `V` `E` `D` | BRANCH |

**Key content** — Modification type - reschedule, cancel, change doctor, change department, change mode, change location · New date · New time · New doctor · New department · New location · New consultation mode · Reason for change · Supporting documents

**Actions** — Check eligibility · Preview impact · Confirm · Request policy override · Cancel request

**Reads** — Current appointment · Booking channel · Payment status · Policy - deadline, limits, fees · Reschedule count · Refund eligibility

**States** — Eligible · Outside cancellation window · Reschedule limit reached · Fee applies · Refund due · Override pending approval · Modification failed - original preserved

**Used by** — WF-011–WF-036 · 9 workflows

<a id="scr-pa-012"></a>
### `SCR-PA-012` · Waitlist Management

**Module** `M01` · **First defined** WF-015 · **Uses** 4 · **Roles** 5

Waitlist for a full clinic, with the rules for who gets an opened slot.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `E` `X` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` `E` | DEPT |
| `DOCTOR` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `PATIENT` | `V` `C` `D` | SELF |

**Key content** — Preferred date range · Acceptable clinicians · Acceptable locations · Consultation mode · Notice required - how quickly they can attend · Contact preference

**Actions** — Join waitlist · Leave waitlist · Accept offer · Decline offer · Manual match - staff · Bulk offer

**Reads** — Position band · Wait duration · Clinical priority · Offer history · Conversion rate

**States** — Waiting · Offer sent - awaiting response · Offer expired · Matched · Removed · Unreachable after N attempts

**Used by** — WF-015, WF-021, WF-022, WF-023

<a id="scr-pa-013"></a>
### `SCR-PA-013` · Follow-up Recommendation

**Module** `M01` · **First defined** WF-015 · **Uses** 8 · **Roles** 5

Records the follow-up interval a clinician recommends at the end of an encounter.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `DOCTOR` | `V` `C` `E` | ASSIGNED, DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `NURSE_INCHARGE` | `V` `C` | DEPT |
| `PATIENT` | `V` | SELF |

**Key content** — Reason for follow-up · Target window - earliest · Target window - ideal · Target window - latest · Specialty · Same clinician preference · Required investigations before visit · Consultation mode

**Actions** — Recommend · Book now · Defer to patient · Waive

**Reads** — Treatment plan · Prior visit · Care pathway

**States** — Recommended - unbooked · Booked · Overdue · Declined by patient · Waived by clinician

**Used by** — WF-015, WF-042, WF-053, WF-054, WF-055, WF-079, WF-107, WF-164

<a id="scr-pa-014"></a>
### `SCR-PA-014` · Follow-up Compliance Tracker

**Module** `M01` · **First defined** WF-015 · **Uses** 4 · **Roles** 4

Tracks whether recommended follow-ups actually happened, and chases the ones that did not.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `E` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` `E` `R` | DEPT |
| `DOCTOR` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |

**Key content** — Department filter · Clinician filter · Overdue age filter

**Actions** — Chase · Bulk notify · Escalate · Reassign

**Reads** — Recommended versus booked versus attended · Compliance rate by clinician · Compliance rate by pathway

**States** — Overdue beyond clinical window · Unreachable patient · Repeatedly declined

**Used by** — WF-015, WF-053, WF-163, WF-164

<a id="scr-pa-020"></a>
### `SCR-PA-020` · Appointment and Capacity Dashboard

**Module** `M01` · **First defined** WF-001 · **Uses** 14 · **Roles** 8

Operational view of bookings, capacity, utilisation and no-shows.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `E` `D` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` `E` `R` | ORG |
| `DEPARTMENT_COORDINATOR` | `V` `E` | DEPT |
| `DOCTOR` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `IT_ADMINISTRATOR` | `V` | ORG |
| `RECEPTIONIST` | `V` `E` | BRANCH |

**Key content** — Filter - doctor · Filter - department · Filter - branch · Filter - status · Department filter · Walk-in source filter

**Actions** — Today/week/month toggle · Bulk reschedule · Refresh · Drill into doctor

**Reads** — Booking source · Payment status · Live doctor availability · Queue lengths · Department workload · Walk-in volume

**States** — No-show risk flag · Doctor unavailable alert · Doctor unavailable · Department over capacity

**Used by** — WF-001–WF-022 · 14 workflows

<a id="scr-pa-021"></a>
### `SCR-PA-021` · Doctor Calendar View

**Module** `M01` · **First defined** WF-001 · **Uses** 11 · **Roles** 8

A doctor's own calendar of clinics, theatre lists, leave and blocks.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `E` `A` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` | ORG |
| `DEPARTMENT_COORDINATOR` | `V` `E` | DEPT |
| `DOCTOR` | `V` `E` `D` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `S` | ORG |
| `RECEPTIONIST` | `V` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` | ORG |

**Actions** — Block slot · Unblock slot · Emergency allocation

**Reads** — Slot occupancy · Leave overlay · Holiday overlay

**States** — Over capacity

**Used by** — WF-001–WF-034 · 11 workflows

<a id="scr-pa-030"></a>
### `SCR-PA-030` · Walk-in Registration Console

**Module** `M01` · **First defined** WF-002 · **Uses** 1 · **Roles** 4

Front-desk console for walk-in registration and same-day booking.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `E` `X` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` | DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` | ORG |
| `RECEPTIONIST` | `V` `C` `E` `X` | BRANCH |

**Key content** — Visit type - new, existing, follow-up, emergency, referral, corporate, insurance

**Actions** — Start visit · Search patient · Register patient · Proceed to slot · Cancel visit

**Reads** — Patient context · Visit history

**States** — Visit in progress · Abandoned visit · Emergency flagged · Offline mode

**Used by** — WF-002

<a id="scr-pa-040"></a>
### `SCR-PA-040` · Contact Centre Console

**Module** `M01` · **First defined** WF-003 · **Uses** 2 · **Roles** 4

Contact centre agent workspace for voice and chat, spanning all branches.

| Role | Verbs | Scope |
|---|---|---|
| `CALL_CENTRE_AGENT` | `V` `C` `E` `X` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` `C` `E` `X` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `IT_ADMINISTRATOR` | `V` | ORG |

**Key content** — Call purpose · Language · Reply composer · Canned response picker · Disposition

**Actions** — Answer · Hold · Transfer · Mute · Conference · End call · Start booking · Accept chat · Reply · Close · Book on behalf

**Reads** — CTI screen-pop from caller ID · Patient history · Open appointments · Script prompts · Knowledge base · Full conversation history · Patient context · Bot transcript · Suggested replies

**States** — Ringing · On call · On hold · Wrap-up · Call dropped · Unidentified caller · Patient data masked until verified · Multiple concurrent chats · Patient idle · Patient left · Context must never be lost on transfer

**Used by** — WF-003, WF-004

<a id="scr-pa-041"></a>
### `SCR-PA-041` · Call Log and Disposition

**Module** `M01` · **First defined** WF-003 · **Uses** 1 · **Roles** 4

Call disposition and outcome logging for contact centre quality.

| Role | Verbs | Scope |
|---|---|---|
| `CALL_CENTRE_AGENT` | `V` `C` `E` | SELF |
| `CALL_CENTRE_SUPERVISOR` | `V` `E` `A` `R` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `IT_ADMINISTRATOR` | `V` | ORG |

**Key content** — Disposition code · Call notes · Follow-up required · Callback time

**Actions** — Save · Flag for QA · Link to appointment

**Reads** — Call duration · Recording reference · Transcript

**States** — Unsaved wrap-up blocks next call · QA flagged

**Used by** — WF-003

<a id="scr-pa-061"></a>
### `SCR-PA-061` · Digital Appointment Pass

**Module** `M01` · **First defined** WF-005 · **Uses** 4 · **Roles** 3

The patient's digital appointment pass — QR, directions, preparation instructions.

| Role | Verbs | Scope |
|---|---|---|
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `PATIENT` | `V` `R` | SELF |
| `RECEPTIONIST` | `V` `X` | BRANCH |

**Actions** — Show QR · Add to wallet · Share

**Reads** — Appointment ID · Token · Branch · Arrival time

**States** — Expired · Works offline · Already checked in

**Used by** — WF-005, WF-031, WF-032, WF-033

<a id="scr-pa-080"></a>
### `SCR-PA-080` · Referral Intake and Validation

**Module** `M01` · **First defined** WF-007 · **Uses** 3 · **Roles** 7

Receives an external referral and validates it against acceptance rules.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `E` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` | DEPT |
| `DOCTOR` | `V` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `D` `A` | ORG |
| `INSURANCE_DESK` | `V` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` `C` `E` `A` | ORG |
| `REFERRING_DOCTOR` | `C` | SELF |

**Key content** — Referral ID · Referral source · Referring organisation · Referring doctor · Referral date · Referral expiry date · Referral reason · Priority level · Requested specialty

**Actions** — Validate · Accept · Reject · Override expiry - requires approval · Request missing documents

**Reads** — Referring organisation registry · Previous referrals from source · Specialty mapping

**States** — Valid · Expired · Source not recognised · Specialty mismatch · Documents incomplete · Duplicate referral · Override applied - audited

**Used by** — WF-007, WF-029, WF-051

<a id="scr-pa-081"></a>
### `SCR-PA-081` · Referral Coordinator Dashboard

**Module** `M01` · **First defined** WF-007 · **Uses** 1 · **Roles** 5

Referral coordinator's queue: pending, expiring, rejected and converted referrals.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` | DEPT |
| `DOCTOR` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `REFERRAL_COORDINATOR` | `V` `E` `R` | ORG |

**Key content** — Filter - status · Filter - specialty · Filter - priority · Filter - source · Filter - age

**Actions** — Assign · Escalate · Chase documents · Bulk notify

**Reads** — Referral queue · Referral to appointment time · Acceptance rate · Rejection rate · Specialist capacity

**States** — Ageing referrals · Urgent unassigned · Awaiting authorisation · Awaiting documents

**Used by** — WF-007

<a id="scr-pa-082"></a>
### `SCR-PA-082` · Referral Status Tracker

**Module** `M01` · **First defined** WF-007 · **Uses** 2 · **Roles** 8

Lets a referring doctor track what happened to their referral.

> One of the few screens with TENANT scope — an external organisation seeing only its own referrals.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` | DEPT |
| `DOCTOR` | `V` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `INSURANCE_DESK` | `V` | BRANCH |
| `PATIENT` | `V` | SELF |
| `REFERRAL_COORDINATOR` | `V` `E` | ORG |
| `REFERRING_DOCTOR` | `V` | SELF |

**Actions** — Share status · Download acknowledgement

**Reads** — Timeline - received, validated, scheduled, completed

**States** — Pending validation · Rejected with reason · Scheduled · Consultation complete

**Used by** — WF-007, WF-052

<a id="scr-pa-090"></a>
### `SCR-PA-090` · Corporate Eligibility Check

**Module** `M01` · **First defined** WF-008 · **Uses** 1 · **Roles** 8

Checks whether an employee is covered by a corporate contract, and for what.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `X` | BRANCH |
| `BILLING_EXECUTIVE` | `V` | BRANCH |
| `CORPORATE_HR` | `V` | ORG |
| `CORPORATE_RELATIONSHIP_MANAGER` | `V` `E` | ORG |
| `FINANCE_CONTROLLER` | `V` `R` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `INSURANCE_DESK` | `V` | BRANCH |
| `PATIENT` | `V` | SELF |

**Key content** — Employee ID · Corporate ID · Organisation name · Corporate contract ID · Department or cost centre

**Actions** — Verify employee · Check coverage · Request authorisation · Proceed to booking

**Reads** — Active contract · Employee eligibility · Covered services · Benefit limit versus consumed · Validity period

**States** — Eligible · Not eligible · Contract expired · Benefit exhausted · Authorisation required · Service not covered

**Used by** — WF-008

<a id="scr-pa-092"></a>
### `SCR-PA-092` · HR Corporate Dashboard

**Module** `M01` · **First defined** WF-008 · **Uses** 1 · **Roles** 5

Corporate client's own dashboard of authorisations and utilisation.

> Never carries clinical data — corporate contacts see entitlement, not diagnosis.

| Role | Verbs | Scope |
|---|---|---|
| `BILLING_EXECUTIVE` | `V` | BRANCH |
| `CORPORATE_HR` | `V` `C` `R` | ORG |
| `CORPORATE_RELATIONSHIP_MANAGER` | `V` `E` `R` | ORG |
| `FINANCE_CONTROLLER` | `V` `R` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` `S` | ORG |

**Key content** — Date range · Cost centre filter · Employee filter

**Actions** — Schedule for employee · Approve authorisation · Export utilisation

**Reads** — Appointment count and cost only - no specialty or diagnosis · Aggregate utilisation by cost centre · Authorisation queue

**States** — Privacy filter always active · Pending authorisations · Benefit limits approaching · Contract expiring

**Used by** — WF-008

<a id="scr-pa-100"></a>
### `SCR-PA-100` · Teleconsult Eligibility Check

**Module** `M01` · **First defined** WF-009 · **Uses** 1 · **Roles** 5

Decides whether a complaint is safe and suitable for teleconsultation.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` `E` `A` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` `S` | ORG |
| `NURSE` | `V` | DEPT |
| `PATIENT` | `V` | SELF |
| `TELEHEALTH_COORDINATOR` | `V` `E` | ORG |

**Key content** — Chief complaint · Symptoms · Current location for regulatory compliance

**Actions** — Check eligibility · Request clinician override · Book in-person instead

**Reads** — Specialty rules · Clinical guidelines · Doctor teleconsult support · Regulatory restrictions by location

**States** — Eligible · Not clinically appropriate · Restricted in jurisdiction · Doctor does not offer teleconsult · Clinician override applied - audited

**Used by** — WF-009

<a id="scr-pa-101"></a>
### `SCR-PA-101` · Device and Network Pre-check

**Module** `M01` · **First defined** WF-009 · **Uses** 1 · **Roles** 5

Tests camera, microphone and bandwidth before the consultation starts, not during it.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` `X` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `IT_ADMINISTRATOR` | `V` `R` | ORG |
| `PATIENT` | `V` `X` | SELF |
| `TELEHEALTH_COORDINATOR` | `V` | ORG |

**Actions** — Test camera · Test microphone · Test bandwidth · Retry

**Reads** — Device type · Operating system · Browser · Connection quality

**States** — Pass · Camera unavailable · Microphone unavailable · Bandwidth too low - offer audio only · Unsupported browser

**Used by** — WF-009

<a id="scr-pa-102"></a>
### `SCR-PA-102` · Virtual Waiting Room

**Module** `M01` · **First defined** WF-009 · **Uses** 1 · **Roles** 6

The virtual waiting room, with position, expected wait and a route to help.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` | ORG |
| `IT_ADMINISTRATOR` | `V` | ORG |
| `NURSE` | `V` | ASSIGNED |
| `PATIENT` | `V` | SELF |
| `TELEHEALTH_COORDINATOR` | `V` `E` | ORG |

**Actions** — Join · Leave · Chat with support · Re-run pre-check

**Reads** — Doctor status · Estimated wait · Queue position · Live connection quality

**States** — Waiting · Doctor ready · Doctor delayed · Connection degrading · Session expired

**Used by** — WF-009

<a id="scr-pa-103"></a>
### `SCR-PA-103` · Teleconsult Session

**Module** `M01` · **First defined** WF-009 · **Uses** 1 · **Roles** 4

The teleconsultation session itself — video, notes, prescribing, sharing.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED |
| `NURSE` | `V` `X` | ASSIGNED |
| `PATIENT` | `V` `X` | SELF |
| `TELEHEALTH_COORDINATOR` | `V` | ORG |

**Key content** — Consultation notes

**Actions** — Join · Mute · Camera toggle · Share document · Switch to audio only · End session · Escalate to in-person

**Reads** — Patient record · Uploaded documents · Prior consultations

**States** — Connecting · Active · Poor connection · Reconnecting · Dropped · Ended · Overran allocated time

**Used by** — WF-009

<a id="scr-pa-110"></a>
### `SCR-PA-110` · Home Visit Request and Location Validation

**Module** `M01` · **First defined** WF-010 · **Uses** 1 · **Roles** 4

Home visit request with address validation against serviceable areas.

| Role | Verbs | Scope |
|---|---|---|
| `DISPATCH_COORDINATOR` | `V` `C` `E` | ORG |
| `DOCTOR` | `V` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `PATIENT` | `V` `C` `E` | SELF |

**Key content** — Full address · GPS coordinates · Landmark · Floor or apartment · Contact person · Alternate contact number · Service type · Specialty · Urgency level · Preferred date and time · Preferred clinician

**Actions** — Validate address · Request visit · Save address

**Reads** — Service zone · Distance · Travel time · Accessibility · Service availability in zone

**States** — Validated · Outside service area · Address incomplete · Zone at capacity · Service not offered in this zone

**Used by** — WF-010

---

## `M02` · Outpatient (OPD)  ·  1 screens

<a id="scr-opd-001"></a>
### `SCR-OPD-001` · Patient Check-in

**Module** `M02` · **First defined** WF-031 · **Uses** 5 · **Roles** 6

Outpatient arrival check-in that converts a booking into a live encounter.

| Role | Verbs | Scope |
|---|---|---|
| `DEPARTMENT_COORDINATOR` | `V` `E` | DEPT |
| `DOCTOR` | `V` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `NURSE` | `V` `E` | DEPT |
| `PATIENT` | `V` `X` | SELF |
| `RECEPTIONIST` | `V` `C` `E` `A` `X` | BRANCH |

**Key content** — Arrival confirmation · Accompanying persons · Updated contact details · Arrival mode

**Actions** — Check in · Flag prerequisite · Override with reason · Mark ready · Re-queue late arrival · Convert to no-show

**Reads** — Appointment · Insurance verification result · Referral presence · Payment status · Required investigations · Consent currency · Clinician running late · Expected wait

**States** — Arrived · Checked in - flags raised · Ready · Late within grace · Late beyond grace - re-queued · No-show · Identity failure - blocked

**Used by** — WF-031, WF-032, WF-034, WF-037, WF-054

---

## `M03` · Emergency (ER)  ·  4 screens

<a id="scr-er-001"></a>
### `SCR-ER-001` · Emergency Arrival and Registration

**Module** `M03` · **First defined** WF-056 · **Uses** 4 · **Roles** 10

Emergency arrival and rapid registration, including unidentified patients.

> Unidentified patients get a generated ID plus a visual descriptor; two 'Unknown Male' in one bay is how blood reaches the wrong patient.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` `C` `E` | DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `JUNIOR_DOCTOR` | `V` `C` `E` | DEPT |
| `MEDICAL_RECORDS_OFFICER` | `V` `E` | ORG |
| `MEDICAL_SUPERINTENDENT` | `V` `E` `A` | ORG |
| `NURSE` | `V` `C` `E` | DEPT |
| `PARAMEDIC` | `V` `C` | DEPT |
| `RECEPTIONIST` | `V` `C` `E` | BRANCH |
| `SECURITY_OFFICER` | `V` | BRANCH |
| `TRIAGE_NURSE` | `V` `C` `E` | DEPT |

**Key content** — Arrival time - automatic · Mode of arrival - walk-in, ambulance, police, referral, brought dead · Accompanying persons · Identity status - identified, unidentified, partial · Visual descriptor · Wristband number · Presenting problem · Medico-legal flag · Incident details · Police information · Demographics - progressive

**Actions** — Create record · Generate unknown identifier · Match to pre-arrival notification · Merge identity · Complete registration · Flag medico-legal · Void with reason

**Reads** — Pre-arrival notifications · Possible identity matches · Prior attendances · Active alerts

**States** — Unidentified - care proceeding · Partially identified · Identified · Registration incomplete · Medico-legal - statutory obligations active · Brought dead · Left without being seen

**Used by** — WF-056, WF-057, WF-058, WF-060

<a id="scr-er-002"></a>
### `SCR-ER-002` · Triage

**Module** `M03` · **First defined** WF-058 · **Uses** 4 · **Roles** 7

Triage: acuity category, presenting complaint and initial observations.

> Triage category is deliberately not the same field as order priority — they answer different questions.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` `C` `E` `A` `X` | DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `JUNIOR_DOCTOR` | `V` `C` `E` `X` | DEPT |
| `NURSE` | `V` `E` | DEPT |
| `NURSE_INCHARGE` | `V` `C` `E` `A` `X` | DEPT |
| `QUALITY_MANAGER` | `V` `R` | ORG |
| `TRIAGE_NURSE` | `V` `C` `E` `X` | DEPT |

**Key content** — Presenting complaint · Structured scale inputs · Pain score · Mechanism of injury · High-risk features · Triage category - proposed, accepted or overridden with reason · Care area · Infection risk · Mobility

**Actions** — Triage · Retriage · Override category with reason · Assign care area · Activate emergency response · Escalate

**Reads** — Vitals · Allergies · Prior attendances · Maximum safe wait for category · Current department capacity · Retriage due

**States** — Awaiting triage · Triaged · Retriage overdue · Category overridden · Deteriorating · Care area assigned · Waiting beyond safe interval

**Used by** — WF-058, WF-060, WF-067, WF-074

<a id="scr-er-003"></a>
### `SCR-ER-003` · Emergency Activation

**Module** `M03` · **First defined** WF-058 · **Uses** 6 · **Roles** 12

Activates a time-critical team response — trauma, stroke, STEMI, cardiac arrest, rapid response.

> One activation screen for every protocol; the protocol is configuration, not a new screen.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `X` | ORG |
| `CARETAKER` | `V` `X` | SELF |
| `DOCTOR` | `V` `C` `E` `A` `X` | ASSIGNED, DEPT |
| `INTENSIVIST` | `V` `A` `X` | ORG |
| `JUNIOR_DOCTOR` | `V` `C` `X` | ASSIGNED, DEPT |
| `MEDICAL_SUPERINTENDENT` | `V` `R` | ORG |
| `NURSE` | `V` `C` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `C` `X` | DEPT |
| `PARAMEDIC` | `V` `C` `X` | DEPT |
| `QUALITY_MANAGER` | `V` `R` | ORG |
| `SURGEON` | `V` `X` | ORG |
| `TRIAGE_NURSE` | `V` `C` `X` | DEPT |

**Key content** — Activation type - trauma, cardiac arrest, stroke, STEMI, sepsis, obstetric · Criteria met · Activation level

**Actions** — Activate · Page team · Acknowledge · Assign role · Record arrival times · Stand down · Record as false activation

**Reads** — On-call team by role · Response times · Resource availability · Prior activation performance

**States** — Activated · Team assembling · Role unfilled · Team complete · Stood down · False activation - expected, not penalised

**Used by** — WF-058, WF-059, WF-101, WF-103, WF-142, WF-154

<a id="scr-er-004"></a>
### `SCR-ER-004` · Emergency Disposition

**Module** `M03` · **First defined** WF-075 · **Uses** 4 · **Roles** 7

Emergency disposition: admit, discharge, transfer, observe, or leave against advice.

> Boarding is an explicit state with its own clock, not an absence of decision.

| Role | Verbs | Scope |
|---|---|---|
| `DOCTOR` | `V` `C` `E` `A` `X` | DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `JUNIOR_DOCTOR` | `V` `C` `E` | DEPT |
| `MEDICAL_SUPERINTENDENT` | `V` `A` `R` | ORG |
| `NURSE` | `V` `E` | DEPT |
| `NURSE_INCHARGE` | `V` `E` | DEPT |
| `PATIENT` | `V` | SELF |

**Key content** — Disposition type - discharge, observe, admit, transfer out, LAMA, died · Clinical justification · Level of care required · Discharge criteria met · Follow-up plan · Safety-netting advice · Capacity assessment for LAMA

**Actions** — Set disposition · Request bed · Arrange transfer · Discharge · Record LAMA · Record death · Escalate for senior confirmation

**Reads** — Recent observations - mandatory · Pending results · Specialist advice · Bed availability · Boarding time

**States** — Pending · Decided - awaiting bed (boarding) · Admitted · Transferred · Discharged · LAMA · Died · Stale observations block discharge

**Used by** — WF-075, WF-076, WF-079, WF-104

---

## `M04` · Inpatient (IPD)  ·  4 screens

<a id="scr-ipd-001"></a>
### `SCR-IPD-001` · Admission and Ward Check-in

**Module** `M04` · **First defined** WF-083 · **Uses** 2 · **Roles** 8

Admits a patient to a bed and completes ward check-in.

| Role | Verbs | Scope |
|---|---|---|
| `BILLING_EXECUTIVE` | `V` `E` | BRANCH |
| `DOCTOR` | `V` `E` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `MATRON` | `V` `E` `A` | ORG |
| `NURSE` | `V` `C` `E` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `C` `E` `A` `X` | DEPT |
| `PATIENT` | `V` | SELF |
| `RECEPTIONIST` | `V` `C` `E` | BRANCH |

**Key content** — Admission type - elective, emergency, transfer, day case · Admitting consultant · Ward and bed · Admission diagnosis · Expected length of stay · Isolation requirement · Dietary requirement · Next of kin · Property and valuables · Payer and authorisation status

**Actions** — Accept admission · Allocate bed · Complete check-in · Record property · Request isolation · Escalate no bed

**Reads** — Transfer handover · Bed availability · Ward capability · Staffing ratio · Expected discharges today

**States** — Awaiting bed · Bed allocated · Patient arrived - handover pending · Admitted · Isolation pending · Financial flags raised - not blocking

**Used by** — WF-083, WF-084

<a id="scr-ipd-002"></a>
### `SCR-IPD-002` · Ward Round

**Module** `M04` · **First defined** WF-087 · **Uses** 7 · **Roles** 9

The ward round: review, plan, orders and documentation for each patient in turn.

| Role | Verbs | Scope |
|---|---|---|
| `CLINICAL_PHARMACIST` | `V` `C` | ORG |
| `DIETICIAN` | `V` `C` | ASSIGNED |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED |
| `INTENSIVIST` | `V` `C` `E` `X` | ASSIGNED |
| `JUNIOR_DOCTOR` | `V` `C` `E` | ASSIGNED |
| `MEDICAL_SUPERINTENDENT` | `V` `R` | ORG |
| `NURSE` | `V` `C` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `C` | DEPT |
| `PHYSIOTHERAPIST` | `V` `C` | ASSIGNED |

**Key content** — Examination · Impression · Plan changes · Expected discharge date confirmation

**Actions** — Start round · Review patient · Update plan · Order · Prescribe · Escalate · Confirm or revise EDD · Complete round

**Reads** — Overnight events · New results · Unactioned tasks · Medications due review · Vitals trend · Days since admission versus expected

**States** — Round in progress · Patient reviewed · Not reviewed today · EDD revised · Escalation raised

**Used by** — WF-087, WF-088, WF-100, WF-107, WF-132, WF-137, WF-142

<a id="scr-ipd-003"></a>
### `SCR-IPD-003` · Temporary Leave and Pass

**Module** `M04` · **First defined** WF-106 · **Uses** 1 · **Roles** 7

Authorised temporary leave from the ward, with return tracking.

| Role | Verbs | Scope |
|---|---|---|
| `BILLING_EXECUTIVE` | `V` | BRANCH |
| `CARETAKER` | `V` | SELF |
| `DOCTOR` | `V` `C` `E` `A` `X` | ASSIGNED |
| `NURSE` | `V` `E` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `C` `E` `X` | DEPT |
| `PATIENT` | `V` | SELF |
| `SECURITY_OFFICER` | `V` `X` | BRANCH |

**Key content** — Leave type - short pass, overnight, extended · Reason · Expected return · Accompanying person · Clinical fitness assessment · Risks explained · Take-home medication

**Actions** — Grant leave · Record departure · Record return · Extend leave · Convert to self-discharge · Report absconding

**Reads** — Clinical stability · Payer implications · Bed hold status · Medication schedule during leave

**States** — On leave - bed held · Overdue return - escalating · Returned · Converted to self-discharge · Absconded - safety incident

**Used by** — WF-106

<a id="scr-ipd-004"></a>
### `SCR-IPD-004` · Discharge Planning

**Module** `M04` · **First defined** WF-107 · **Uses** 4 · **Roles** 9

Discharge planning: readiness, blockers, owners and expected date.

> Medically fit is not discharge-ready; the gap between them is the discharge delay, and every blocker has an owner and a clock.

| Role | Verbs | Scope |
|---|---|---|
| `CLINICAL_PHARMACIST` | `V` `E` `A` | ORG |
| `DISCHARGE_COORDINATOR` | `V` `C` `E` `X` | DEPT |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `INTENSIVIST` | `V` `C` `E` `X` | ASSIGNED |
| `NURSE` | `V` `E` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `C` `E` `X` | DEPT |
| `PATIENT` | `V` | SELF |
| `PHYSIOTHERAPIST` | `V` `E` | ASSIGNED |

**Key content** — Expected discharge date · Discharge destination · Medically fit flag and timestamp · Discharge-ready flag and timestamp · Blockers with owner and clock · Package of care · Transport requirement · Equipment requirement · Family readiness

**Actions** — Set medically fit · Add or resolve blocker · Assign owner · Escalate · Confirm discharge-ready · Initiate discharge

**Reads** — EDD from admission · Therapy assessments · TTO status · Social care status · Delay reason and duration

**States** — Planning · Medically fit - not discharge-ready · Blocked with owner · Discharge-ready · Discharged · Delay attributed

**Used by** — WF-107, WF-108, WF-109, WF-144

---

## `M05` · Surgical & Critical Care  ·  9 screens

<a id="scr-icu-001"></a>
### `SCR-ICU-001` · Ventilation Management

**Module** `M05` · **First defined** WF-132 · **Uses** 1 · **Roles** 6

Ventilation management: mode, settings, weaning and extubation readiness.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `C` `E` `X` | ASSIGNED |
| `DOCTOR` | `V` `E` | ASSIGNED |
| `INTENSIVIST` | `V` `C` `E` `X` | ASSIGNED |
| `NURSE` | `V` `X` | ASSIGNED |
| `PHYSIOTHERAPIST` | `V` | ASSIGNED |
| `SYSTEM` | `C` | ORG |

**Key content** — Mode · Tidal volume · Rate · PEEP · FiO2 · Pressure support · Targets · Paired ABG per change · Weaning protocol status · Sedation score · Cuff pressure

**Actions** — Set · Adjust with rationale · Run sedation hold · Run spontaneous breathing trial · Assess extubation readiness · Extubate · Reintubate

**Reads** — Time-series of settings paired with justifying blood gas · Weaning trajectory · Days ventilated

**States** — Invasive · Non-invasive · Weaning · SBT in progress · Extubated · Reintubated - flagged · Prolonged ventilation

**Used by** — WF-132

<a id="scr-icu-002"></a>
### `SCR-ICU-002` · Haemodynamic and Organ Support

**Module** `M05` · **First defined** WF-132 · **Uses** 4 · **Roles** 9

Continuous and rate-controlled therapy: infusions, vasoactives and organ support.

> Scope extended beyond ICU at WF-159; aliased *Infusion & Organ Support*. A noradrenaline infusion has no doses, only a rate against a target.

| Role | Verbs | Scope |
|---|---|---|
| `BIOMEDICAL_ENGINEER` | `V` `R` | BRANCH |
| `CLINICAL_PHARMACIST` | `V` `E` `R` | ORG |
| `DOCTOR` | `V` `C` `E` `A` `X` | ASSIGNED |
| `INTENSIVIST` | `V` `C` `E` `A` `X` | ASSIGNED, DEPT |
| `NURSE` | `V` `C` `E` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `E` `A` `X` | DEPT |
| `PATIENT` | `V` | SELF |
| `QUALITY_MANAGER` | `V` `R` | ORG |
| `SYSTEM` | `C` | ORG |

**Key content** — Infusion · Concentration · Target parameter and range · Current rate · Titration history · Cumulative dose · Organ support type - vasopressor, inotrope, RRT, ECMO

**Actions** — Prescribe target range · Titrate within range · Escalate outside range · Wean · Stop

**Reads** — Cumulative dose over 24 hours · Titration frequency · Severity trajectory

**States** — Within target · Titrating · At ceiling - escalation required · Weaning · Off support

**Used by** — WF-132, WF-133, WF-134, WF-159

<a id="scr-ot-001"></a>
### `SCR-OT-001` · Surgical Planning

**Module** `M05` · **First defined** WF-114 · **Uses** 3 · **Roles** 6

Plans a surgical case: procedure, laterality, team, equipment, expected duration.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `E` `A` | ASSIGNED |
| `DOCTOR` | `V` `C` `E` | ASSIGNED |
| `NURSE` | `V` | DEPT |
| `OT_COORDINATOR` | `V` `E` | DEPT |
| `PATIENT` | `V` | SELF |
| `SURGEON` | `V` `C` `E` `X` | ASSIGNED |

**Key content** — Procedure - coded · Laterality and site · Urgency category · Estimated duration · Anaesthesia type · Required instrument sets · Implant or device · Imaging required · Blood products anticipated · Expected post-op destination · Special requirements

**Actions** — Plan · Revise · Cancel with reason · Request pre-op assessment · Escalate urgency

**Reads** — Diagnosis · Comorbidities · Prior surgery · Anticoagulation

**States** — Planned · Awaiting assessment · Assessed fit · Unfit - optimisation required · Ready to schedule · Cancelled

**Used by** — WF-114, WF-115, WF-121

<a id="scr-ot-002"></a>
### `SCR-OT-002` · OT Scheduling

**Module** `M05` · **First defined** WF-115 · **Uses** 2 · **Roles** 6

Builds and manages the theatre list against sessions and constraints.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `E` `A` | DEPT |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `NURSE_INCHARGE` | `V` `E` | DEPT |
| `OT_COORDINATOR` | `V` `C` `E` `A` `X` | DEPT |
| `STORE_MANAGER` | `V` `A` | BRANCH |
| `SURGEON` | `V` `C` `E` `X` | ASSIGNED |

**Key content** — Theatre · Date · Session · Case order · Team allocation · Estimated duration

**Actions** — Schedule · Reorder list · Reallocate team · Mark case ready or not ready · Cancel case with reason · Emergency insert

**Reads** — Per-case readiness checklist · Theatre availability and capability · Surgeon and anaesthetist availability · Instrument set availability · Implant reservation · Post-op bed forecast · Infection status · Historical duration accuracy

**States** — Listed - not ready · Listed and ready · In theatre · Completed · Cancelled same-day - reason mandatory · Overrun

**Used by** — WF-115, WF-121

<a id="scr-ot-003"></a>
### `SCR-OT-003` · Theatre Readiness and Turnover

**Module** `M05` · **First defined** WF-119 · **Uses** 3 · **Roles** 6

Theatre readiness, turnover and cleaning between cases.

| Role | Verbs | Scope |
|---|---|---|
| `BIOMEDICAL_ENGINEER` | `V` `E` `X` | BRANCH |
| `HOUSEKEEPING_SUPERVISOR` | `V` `E` `X` | BRANCH |
| `NURSE` | `V` `C` `E` `X` | DEPT |
| `NURSE_INCHARGE` | `V` `E` `A` `X` | DEPT |
| `OT_COORDINATOR` | `V` `E` `X` | DEPT |
| `STORE_MANAGER` | `V` `E` `A` | BRANCH |

**Key content** — Theatre · Cleaning status · Instrument sets sterile and available · Equipment checked · Staffing complete · Previous case cleared

**Actions** — Mark ready · Report equipment fault · Request turnover · Escalate staffing

**Reads** — Sterilisation status · Turnover time · Next case requirements

**States** — Not ready · Turnover in progress · Ready · Equipment fault · Staffing short

**Used by** — WF-119, WF-120, WF-121

<a id="scr-ot-004"></a>
### `SCR-OT-004` · Surgical Safety Checklist

**Module** `M05` · **First defined** WF-121 · **Uses** 2 · **Roles** 8

The procedure safety checklist — right patient, right site, right procedure, consent, team, equipment.

> Promoted to M00 in scope at WF-162: applies to any invasive procedure, not just theatre cases. Content scales per procedure class.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `C` `E` `X` | ASSIGNED |
| `DOCTOR` | `V` `C` `E` `X` | ASSIGNED |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `MEDICAL_SUPERINTENDENT` | `V` `A` `R` `S` | ORG |
| `NURSE` | `V` `C` `E` `X` | ASSIGNED |
| `NURSE_INCHARGE` | `V` `A` `X` | DEPT |
| `QUALITY_MANAGER` | `V` `R` | ORG |
| `SURGEON` | `V` `C` `E` `X` | ASSIGNED |

**Key content** — Sign-in items · Time-out items · Sign-out items · Per-role confirmation · Swab count · Instrument count · Sharps count · Deviation reason

**Actions** — Confirm own items · Complete phase · Block case on failed check · Record deviation with reason · Trigger imaging on count discrepancy

**Reads** — Identity, site and procedure from SCR-OT-001 · Consent status · Allergies · Antibiotic timing · Imaging displayed

**States** — Sign-in complete · Time out in progress · Check failed - case blocked · Sign-out complete · Count discrepancy - imaging required · Deviation recorded with reason

**Used by** — WF-121, WF-162

<a id="scr-ot-005"></a>
### `SCR-OT-005` · Anaesthesia Record

**Module** `M05` · **First defined** WF-121 · **Uses** 2 · **Roles** 5

The anaesthesia record from pre-assessment through emergence.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `C` `E` `X` | ASSIGNED |
| `INTENSIVIST` | `V` | ASSIGNED |
| `NURSE` | `V` | ASSIGNED |
| `SURGEON` | `V` | ASSIGNED |
| `SYSTEM` | `C` | ORG |

**Key content** — Agents and doses · Airway management · Fluids · Blood products · Events · Annotations

**Actions** — Annotate · Record event · Hand over to recovery

**Reads** — Continuous vitals from devices at minute resolution · Pre-op assessment · Allergies

**States** — Pre-induction · Induction · Maintenance · Emergence · Handover to recovery

**Used by** — WF-121, WF-122

<a id="scr-ot-006"></a>
### `SCR-OT-006` · Intraoperative Record

**Module** `M05` · **First defined** WF-121 · **Uses** 2 · **Roles** 4

Intraoperative record: findings, steps, implants, counts, specimens, timings.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` | ASSIGNED |
| `DOCTOR` | `V` `C` `E` | ASSIGNED |
| `NURSE` | `V` `C` | ASSIGNED |
| `SURGEON` | `V` `C` `E` `X` | ASSIGNED |

**Key content** — Findings · Procedure performed · Technique · Implants used · Specimens taken · Blood loss · Complications · Closure · Post-op instructions

**Actions** — Record · Justify deviation from consent · Complete

**Reads** — Planned procedure from SCR-OT-001 · Consented procedure

**States** — In progress · Procedure differs from consented - justification required · Complete

**Used by** — WF-121, WF-123

<a id="scr-ot-007"></a>
### `SCR-OT-007` · Post-Anaesthesia Recovery

**Module** `M05` · **First defined** WF-126 · **Uses** 3 · **Roles** 4

Post-anaesthesia recovery with scored discharge criteria.

> Also serves procedural sedation recovery outside theatre.

| Role | Verbs | Scope |
|---|---|---|
| `ANAESTHETIST` | `V` `C` `E` `A` `X` | ASSIGNED |
| `INTENSIVIST` | `V` `A` `X` | DEPT |
| `NURSE` | `V` `C` `E` `X` | ASSIGNED |
| `SURGEON` | `V` | ASSIGNED |

**Key content** — Airway · Consciousness · Circulation · Oxygenation · Pain score · Nausea · Bleeding · Discharge criteria score

**Actions** — Assess · Score · Escalate · Discharge to ward, ICU or day case · Hold for bed

**Reads** — Anaesthesia record · Intraoperative events · Bed availability

**States** — Recovering · Criteria met - awaiting bed (boarding) · Discharged · Escalated to ICU · Complication

**Used by** — WF-126, WF-132, WF-162

---

## `M06` · Diagnostics & Therapeutics  ·  2 screens

<a id="scr-dx-001"></a>
### `SCR-DX-001` · Laboratory Workflow

**Module** `M06` · **First defined** WF-147 · **Uses** 6 · **Roles** 10

The laboratory pipeline: accession, adequacy, analysis, quality control, release.

> The first specimen-facing screen in the product — its unit of work is a specimen, not a patient.

| Role | Verbs | Scope |
|---|---|---|
| `CLINICAL_PHARMACIST` | `V` `X` `R` | ORG |
| `COMPLIANCE_OFFICER` | `V` `R` | ORG |
| `DEPARTMENT_COORDINATOR` | `V` `R` | DEPT |
| `DOCTOR` | `V` `X` | ASSIGNED |
| `INFECTION_CONTROL_NURSE` | `V` `X` `R` | ORG |
| `LAB_TECHNICIAN` | `V` `C` `E` `X` | DEPT |
| `PATHOLOGIST` | `V` `C` `E` `A` `X` `R` | DEPT, ORG |
| `QUALITY_MANAGER` | `V` `R` | ORG |
| `SURGEON` | `V` `X` | ASSIGNED |
| `SYSTEM` | `X` | ORG |

**Key content** — Specimen accession · Sample adequacy · Analysis · QC status · Result entry · Reference ranges by age and sex · Autoverification limits

**Actions** — Accession · Assess adequacy · Analyse · Enter result · Autoverify within limits · Verify and release · Amend · Reject specimen

**Reads** — Worklist by analyser and batch · Delta check against prior · QC results · Turnaround clock

**States** — Awaiting specimen · Accessioned · In analysis · QC failed - batch held · Awaiting verification · Released · Amended · Rejected specimen

**Used by** — WF-147, WF-148, WF-150, WF-151, WF-152, WF-165

<a id="scr-dx-002"></a>
### `SCR-DX-002` · Imaging Workflow

**Module** `M06` · **First defined** WF-147 · **Uses** 3 · **Roles** 6

The imaging pipeline: protocolling, justification, acquisition, dose, reporting.

> Provisional reads are attributed and discordance is tracked back to the person who acted.

| Role | Verbs | Scope |
|---|---|---|
| `DEPARTMENT_COORDINATOR` | `V` `E` `R` | DEPT |
| `DOCTOR` | `V` `C` `X` | ASSIGNED |
| `PATIENT` | `V` | SELF |
| `QUALITY_MANAGER` | `V` `R` | ORG |
| `RADIOGRAPHER` | `V` `C` `E` `X` | DEPT |
| `RADIOLOGIST` | `V` `C` `E` `A` `X` `R` | DEPT, ORG |

**Key content** — Protocol · Acquisition parameters · Technologist notes · Radiation dose · Image quality · Structured report

**Actions** — Protocol study · Acquire · Flag repeat · Report · Provisional read · Add addendum · Compare with priors

**Reads** — Modality worklist · Reporting queue by urgency · Prior studies · Cumulative radiation dose

**States** — Scheduled · Patient not attended · Acquired · Repeat required · Awaiting report · Provisional read · Reported · Addendum

**Used by** — WF-147, WF-148, WF-149

---

## `M08` · Revenue Cycle  ·  6 screens

<a id="scr-bil-001"></a>
### `SCR-BIL-001` · Payment Checkout

**Module** `M08` · **First defined** WF-001 · **Uses** 9 · **Roles** 6

Takes a payment through any channel and returns a definitive outcome.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `X` | BRANCH |
| `CARETAKER` | `V` `X` | SELF |
| `CASHIER` | `V` `E` `X` | BRANCH |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `PATIENT` | `V` `X` | SELF |
| `RECEPTIONIST` | `V` `X` | BRANCH |

**Key content** — Payment method · Insurance details · Corporate details

**Actions** — Pay · Retry · Abandon

**Reads** — Consultation fee · Discounts · Insurance eligibility

**States** — Gateway decline · Timeout · Partial payment

**Used by** — WF-001–WF-011 · 9 workflows

<a id="scr-bil-002"></a>
### `SCR-BIL-002` · Charge Summary and Receipt

**Module** `M08` · **First defined** WF-002 · **Uses** 16 · **Roles** 11

Itemised charge summary and the receipt the patient keeps.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `R` | BRANCH |
| `BILLING_EXECUTIVE` | `V` `C` `E` `R` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` `C` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` `C` `E` | ORG |
| `CARETAKER` | `V` `R` | SELF |
| `CASHIER` | `V` `C` `E` `R` | BRANCH |
| `DISPATCH_COORDINATOR` | `V` `C` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `INSURANCE_DESK` | `V` `E` | BRANCH |
| `PATIENT` | `V` `R` | SELF |
| `RECEPTIONIST` | `V` `C` `R` | BRANCH |

**Key content** — Discount reason · Corporate reference · Insurance reference

**Actions** — Apply discount · Print receipt · Email receipt

**Reads** — Registration fee · Consultation fee · Corporate discount · Insurance eligibility · Follow-up pricing · Package rates

**States** — Discount requires approval · Insurance rejected · Partial payment

**Used by** — WF-002–WF-112 · 16 workflows

<a id="scr-bil-003"></a>
### `SCR-BIL-003` · Payment Link Generation and Status

**Module** `M08` · **First defined** WF-003 · **Uses** 2 · **Roles** 7

Generates and tracks a payment link for remote or deferred payment.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` `X` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` `C` `X` | ORG |
| `CALL_CENTRE_SUPERVISOR` | `V` `C` `X` `R` | ORG |
| `CARETAKER` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `PATIENT` | `V` | SELF |
| `SYSTEM` | `C` `X` | ORG |

**Key content** — Amount · Channel - SMS, email, WhatsApp · Link expiry

**Actions** — Generate link · Resend · Cancel link · Mark paid offline

**Reads** — Charge summary · Delivery status · Payment status

**States** — Link sent · Awaiting payment · Paid · Expired · Failed · Slot hold pending payment

**Used by** — WF-003, WF-004

<a id="scr-bil-010"></a>
### `SCR-BIL-010` · Insurance Authorisation Check

**Module** `M08` · **First defined** WF-007 · **Uses** 7 · **Roles** 8

Checks insurance eligibility and obtains pre-authorisation.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `BILLING_EXECUTIVE` | `V` `E` | BRANCH |
| `DISPATCH_COORDINATOR` | `V` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `INSURANCE_DESK` | `V` `C` `E` `A` `X` | BRANCH |
| `PATIENT` | `V` | SELF |
| `RECEPTIONIST` | `V` `X` | BRANCH |
| `REFERRAL_COORDINATOR` | `V` | ORG |

**Key content** — Insurance provider · Policy number · Referral authorisation number · Corporate reference

**Actions** — Verify · Submit pre-authorisation · Record approval or denial

**Reads** — Eligibility · Coverage limits · Authorisation status

**States** — Verified · Denied · Pending insurer response · Expired authorisation

**Used by** — WF-007, WF-010, WF-029, WF-030, WF-031, WF-083, WF-115

<a id="scr-bil-011"></a>
### `SCR-BIL-011` · Corporate Authorisation Request and Status

**Module** `M08` · **First defined** WF-008 · **Uses** 1 · **Roles** 8

Corporate authorisation request and its approval status.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` | BRANCH |
| `BILLING_EXECUTIVE` | `V` `E` | BRANCH |
| `CORPORATE_HR` | `V` `C` `A` | ORG |
| `CORPORATE_RELATIONSHIP_MANAGER` | `V` `E` | ORG |
| `FINANCE_CONTROLLER` | `V` `R` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `A` | ORG |
| `INSURANCE_DESK` | `V` `A` | BRANCH |
| `PATIENT` | `V` | SELF |

**Key content** — Requested service · Justification · Urgency

**Actions** — Submit · Approve · Deny with reason · Escalate · Withdraw

**Reads** — Approver · SLA clock · Request history

**States** — Pending · Approved · Denied with reason · SLA breached · Expired · Withdrawn

**Used by** — WF-008

<a id="scr-bil-020"></a>
### `SCR-BIL-020` · Refund and Billing Adjustment

**Module** `M08` · **First defined** WF-011 · **Uses** 4 · **Roles** 7

Refunds and billing adjustments with reason and approval.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `C` | BRANCH |
| `BILLING_EXECUTIVE` | `V` `C` `E` `A` | BRANCH |
| `CALL_CENTRE_AGENT` | `V` | ORG |
| `CARETAKER` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `A` `R` | ORG |
| `PATIENT` | `V` | SELF |
| `RECEPTIONIST` | `V` | BRANCH |

**Key content** — Refund method · Adjustment reason

**Actions** — Calculate · Initiate refund · Apply fee · Approve · Waive fee - requires approval

**Reads** — Original payment · Cancellation fee per policy · Price difference · Outstanding balance · Corporate or insurance implications

**States** — Refund due · Fee deducted · No refund - outside window · Corporate visit - no patient refund · Processing · Failed

**Used by** — WF-011, WF-012, WF-013, WF-014

---

## `M09` · Supply Chain  ·  1 screens

<a id="scr-scm-001"></a>
### `SCR-SCM-001` · Equipment and Supply Reservation

**Module** `M09` · **First defined** WF-010 · **Uses** 15 · **Roles** 9

Reserves equipment, consumables and supplies against a scheduled activity.

| Role | Verbs | Scope |
|---|---|---|
| `AMBULANCE_COORDINATOR` | `V` | ORG |
| `BIOMEDICAL_ENGINEER` | `V` `E` `X` | BRANCH |
| `DISPATCH_COORDINATOR` | `V` `C` `X` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `R` | ORG |
| `LAB_TECHNICIAN` | `V` `E` `X` | DEPT |
| `NURSE` | `V` `X` | ASSIGNED |
| `PHARMACY_STOREKEEPER` | `V` `E` `X` | BRANCH |
| `SAMPLE_COLLECTOR` | `V` `X` | ASSIGNED |
| `STORE_MANAGER` | `V` `C` `E` `D` `A` `X` `R` | BRANCH |

**Key content** — Item · Quantity · Visit reference

**Actions** — Reserve · Issue · Return · Mark consumed · Report damage

**Reads** — Stock levels · Expiry dates · Diagnostic kits · Vaccines · Medical devices · Sample collection materials · PPE

**States** — Reserved · Issued · Out of stock · Expiring soon · Not returned · Cold chain breach

**Used by** — WF-010–WF-163 · 15 workflows

---

## `M11` · Administration & Governance  ·  11 screens

<a id="scr-adm-001"></a>
### `SCR-ADM-001` · Provider Schedule Configuration

**Module** `M11` · **First defined** WF-001 · **Uses** 5 · **Roles** 4

Configures provider schedules, session templates and clinic patterns.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `E` `A` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` `E` | DEPT |
| `DOCTOR` | `V` `E` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `C` `E` `D` `S` | ORG |

**Key content** — Slot duration per doctor · Capacity per slot · Booking window · Holiday calendar · Referral mandatory by specialty · Advance payment rules · Cancellation deadline

**Actions** — Save · Publish

**Reads** — Leave sync from HR

**States** — Unpublished changes · Conflicts with existing bookings

**Used by** — WF-001, WF-016, WF-017, WF-019, WF-020

<a id="scr-adm-002"></a>
### `SCR-ADM-002` · IVR and Call Routing Configuration

**Module** `M11` · **First defined** WF-003 · **Uses** 1 · **Roles** 3

Configures IVR menus and call routing rules.

| Role | Verbs | Scope |
|---|---|---|
| `CALL_CENTRE_SUPERVISOR` | `V` `E` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `C` `E` `D` `S` | ORG |
| `IT_ADMINISTRATOR` | `V` `E` `S` | ORG |

**Key content** — Language options · Menu tree · Routing rules · Queue overflow policy · Business hours · Callback policy

**Actions** — Save · Publish · Test call flow

**Reads** — Current call volumes per route

**States** — Unpublished changes · Route with no agents assigned

**Used by** — WF-003

<a id="scr-adm-003"></a>
### `SCR-ADM-003` · Chatbot Flow and Template Configuration

**Module** `M11` · **First defined** WF-004 · **Uses** 1 · **Roles** 3

Configures chatbot flows and message templates.

| Role | Verbs | Scope |
|---|---|---|
| `CALL_CENTRE_SUPERVISOR` | `V` `E` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `C` `E` `D` `S` | ORG |
| `IT_ADMINISTRATOR` | `V` `E` `S` | ORG |

**Key content** — Flow steps · Message templates · Quick replies · NLU intents · Fallback rules · Escalation thresholds · Language variants

**Actions** — Save · Publish · Test flow · Submit template for approval

**Reads** — Template approval status · Intent coverage

**States** — Unpublished changes · Template rejected by platform · Intent with no training data

**Used by** — WF-004

<a id="scr-adm-004"></a>
### `SCR-ADM-004` · Kiosk Fleet Management

**Module** `M11` · **First defined** WF-006 · **Uses** 1 · **Roles** 4

Manages the kiosk fleet — health, version, location, downtime.

| Role | Verbs | Scope |
|---|---|---|
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` `S` | ORG |
| `IT_ADMINISTRATOR` | `V` `E` `R` `S` | ORG |
| `MAINTENANCE_TECH` | `V` `E` | BRANCH |
| `RECEPTIONIST` | `V` | BRANCH |

**Key content** — Kiosk ID · Branch · Location

**Actions** — Restart · Take offline · Push update · Acknowledge alert

**Reads** — Uptime · Printer paper level · Scanner status · POS status · Touchscreen health · Software version · Usage volume

**States** — Kiosk offline · Printer out of paper · Scanner fault · Payment terminal fault · Update pending

**Used by** — WF-006

<a id="scr-adm-010"></a>
### `SCR-ADM-010` · Corporate Contract Management

**Module** `M11` · **First defined** WF-008 · **Uses** 1 · **Roles** 6

Corporate contract terms, entitlements and rate cards.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `BILLING_EXECUTIVE` | `V` | BRANCH |
| `CORPORATE_HR` | `V` | ORG |
| `CORPORATE_RELATIONSHIP_MANAGER` | `V` `C` `E` | ORG |
| `FINANCE_CONTROLLER` | `V` `E` `A` `R` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `C` `E` `D` `S` | ORG |

**Key content** — Organisation · Contract ID · Validity period · Covered services · Benefit limits · Cost centres · Pricing and tariff · Authorisation rules · Privacy settings

**Actions** — Create · Amend · Renew · Suspend · Approve - finance

**Reads** — Utilisation to date · Active employees · Invoicing status

**States** — Draft · Active · Expiring · Expired · Suspended · Pending finance approval

**Used by** — WF-008

<a id="scr-adm-012"></a>
### `SCR-ADM-012` · Service Area Configuration

**Module** `M11` · **First defined** WF-010 · **Uses** 1 · **Roles** 3

Defines serviceable areas for home and field services.

| Role | Verbs | Scope |
|---|---|---|
| `AMBULANCE_COORDINATOR` | `V` | ORG |
| `DISPATCH_COORDINATOR` | `V` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `C` `E` `D` `S` | ORG |

**Key content** — Zone name · Boundary · Maximum travel time · Services offered · Capacity per day · Surcharge

**Actions** — Create · Edit · Activate · Suspend

**Reads** — Demand by zone · Utilisation

**States** — Active · Suspended · At capacity · Unserved demand

**Used by** — WF-010

<a id="scr-adm-020"></a>
### `SCR-ADM-020` · Holiday and Calendar Configuration

**Module** `M11` · **First defined** WF-019 · **Uses** 1 · **Roles** 5

Holiday and calendar configuration that every schedule inherits.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` `E` | DEPT |
| `DOCTOR` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `C` `E` `D` `S` | ORG |
| `HR_MANAGER` | `V` `E` | ORG |

**Key content** — Holiday name · Date or date range · Scope - org, region, branch, department · Holiday type - public, religious, regional, organisational, unplanned closure · Recurrence · Affected services · Emergency services exemption - locked on · Advance notice period

**Actions** — Create · Edit · Preview impact · Publish · Cancel holiday · Declare unplanned closure

**Reads** — Appointments affected by date and department · Provider schedules affected · Staff entitlement implications

**States** — Draft · Published · Retroactive - conflicts pending · Unplanned - immediate · Cancelled

**Used by** — WF-019

<a id="scr-adm-021"></a>
### `SCR-ADM-021` · Leave Conflict Resolution

**Module** `M11` · **First defined** WF-020 · **Uses** 1 · **Roles** 5

Resolves conflicts when leave collides with booked capacity.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` `E` `X` | BRANCH |
| `DEPARTMENT_COORDINATOR` | `V` `E` `X` | DEPT |
| `DOCTOR` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `E` `R` | ORG |
| `HR_MANAGER` | `V` | ORG |

**Key content** — Resolution action per appointment · Reassignment target · Patient message

**Actions** — Reassign to another clinician · Reschedule same clinician · Reschedule any clinician · Cancel with refund · Bulk apply · Escalate

**Reads** — Leave record and dates · Affected appointments with clinical context · Mid-treatment flag · Same-specialty availability · Patient contact preference

**States** — Unresolved · Partially resolved · Resolved · Leave starts within 48h with unresolved conflicts · Emergency leave - no notice

**Used by** — WF-020

<a id="scr-adm-022"></a>
### `SCR-ADM-022` · Priority and Reserved Capacity Configuration

**Module** `M11` · **First defined** WF-021 · **Uses** 2 · **Roles** 5

Configures priority classes and capacity reserved for them.

| Role | Verbs | Scope |
|---|---|---|
| `APPOINTMENT_DESK` | `V` | BRANCH |
| `CORPORATE_RELATIONSHIP_MANAGER` | `V` `E` | ORG |
| `DEPARTMENT_COORDINATOR` | `V` `E` | DEPT |
| `DOCTOR` | `V` | SELF |
| `HOSPITAL_ADMINISTRATOR` | `V` `C` `E` `D` `S` | ORG |

**Key content** — Reserved capacity per department · Reserved capacity per clinician · Reserved capacity per session · Priority levels enabled · Release to general pool cut-off · Overbook limit · Displacement policy · Eligibility rules per priority level

**Actions** — Create · Edit · Publish · Simulate impact

**Reads** — Reserved versus used versus released · Priority demand by department · Displacement frequency

**States** — Draft · Published · Reserved capacity chronically unused · Overbook limit exceeded

**Used by** — WF-021, WF-024

<a id="scr-adm-030"></a>
### `SCR-ADM-030` · Identity Matching Configuration

**Module** `M11` · **First defined** WF-028 · **Uses** 1 · **Roles** 4

Tunes the identity matching thresholds behind duplicate detection.

| Role | Verbs | Scope |
|---|---|---|
| `DATA_PROTECTION_OFFICER` | `V` `R` | ORG |
| `HOSPITAL_ADMINISTRATOR` | `V` `C` `E` `S` | ORG |
| `IT_ADMINISTRATOR` | `V` `E` `S` | ORG |
| `MEDICAL_RECORDS_OFFICER` | `V` `R` | ORG |

**Key content** — Matching attributes and weights - name, DOB, mobile, government ID, address · Phonetic algorithm · Auto-merge threshold · Review threshold · Exclusion rules - twins, common names, shared mobile

**Actions** — Edit weights · Simulate against historical data · Publish · Open review queue

**Reads** — Candidate volume · False-positive rate from review outcomes · Unresolved backlog age

**States** — Draft · Published · Simulation pending · Candidate backlog growing · Threshold changed - review outcomes for drift

**Used by** — WF-028

<a id="scr-adm-040"></a>
### `SCR-ADM-040` · Clinical Decision Support Configuration

**Module** `M11` · **First defined** WF-042 · **Uses** 13 · **Roles** 5

Configures clinical decision support: rules, alert tiers, thresholds and override monitoring.

> Every alert type carries a measured override rate; an alert above threshold is flagged for retirement. An alert nobody acts on trains people to dismiss.

| Role | Verbs | Scope |
|---|---|---|
| `CLINICAL_PHARMACIST` | `V` `E` `R` | ORG |
| `IT_ADMINISTRATOR` | `V` `E` `S` | ORG |
| `MEDICAL_SUPERINTENDENT` | `V` `C` `E` `A` `R` `S` | ORG |
| `PATHOLOGIST` | `V` `E` `A` | ORG |
| `QUALITY_MANAGER` | `V` `E` `A` `R` | ORG |

**Key content** — Rule set · Rule severity · Suppression rules · Specialty overrides

**Actions** — Enable rule · Disable rule · Change severity · Review override rates

**Reads** — Alert firing frequency · Override rate per rule · Alert fatigue indicators

**States** — Active · Disabled - audited · High override rate - rule may be miscalibrated · Alert fatigue warning

**Used by** — WF-042–WF-165 · 13 workflows

---

## 5 · Conversational surfaces

Not screens. Message templates, quick replies and list responses inside a chat or voice channel — see conventions §6c.

| ID | Surface | Channel | Used by |
|---|---|---|---|
| `CNV-WA-001` | Welcome and Intent Menu | `WA` | WF-004 |
| `CNV-WA-002` | Identity Verification | `WA` | WF-004 |
| `CNV-WA-003` | Requirement Capture | `WA` | WF-004 |
| `CNV-WA-004` | Doctor and Slot Picker | `WA` | WF-004 |
| `CNV-WA-005` | Booking Summary and Confirm | `WA` | WF-004 |
| `CNV-WA-006` | Payment Link Message | `WA` | WF-004 |
| `CNV-WA-007` | Confirmation and Directions | `WA` | WF-004 |
| `CNV-WA-008` | Agent Handoff Notice | `WA` | WF-004 |
| `CNV-WA-009` | Reminders and Follow-up | `WA` | WF-004 |

---

## 6 · Service registry (non-UI)

Background capabilities every screen may call. No interface of their own.

| ID | Used by | Uses |
|---|---|---|
| `SVC-AUDIT` | WF-001–WF-165 · 164 workflows | 164 |
| `SVC-ANALYTICS` | WF-002–WF-165 · 160 workflows | 160 |
| `SVC-NOTIFICATION` | WF-001–WF-165 · 160 workflows | 160 |
| `SVC-EMR` | WF-002–WF-165 · 155 workflows | 155 |
| `SVC-CDS` | WF-037–WF-165 · 118 workflows | 118 |
| `SVC-SCHEDULING` | WF-001–WF-165 · 102 workflows | 102 |
| `SVC-INVENTORY` | WF-010–WF-165 · 81 workflows | 81 |
| `SVC-EPRESCRIPTION` | WF-009–WF-165 · 78 workflows | 78 |
| `SVC-BILLING` | WF-002–WF-125 · 73 workflows | 73 |
| `SVC-QUEUE` | WF-001–WF-086 · 47 workflows | 47 |
| `SVC-REFERRAL` | WF-007–WF-112 · 40 workflows | 40 |
| `SVC-WORKFORCE` | WF-010–WF-115 · 38 workflows | 38 |
| `SVC-CRM` | WF-001–WF-030 · 19 workflows | 19 |
| `SVC-AUTHORIZATION` | WF-001–WF-026 · 16 workflows | 16 |
| `SVC-IDENTITY` | WF-001–WF-056 · 14 workflows | 14 |
| `SVC-PAYMENT-GATEWAY` | WF-001–WF-014 · 12 workflows | 12 |
| `SVC-DOCUMENT` | WF-007–WF-055 · 11 workflows | 11 |
| `SVC-INSURANCE` | WF-007, WF-010, WF-027, WF-029, WF-030, WF-031, WF-032 | 7 |
| `SVC-ROUTING` | WF-010, WF-075, WF-076, WF-077, WF-078, WF-079 | 6 |
| `SVC-CONSENT` | WF-009, WF-010 | 2 |
| `SVC-GEO` | WF-010, WF-032 | 2 |
| `SVC-KIOSK` | WF-006, WF-032 | 2 |
| `SVC-PUSH` | WF-005, WF-032 | 2 |
| `SVC-CALENDAR` | WF-005 | 1 |
| `SVC-CONVERSATIONAL-AI` | WF-004 | 1 |
| `SVC-CORPORATE` | WF-008 | 1 |
| `SVC-PRINTER` | WF-006 | 1 |
| `SVC-TELEMEDICINE` | WF-009 | 1 |
| `SVC-TELEPHONY` | WF-003 | 1 |
| `SVC-WHATSAPP` | WF-004 | 1 |

---

## 7 · Verb and scope key

| Verb | Meaning |
|---|---|
| `V` | View |
| `C` | Create |
| `E` | Edit |
| `D` | Delete |
| `A` | Approve |
| `X` | Execute |
| `R` | Report |
| `S` | Settings |

| Scope | Meaning |
|---|---|
| `SELF` | Own record only |
| `ASSIGNED` | Patients assigned to this person |
| `DEPT` | One department or unit |
| `BRANCH` | One site |
| `ORG` | The whole organisation |
| `TENANT` | An external organisation, its own data only |
| `ALL` | Unrestricted — system actors only |

---

<!-- MANUAL:START -->





























## Refactor log

Evidence the IA was reasoned about rather than accumulated.

| # | At | Change | Trigger | Reasoning |
|---|---|---|---|---|
| R1 | WF-004 | `SCR-PA-042` → **`SCR-PLT-040`** Channel Performance Dashboard (M01 → M00) | WF-004 needed the same dashboard with chat metrics | A second would have implied a third for OPD, a fourth for lab. Generalised to one channel-configurable screen. `SCR-PA-042` retained as alias, never reused. |
| R2 | WF-004 | *Not* creating `SUPPORT_AGENT` / `SUPPORT_SUPERVISOR` | Source named "Live Customer Support Agent", "Customer Support Supervisor" | Permissions identical to `CALL_CENTRE_AGENT` / `CALL_CENTRE_SUPERVISOR`. Job titles, not permission roles. Read as *contact centre agent — voice and chat*. |
| R3 | WF-004 | Introduced `CNV-` artifact type | WhatsApp surfaces are message templates, not screens | Registering them as `SCR-` would have put nine fake screens in the registry that a UI designer would try to mock up. |
| R4 | WF-008 | Added `TENANT` scope | `CORPORATE_HR` needed "their own company" scope — not expressible in `SELF/DEPT/BRANCH/ORG` | Applies to `CORPORATE_HR`, `TPA_AGENT`, `VENDOR`, `REFERRING_DOCTOR`. Registered before D08/D09 need it. |
| R5 | WF-008 | Four source actors → one existing role + one new | HR Rep, Corporate Health Coordinator, Corporate Administrator, Occupational Health Officer | First three have identical permissions → `CORPORATE_HR`. Only `CORPORATE_RELATIONSHIP_MANAGER` (hospital-side) was genuinely new. |
| R7 | WF-010 | **Consolidation pass.** Promotions to `M00`: `SCR-PA-031`→`SCR-PLT-100` Token & Queue · `SCR-PA-032`→`SCR-PLT-101` Queue Display · `SCR-PA-060`→`SCR-PLT-110` Patient Home Dashboard · `SCR-PA-070`→`SCR-PLT-120` Shared Terminal Session Shell · `SCR-PA-111`→`SCR-PLT-090` Dispatch Console · `SCR-PA-112`→`SCR-PLT-091` Field Worker App · `SCR-PA-113`→`SCR-PLT-092` Visit Tracking. **Merges:** `SCR-PA-033`→`SCR-PA-020` (Appointment **and Capacity** Dashboard) · `SCR-PA-050`→`SCR-PA-040` (Contact Centre Console, channel modes) · `SCR-PA-091`→`SCR-PLT-110` (benefits as conditional section). | Standing rule adopted: consolidate unless the distinction materially affects hospital functioning | 60 → 57 screens, `M00` 12 → 19. Front-desk vs appointment dashboard, and voice vs chat console, were organisational distinctions with no operational consequence. Mobile-workforce and queue screens are needed by D03/D06/D09/D10 — promoting now avoids four re-registrations later. |
| R10 | WF-016 | **Provider-schedule cluster collapsed.** WF-016 + WF-017 + WF-018 → `SCR-ADM-001` Provider Schedule Configuration (renamed from "Slot & Schedule Configuration") plus existing block/unblock on `SCR-PA-021`. Only WF-019 (holidays) and WF-020 (leave conflict) earned new screens. | Five source workflows describing one configuration surface | Slot creation is what a *published schedule does*, not a task a human performs. Blocking a Tuesday happens on the calendar you're looking at. Five admin screens would give five places to define "when is this doctor available" — they would disagree within a year. **Five workflows, two new screens.** |
| R11 | WF-021 | **Priority cluster collapsed.** WF-021 + WF-024 + WF-025 (scheduling half) → one `SCR-ADM-022` Priority & Reserved Capacity Configuration with a five-level closed vocabulary `P1`–`P5`. WF-026 Emergency Override → `SCR-PLT-080` break-glass mode, **zero new screens**. | Four source workflows describing one prioritisation mechanism | Clinical, regulatory, contractual and VIP priority are *reasons to rank higher*, not different mechanisms. Four priority systems would give four answers to "who is more urgent", which in a hospital is not cosmetic. **Hard rule adopted: clinical priority always outranks commercial priority — `P1` displaces VIP, never the reverse, and it is not configurable.** |
| R12 | WF-022 | **WF-023 Auto Slot Reallocation folded into `SCR-PA-012` Waitlist Management.** | A waitlist that doesn't automatically fill freed slots is just a list of disappointed people | Reallocation *is* the waitlist working. Separating them would give two ranking implementations that drift. The engine is `SVC-SCHEDULING`; `SCR-PA-012` is the human surface for seeing and overriding it. |
| R14 | WF-027 | **WF-027, 029, 030 register zero screens.** Existing Patient Search → `SCR-PLT-011`. Referral Validation → `SCR-PA-080`. Insurance Eligibility Check → `SCR-BIL-010`. | Three source workflows describing capabilities already built | The source frames these as distinct workflows because they are distinct *operational moments*. In the product they are the same screens invoked at a different point in the journey. Eligibility checking alone is now called from four places — one screen, four triggers. |
| R15 | WF-028 | **`SCR-ADM-030` Identity Matching Configuration created** — the one piece of config that earned its own screen | Matching thresholds are a patient-safety control in both directions | Too loose merges two people into one chart; too tight fragments one person across several. Both hurt patients. **Decision: tune toward under-merging** — a fragmented record is recoverable, a wrong merge is not. Auto-merge only on exact government ID + name + DOB; everything else is human-reviewed. |
| R16 | WF-034 | **OPD queue cluster collapsed.** WF-033 (token) → existing `SCR-PLT-100`. WF-034/035/036 → one `SCR-PLT-102` Queue Management Console. | Four source workflows describing one waiting room | Splitting generation, assignment, movement and monitoring would make a coordinator alt-tab between four views of the same queue. **Four workflows, one new screen.** Also caught a naming collision: WF-036 "Waiting List Management" is unrelated to `SCR-PA-012` Waitlist Management (WF-022) — one is patients waiting *today*, the other patients waiting for a *future appointment*. |
| R18 | WF-037 | **Clinical safety spine registered directly to `M00`.** `SCR-PLT-140` Vitals · `SCR-PLT-141` Allergy & Adverse Reaction · `SCR-PLT-142` Medication Reconciliation. Only the OPD shell `SCR-OPD-010` stayed in `M02`. | The source scopes these to outpatient assessment; they happen in every care setting | Vitals are taken in ER triage, ward rounds, ICU, pre-op, recovery and home visits. Allergies are read by every prescription, dispense, anaesthetic and contrast study. Reconciliation happens at every transition of care. Registering them under `M02` would have meant rebuilding each **five more times** in D03–D07. |
| R19 | WF-042 | **Clinical record screens to `M00`.** `SCR-PLT-150` Clinical Note · `SCR-PLT-151` Diagnosis & Problem List. `SCR-OPD-020` Consultation Workspace is an `M02` shell that *composes* them. | Notes are written and diagnoses recorded in every clinical setting | The SOAP note is written in OPD, ward rounds, ER, post-procedure, ICU and discharge — same structure, same signing rules. Diagnosis flows to the problem list, discharge summary, **insurance claim** and disease statistics; D08 depends on it entirely. Core-and-shell applied to clinical work. |
| R20 | WF-045 | **Clinical Decision Support is a service, not a screen.** `SVC-CDS` surfaces inline; only governance (`SCR-ADM-040`) got a screen. | A separate decision-support screen would be a place nobody visits at the moment they need it | Alerts fire where decisions are made — interactions while prescribing, allergy conflicts while ordering. **What CDS needs is governance:** which rules are active, at what severity, and override-rate monitoring. A CDS that fires constantly gets clicked through reflexively, which is worse than nothing because it provides false assurance. |
| R22 | WF-047 | **Ordering collapsed to one screen, prescribing deliberately kept separate.** WF-047/048 (radiology, procedure — and lab) → `SCR-PLT-160` Order Entry with an `orderType`. WF-049 → `SCR-PLT-161` Prescription. Both `M00`. | Three source workflows describing one act; one describing a different one | Lab, imaging and procedure ordering differ in *field sets and safety checks*, not in act — a clinician ordering three things should not visit three screens. **Prescribing stays separate** because the safety machinery, legal weight, downstream path and failure modes all differ: a wrong test costs money, a wrong dose kills people. Merging would either burden test ordering with prescription logic or dilute prescription safety. |
| R23 | WF-051 | **Outbound referral is a separate screen from inbound.** `SCR-PLT-163` Referral Creation (`M00`) mirrors `SCR-PA-080` Referral Intake. WF-052 External is the same screen with `referralType`. | Opposite failure modes | Inbound asks *is this referral valid?* and protects the hospital from bad referrals. Outbound asks *what does the receiving clinician need to know?* and protects the patient from arriving with no context. Internal vs external differ in destination, not act — two screens would mean two places the clinical summary is written, and the external one (higher-risk) would get less attention. |
| R25 | WF-061 | **`SCR-OPD-010` Nursing Assessment promoted to `SCR-PLT-143` Clinical Assessment (`M02` → `M00`)** with an `assessmentType`. | ER, IPD, ICU and pre-op all need a structured clinical assessment | OPD nursing assessment, ER primary survey (ABCDE), ER secondary survey, ER nursing, IPD admission and pre-op assessment are the same act with different structures. Four modules would otherwise have built four assessment screens. Migrated across all existing notes. |
| R26 | WF-056 | **`M03` Emergency opened. WF-056 Arrival + WF-057 Registration + WF-060 Check-in → one `SCR-ER-001`.** | In an ED these happen *concurrently*, not sequentially | A crashing patient is registered while being resuscitated, by someone who isn't in the room. Modelling three sequential screens would model a hospital that doesn't exist. `SCR-ER-001` is a **progressive-disclosure record** that opens with almost nothing. **The whole D01 assumption inverts: treat → triage → register.** |
| R27 | WF-058 | **All code activations are one screen.** `SCR-ER-003` Emergency Activation covers trauma, cardiac arrest, stroke, STEMI, sepsis and obstetric haemorrhage. | Six activation types, one mechanism | Criteria met → team paged by role → arrivals tracked → clock started → stand-down. The criteria and team composition differ; the mechanism is identical. Six screens would mean six paging implementations and six sets of response metrics that cannot be compared. |
| R29 | WF-070 | **Blood gets its own screen when lab and imaging didn't.** `SCR-PLT-164` Blood Product Request & Transfusion (`M00`). | A distinct safety regime, like prescribing | Transfusing the wrong blood kills within minutes from a clerical error. The controls are unlike any other order: group and crossmatch, **two-person independent barcode bedside check**, cold chain with a clock, donor-to-recipient traceability, and reportable reactions. On a generic order screen these would be buried or forced onto every lab test. |
| R30 | WF-076 | **ER disposition collapsed to one decision.** WF-075/076/077/078/079 → `SCR-ER-004` Emergency Disposition, plus two `M00` promotions: `SCR-PLT-170` Bed & Area Management and `SCR-PLT-171` Patient Transfer & Handover. | Five source workflows describing branches of one decision | Discharge, observe, admit, transfer out, LAMA and death are outcomes of a single choice — separating them would make the clinician pick a workflow before picking an outcome. Bed management and transfer went straight to `M00` because D04 wards, D05 ICU and theatre recovery need the identical screens. **Five workflows, three new screens.** |
| R32 | WF-081 | **`SCR-OPD-030` Visit Closure → `SCR-PLT-181` Encounter Closure (`M02` → `M00`)** | ED and IPD both close encounters | Closure is closure. The block/warn split, auto-closure and reopen-as-addendum rules apply identically. Migrated across all notes. |
| R33 | WF-086 | **`SCR-OPD-020` Consultation Workspace → `SCR-PLT-190` Clinical Workspace (`M02` → `M00`)** | Third module to need it — flagged on the watch list at WF-063, triggered at WF-086 | OPD consultation, ED physician assessment and IPD admission clerking are the same act in different settings. `M02` now holds a single screen; the clinical work is all `M00`. |
| R34 | WF-083 | **`M04` Inpatient opened with only two module-specific screens.** `SCR-IPD-001` Admission & Ward Check-in and `SCR-IPD-002` Ward Round. Everything else is `M00`. | Bed management and transfer were pre-built at WF-076 | An entire care domain — 18 workflows — needed two module screens. The prediction at WF-076 that D04 would need `SCR-PLT-170` and `SCR-PLT-171` was correct. |
| R35 | WF-087 | **Four screens for what continuous care needs that episodic care didn't.** `SCR-PLT-191` Care Plan · `SCR-PLT-192` Nursing Care & Task Management · `SCR-PLT-193` Medication Administration Record — all `M00`. Only `SCR-IPD-002` Ward Round stayed in `M04`. | An admission is continuous care by a rotating team | One responsible clinician becomes many; one location becomes several; one note becomes hundreds. ICU, day care and rehab need the same three screens, so they went to `M00` on first registration. **The eMAR is the highest-risk screen in the module** — omission always requires a reason, barcode verification at administration, high-alert drugs need a second checker. |
| R37 | WF-101 | **Patient-safety spine to `M00`.** `SCR-PLT-201` Infection Prevention & Isolation and `SCR-PLT-200` Safety Risk & Incident Management. Rapid response added **zero** screens — it is `SCR-ER-003` Emergency Activation with a lower threshold. | Infection and safety span every care area | `SCR-ER-003` is now on its **third reuse** (trauma, cardiac arrest, rapid response) — the activation mechanism is holding. Infection status is the first flag whose value **constrains other screens hospital-wide**: bed allocation, transfer routing and theatre order all read it. |
| R38 | WF-107 | **Inpatient discharge collapsed to one screen.** WF-107/108/109/111/112 → `SCR-IPD-004` Discharge Planning plus existing closure and transfer screens. | Five source workflows, one process that starts at admission | **The key distinction added: *medically fit* and *discharge-ready* are separate states, and the gap between them is the delay.** Recording only "discharged" hides it; recording both makes visible whose delay it is — pharmacy, therapy, social care, transport or family. Every blocker gets an owner and a clock. |
| R40 | WF-115 | **`M05` Surgical opened. The booking core breaks for the second time.** `SCR-OT-001` Surgical Planning and `SCR-OT-002` OT Scheduling. | A theatre slot is a *simultaneous reservation of six independent resources* | Surgeon, anaesthetist, theatre with capability, instrument sets, implant, and a post-op bed — any one missing cancels the operation. **A theatre list is a constraint-satisfaction problem, not a calendar.** WF-010 broke `SCR-PA-005` because a home visit is a stop on a route; this breaks it for a different reason. |
| R41 | WF-121 | **Six intraoperative screens, two of them `M00`.** `SCR-OT-003` Theatre Readiness · `SCR-OT-004` Surgical Safety Checklist · `SCR-OT-005` Anaesthesia Record · `SCR-OT-006` Intraoperative Record · **`SCR-PLT-165` Implant & Device Registry** · **`SCR-PLT-166` Specimen Management**. | Implants and specimens outlive the operation by decades | An implant is read years later by radiology for MRI safety, by an ED treating an unconscious patient, and by a manufacturer during a recall. Specimens originate in theatre, endoscopy, clinic, bedside and radiology. Both are `M00`. |
| R43 | WF-132 | **Twenty-one ICU workflows produce four new screens.** `SCR-ICU-001` Ventilation · `SCR-ICU-002` Haemodynamic & Organ Support · `SCR-OT-007` PACU · `SCR-PLT-210` Goals of Care. | ICU changes the *intensity*, not the acts | Assessment, vitals, orders, prescriptions, notes, rounds, infection control, nutrition, transfer, discharge and death were all already modelled. **What genuinely didn't exist is organ support** — no other setting replaces a failing organ with a machine titrated minute by minute. |
| R44 | WF-132 | **Continuous infusions do not belong on the eMAR.** `SCR-ICU-002` is separate from `SCR-PLT-193`. | A noradrenaline infusion has no doses | The eMAR models discrete events — due, given, omitted. An infusion has a *rate* changing every few minutes against a target. Forcing it onto the eMAR would produce thousands of meaningless dose records or lose the titration entirely. **The ICU permission pattern falls out of this: the intensivist prescribes the target, the nurse titrates within it, and exceeding the range escalates rather than overrides.** |
| R45 | WF-142 | **`SCR-PLT-210` Goals of Care & Family Communication — `M00`.** | The most human workflow in the product and the easiest to render as a form | Treatment limits were set at WF-086 and read at WF-103, but in practice they are decided in a conversation, written in a note nobody re-reads, and contradicted at 3am. **Each intervention is recorded separately — "not for CPR" is routinely and dangerously read as "not for treatment".** The patient's documented wishes outrank family preference, structurally. |
| R42 | WF-118 | **The `SCR-PLT-070` consent taxonomy flagged at WF-009 resolves here.** | Surgical consent is the sixth consent type on one screen | Teleconsult, procedure, home care, data sharing, tissue retention and now surgical — all one screen with a `consentType` and versioned templates. The prediction at WF-009 that building consent five times would be a serious error was correct. |
| R39 | WF-106 | **`SCR-IPD-003` Temporary Leave & Pass — a genuinely new object.** | A patient absent but still admitted has no existing analogue | The bed is *held*, not released. The MAR shows *on leave* rather than a run of omissions. Medications are dispensed to take away. Overdue return escalates and converts to self-discharge. Absconding is a safety incident, distinguished from authorised leave. |
| R36 | WF-098 | **Diet is an order type, not its own screen.** `SCR-PLT-160` with `orderType = diet`. | A diet order has a start, a specification, a duration and a fulfilment — the shape of an order | The kitchen replaces the lab. **NPO status is the safety-critical case** and is surfaced prominently on the MAR, task board and bedside rather than buried in an order list. Enteral and parenteral nutrition route to `SCR-PLT-161` as prescriptions. |
| R31 | WF-066 | **Eight ER workflows registered zero screens.** Documentation, CDS, lab ordering, radiology ordering, medication, procedures, specialist consultation and monitoring were all already built. | The `M00` clinical spine is doing its job | This is the payoff from R18/R19/R22 — putting vitals, allergies, notes, diagnosis, orders and prescriptions in `M00` early. An entire clinical domain reused them with only context-specific deltas. Reuse ratio crossed **5.0** here. |
| R28 | WF-058 | **Triage category is kept distinct from `P1`–`P5` scheduling priority.** | They answer different questions | `P1`–`P5` asks *how soon relative to others waiting*. Triage category asks *how long can this person safely wait before deteriorating* — a clinical safety assessment with a defined maximum interval. The category maps onto priority for queueing, but **the category is what is recorded, audited and reported**. Collapsing them would make ED performance unmeasurable. |
| R24 | WF-054 | **WF-054 Completion + WF-055 Discharge → one `SCR-OPD-030` Visit Closure.** | Completion is the precondition for closure, in the same moment at the same desk | Two screens would produce a checklist somebody could pass and a closure action somebody else could take without reading it. **Key rule set here: only clinical-record completeness blocks closure; everything else warns** — block on what cannot be reconstructed later, warn on what can. A patient at the desk should not be held hostage to a billing code. |
| R21 | WF-042 | **Immutability is now a product principle.** Consent (`SCR-PLT-070`), allergies (`SCR-PLT-141`), clinical notes (`SCR-PLT-150`) and diagnoses (`SCR-PLT-151`) have **no `D` verb for any role**. | Fourth screen family to need it | Consent is superseded, allergies are refuted, notes are amended by addendum, diagnoses are ruled out. All preserve the reasoning trail. A clinical record that can be silently edited cannot be defended in a coroner's court. |
| R17 | WF-031 | **`M02` Outpatient opened with `SCR-OPD-001` Patient Check-in**; WF-032 Self Check-in adds zero screens | Check-in is where an appointment becomes an encounter | The most consequential state transition in the product. Self check-in is the same screen in patient-operator mode — two check-in screens would mean two places where the insurance re-verification rule lives. |
| R13 | WF-025 | **`SCR-PLT-130` Restricted Record Access created** — from the VIP workflow, but not for VIPs | High-profile records are a known breach vector; curious staff look | Break-glass record opening with mandatory reason, heightened audit, and privacy-officer alerting. Will be reused for **staff treated as patients**, sensitive cases, and legally protected records in D11. The scheduling half of VIP handling added no screens at all. |
| R9 | WF-011 | **WF-011, 012, 013, 014 collapsed into one screen** — `SCR-PA-011` Appointment Modification with `modificationType = RESCHEDULE \| CANCEL \| CHANGE_DOCTOR \| CHANGE_DEPARTMENT \| CHANGE_MODE \| CHANGE_LOCATION` | Four source workflows, one product capability | The source's own WF-011 §6 already lists "New Doctor" and "New Location" as reschedule inputs — WF-013/014 describe a subset under a different name. Four screens would mean four places to change the cancellation policy and four authorisation checks that drift. WF-005 §17 named "confusing appointment modification flows" as a top pain point; four flows is how you get there. **Three workflows, zero new screens.** |
| R8 | WF-010 | **`SCR-PLT-080` Approval Request & Decision** created; duplicate merge, capacity override, referral expiry override, and dispatch override all route through it | Five bespoke implementations of one pattern | Request → route to authority → approve/deny with reason → audit → unblock. One component, one audit shape, one place to change the rules. `SCR-BIL-011` Corporate Authorisation stays separate — an *external* approver with a contractual SLA blocking care is materially different. |
| R6 | WF-010 | Registry became a **generated artifact** | Hand-maintained registry drifted by WF-008 | With 433 workflows left, a manually-synced registry would be wrong more often than right. Now derived from the notes via `build_registry.py`. |

---

## Settled rules

| Rule | Settled at | Statement |
|---|---|---|
| **Operator mode is a session property** | WF-003 | Not a reason to fork a screen. Changes density, affordances, audit attribution — conditional rendering only. |
| **Core and shell** | WF-003 | `SCR-PA-005` + `SCR-PA-006` + `SCR-BIL-002` are the booking core. A shell is justified only when the channel has a first-class object with its own lifecycle. |
| **Screens vs surfaces** | WF-004 | A conversational turn is not a screen. `CNV-` is a distinct artifact type with its own design discipline. |
| **Reservation ≠ booking** | WF-004 | Where advance payment is mandatory, the slot is *reserved*; no appointment record exists until payment lands. Applies retroactively to WF-003. |
| **`SYSTEM` gets `X`, never `A` or `D`** | WF-004 | Automation executes; it does not authorise or destroy. |
| **Consent records are immutable** | WF-009 | Nobody gets `E` on `SCR-PLT-070`. Admins get `S` on *templates*, which is a different thing. |
| **Hardware failure degrades, never invalidates** | WF-006 | A booking that succeeded survives a printer that didn't. |
| **Coverage failure always falls back to self-pay** | WF-008 | A commercial problem must never block someone willing to pay for care. |
| **Care first, bill after** | WF-010 | Payment failure in the field does not stop the visit. |


---

## Decisions taken (previously open)

| Question | Decision | Rationale |
|---|---|---|
| `SCR-PA-033` vs `SCR-PA-020` | **Merged.** One Appointment & Capacity Dashboard with a live view mode. | Historical vs live is a filter, not a screen. |
| `SCR-OPD-020` Consultation Workspace | Used by `M03` already (WF-063). Promote to `M00` Clinical Workspace when D04 ward rounds need it? Or is a ward round structurally different? | D04 |
| `SCR-PA-040` vs `SCR-PA-050` | **Merged.** One Contact Centre Console with voice and chat modes. | §17 explicitly complains about channel fragmentation; two consoles would institutionalise it. |
| `SCR-PLT-110` App Home vs portal dashboard | **One screen, in `M00`.** Employee benefits is a conditional section. | Same data, same purpose, different device. |
| `SCR-PLT-070` consent taxonomy | **One screen, `consentType` parameter, versioned templates.** | Teleconsult, surgical, anaesthesia, data-sharing, research all need identical machinery. |
| `SCR-PLT-060` annotation modes | **One screen, pluggable annotation modes.** | Radiologist marking a lesion vs coordinator highlighting a line is a mode, not a screen. |
| `SCR-PLT-120` kiosk vs shared terminal | **Generalised** to Shared Terminal Session Shell. | Ward tablets and shared workstations need the same expire-and-clear behaviour. |
| `SYSTEM` attribution | **`SYSTEM:<service>` from now on.** | Costs nothing now; retrofitting at D06 would be painful. |
| `SCR-PLT-101` Queue Display privacy | **Token number + first initial only.** No name, no department. | Public unauthenticated screen in a waiting area. |
| Caller ≠ patient | **Relationship + consent recorded on the patient record**, verified via `SCR-PLT-012`. | Reused unchanged for paediatrics, geriatrics, ICU next-of-kin. |
| Staff safety (WF-010) | **Gap filled.** Lone-worker protocol on `SCR-PLT-091`: mandatory check-in/out, configurable check-in interval with escalation on miss, one-tap emergency, address risk-flagging, no-penalty abort. | Source gave it one line; the product needs the whole protocol. |
| `SCR-PA-103` Teleconsult Session module | **Stays in `M01` for now.** | Module label doesn't affect functioning; revisit only if D02 gives a reason. |

---

## Watch list

| Item | Question | Decide at |
|---|---|---|
| **Shared approval component** | Five override-with-approval patterns now exist (duplicate merge, capacity override, referral expiry, corporate auth, dispatch override). All want the same treatment. Build one `M00` component. | **WF-015 — overdue** |
| `SCR-PA-111` + `SCR-PA-112` | Mobile-workforce screens, not Patient Access. Ambulance (D03), home sampling (D06), maintenance (D09/D10) will all need them. Promote to `M00`. | D03 |
| `SCR-PA-031` Token & Queue | Now used by staff (WF-002) and patient (WF-006) channels. One more module → promote to `M00`. | D06 |
| `SCR-PA-103` Teleconsult Session | Probably belongs in `M02` OPD — booking ends when the patient joins. | D02 |
| `SCR-PA-033` Front Desk Dashboard | Distinct from `SCR-PA-020`, or 80% overlap? | WF-010 → **still open** |
| `SCR-OPD-020` Consultation Workspace | Used by `M03` already (WF-063). Promote to `M00` Clinical Workspace when D04 ward rounds need it? Or is a ward round structurally different? | D04 |
| `SCR-PA-040` vs `SCR-PA-050` | Unified omnichannel agent desktop? §17 "fragmented communication" argues for it. | after D02 |
| `SCR-PA-060` App Home Dashboard | Same screen as the future patient web-portal dashboard? Likely → promote to `M00`. | patient portal |
| `SCR-PA-070` Kiosk Session Shell | Session-expiry-and-clear pattern isn't kiosk-specific — shared ward tablets need it too. | D04/D06 |
| `SCR-PLT-070` consent taxonomy | Needs a `consentType` parameter + versioned templates before surgical (D05) and data-sharing (D11) consent. | WF-105 |
| `SCR-PLT-060` annotation modes | Radiologist marking a lesion ≠ coordinator highlighting a line. Pluggable annotation or it forks. | D06 |
| `SCR-PA-032` Queue Display | Unauthenticated public screen — privacy review. | D11 |
| Caller ≠ patient | Relationship + consent model (WF-003). Recurs in paediatrics, geriatrics, ICU next-of-kin. | D11 |
| `SYSTEM` attribution | Needs `SYSTEM:<service>` granularity once clinical automation arrives. | D06 |
| WhatsApp 24h window | Template inventory + approval lead time. | before WF-011/012 |
| **Staff safety (WF-010)** | Source gives it one line. Lone-worker protocol, check-in intervals, address risk-flagging deserve a proper section. **Gap in the source material.** | D10 |
| R46 | WF-148 | `SCR-DX-001` Laboratory Workflow + `SCR-DX-002` Imaging Workflow open `M06`; `SCR-PLT-167` Result Review & Acknowledgement promoted to `M00`. Diagnostics is the first specimen-facing module. |
| R47 | WF-160 | `SCR-PLT-168` Chemotherapy & High-Risk Protocol Therapy registered in `M00`. Separated from `SCR-PLT-161` for the same reason blood was: a distinct safety regime (BSA dosing, cumulative lifetime limits, triple independent check). |
| R48 | WF-164 | `SCR-PLT-211` Care Pathway & Longitudinal Management registered in `M00`. **The only screen not scoped to an encounter** — third time-scale after encounter and admission. Absorbs WF-170 Outcome Measurement. |
| R49 | WF-162 | `SCR-OT-004` Surgical Safety Checklist **promoted `M05` → `M00`**, aliased *Procedure Safety Checklist*. Wrong-site procedures happen outside theatres because checklist culture stops at the theatre door. Content scales per procedure class. |
| R50 | WF-159 | `SCR-ICU-002` scope extended beyond ICU to all continuous and rate-controlled therapy; aliased *Infusion & Organ Support*. ID retained — renaming would break every existing reference for no functional gain. |

---

## Modules not yet opened

`M02` OPD · `M03` Emergency · `M04` IPD · `M05` Surgical & Critical Care · `M06` Diagnostics · `M07` Pharmacy · `M10` Support & Ancillary




























<!-- MANUAL:END -->
