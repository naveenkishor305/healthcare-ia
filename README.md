# Hospital OS — Frontend MVP Prototype

A working frontend prototype of **Hospital OS**, the clinical-operations
platform that connects registration, consultation, diagnostics, medication
and billing around a single patient context.

Built with React 19 + Vite + TypeScript. Visual language and components come
from the [Spine Design System](https://github.com/naveenkishor305/spine-design-system)
(vendored under `src/design-system`, MIT).

> Prototype scope: role-based sign-in, role-aware workspaces, the Patient
> Management module, the Clinical module (vitals, orders & results,
> prescriptions, diagnoses) and the Diagnostics department workspace on
> local mock data. No backend, no real authentication, not production
> medical software.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build
npm run lint     # eslint
```

## Entry points

| Route | What it is |
| --- | --- |
| `/` | Intro — two buttons: **View the research** (`/research`) and **Open demo product** (`/login`) |
| `/research` | Hospital IA research pack: searchable index of 614 workflow files (164 detailed WF notes + 450 operational workflows), screen registry (117 screens), role registry (68 roles) |
| `/legacy` | Preserved IA & journey explorer canvas (architecture, journeys, screens, modules, roles) |
| `/login` | Role-selection sign-in for the demo product |
| `/app` | Hospital OS demo workspace (requires a selected role) |

The research index (`src/data/research-corpus.ts`, 614 workflows with parsed
detailed-note metadata) and screen catalog (`src/data/screen-registry.ts`,
all 117 screens) are generated from the Hospital IA pack
(`H:\ia\repomix-output.xml`); the full registries are preserved under
`research/hospital-ia-data/`.

AI surfaces are deterministic local drafts with Spine provenance labelling
(draft badge, source-traced, clinician must verify): the AI shift brief on
Overview and the AI record summary on each clinical record. No external
model is called and neither surface diagnoses.

## End-to-end flow

Open app → select role → enter Hospital OS → open Patients → search /
filter / sort / paginate → register patient → open profile → edit contact or
medical info → add clinical note → return to list.

## Roles

| Role | Permissions |
| --- | --- |
| Administrator | View + register patients, edit demographics, clinical oversight (read), system settings |
| Doctor | Full clinical: vitals, diagnoses, diagnostic orders & results, prescriptions, critical-result acknowledgment |
| Nurse | Vitals, clinical view, critical-result acknowledgment, patient medical info & notes |
| Diagnostics Staff | Lab & imaging queue: accept orders, process, record & verify results |
| Pharmacist | Dispensing queue: verify prescriptions, review allergy overrides, dispense |
| Billing Staff | Invoices, patient payments, insurance claims & decisions, AR aging |
| Receptionist | View + register patients, edit demographics (no clinical access) |
| Other Clinical Staff | Read-only patient + clinical access |

The model is grounded in the research role registry (`research/`): roles are
permission roles, switching is supported from the sidebar without re-login,
and new roles are added by extending `src/data/roles.ts` only.

## Project structure

```
src/
  app/            App composition and routes
  components/     App-level shared components (dialogs, link buttons)
  design-system/  Vendored Spine UI primitives + tokens (MIT)
  layouts/        Application shell (topbar, sidebar, session footer)
  modules/        Feature modules
    auth/           Role-selection login
    intro/          Public intro page (Research / Demo product buttons)
    research/       Research pack overview + workflow/screen explorers
    scheduling/     Appointment book, slot holds, walk-in queue tokens (WF-001–034)
    emergency/      Triage board (ESI/CTAS/Manchester), reassessment timers, pathways
    inpatient/      Ward bed board, fall risk, discharge stage tracker
    surgical/       Theatre list + gated WHO safety checklist, ICU severity
    legacy/         Lazy mount of the preserved IA research workspace
    dashboard/      Overview workspace
    patients/       List · Registration with duplicate detection (WF-28) ·
                    Archive/restore lifecycle · Profile (tabs) · Print summary
    clinical/       Worklist · Clinical record (vitals, orders & results,
                    prescriptions with allergy checking, diagnoses)
    diagnostics/    Lab & imaging queue: accept → process → verify results
    pharmacy/       Dispensing queue: verify prescriptions, allergy-override
                    review, dispense with audit trail
    billing/        Invoices & revenue cycle: payments, plans, adjustments,
                    insurance claims, AR aging, revenue analytics,
                    printable patient statements
    admin/          Staff directory, RBAC matrix, quality & compliance,
                    unified audit log, system controls
  data/           Mock data + role definitions
  state/          Session, patients store, toasts (React context)
  styles/         App layer extending Spine tokens
  types/          Domain types (Patient, …)
  utils/          Formatting + validation helpers
research/         Preserved IA tool + product research from earlier phases
```

Patients persist in `localStorage`; sessions in `sessionStorage`.
Administrators can reset demo data under **System settings**.

## Deferred to later phases

Appointments & scheduling, clinical records/orders, diagnostics, pharmacy,
billing, staff administration, real auth/APIs/integrations.
