import {
  Activity,
  ArrowRight,
  BedDouble,
  BookOpen,
  CalendarClock,
  ClipboardList,
  ExternalLink,
  FlaskConical,
  Pill,
  Receipt,
  Scissors,
  Settings,
  ShieldCheck,
  Siren,
  Stethoscope,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { LinkButton } from "../../components/LinkButton";
import { StatusBadge } from "../../design-system";
import { LOGIN_ROLE_ORDER, ROLE_DEFS } from "../../data/roles";

/**
 * Public intro — the front door of the Hospital OS demo.
 *
 * Two ways in, as directed: the research behind the product, or the
 * demo product itself. The layout follows the Spine Design System
 * overview pattern (spine-design-system.vercel.app): one operating
 * language for a whole hospital, identity anchored before every
 * action, safety expressed through hierarchy and language rather
 * than decorative colour.
 */

const QUEUE = [
  {
    task: "Acknowledge critical potassium result",
    context: "Meera Nair · Internal Medicine",
    due: "Due now · Awaiting acknowledgement",
    tone: "critical" as const,
    label: "Critical",
  },
  {
    task: "Complete consultation note",
    context: "Encounter OPD-26-08154",
    due: "Due 10:45 · Draft saved",
    tone: "warning" as const,
    label: "Draft",
  },
  {
    task: "Review medication interaction",
    context: "Amoxicillin · Penicillin allergy",
    due: "Blocked · Clinical review required",
    tone: "restricted" as const,
    label: "Review",
  },
];

const PRINCIPLES = [
  {
    term: "Patient context",
    word: "Persistent",
    text: "Identity, encounter, location and allergies stay visible before any consequential action.",
  },
  {
    term: "Safety signals",
    word: "Prioritised",
    text: "Critical results interrupt only when delay could cause harm — and always with ownership and a due time.",
  },
  {
    term: "Role ownership",
    word: "Explicit",
    text: "Every task names who must act, what is due, and what completes it. Work never disappears after a handoff.",
  },
  {
    term: "System state",
    word: "Recoverable",
    text: "Saved, syncing, blocked or offline — the state is visible, and interrupted work resumes without loss.",
  },
];

const MODULES = [
  { icon: Users, name: "Patients", text: "Registration with duplicate detection, archive/restore lifecycle, profile & print summary." },
  { icon: CalendarClock, name: "Scheduling", text: "Appointment book with managed slot holds, walk-in queue tokens and check-in (WF-001–034)." },
  { icon: Stethoscope, name: "Clinical", text: "Worklist, vitals, orders & results, prescriptions with allergy checking, diagnoses and AI record summary." },
  { icon: Siren, name: "Emergency", text: "Triage on one acuity scale (ESI/CTAS/Manchester), reassessment timers and trauma-pathway activation." },
  { icon: BedDouble, name: "Inpatient", text: "Ward bed board, fall-risk context and discharge readiness as an explicit stage tracker." },
  { icon: Scissors, name: "Surgical & ICU", text: "Theatre list, gated WHO Sign-In/Time-Out/Sign-Out checklist and ICU severity scores." },
  { icon: FlaskConical, name: "Diagnostics", text: "Lab & imaging queue: accept → process → verify results, critical-result acknowledgement." },
  { icon: Pill, name: "Pharmacy", text: "Dispensing queue with allergy-override review and a full audit trail." },
  { icon: Receipt, name: "Billing", text: "Invoices, payments, insurance claims, AR aging, revenue analytics, printable statements." },
  { icon: Settings, name: "Administration", text: "Staff directory, RBAC matrix, quality & compliance, unified audit log, system controls." },
];

export function IntroPage() {
  return (
    <div className="intro-shell">
      <header className="intro-topbar">
        <span className="app-brand">
          <Activity size={18} aria-hidden="true" />
          <strong>Hospital OS</strong>
          <span>Spine design system</span>
        </span>
        <StatusBadge tone="neutral" showDot>
          Fictional demonstration data
        </StatusBadge>
      </header>

      <main className="intro-wrap">
        <section className="intro-hero" aria-labelledby="intro-title">
          <div>
            <h1 id="intro-title" className="intro-title">
              One operating language for a whole hospital, not one department.
            </h1>
            <p className="intro-lede">
              Hospital OS is a role-aware clinical operations platform connecting
              patient access, consultation, diagnostics, medication and billing
              around a single patient context — without losing identity,
              ownership or system state. It is rebuilt here from the Hospital IA
              research pack and the Spine Design System: 443 workflows, 117
              distinct screens, one shared record.
            </p>

            <ul className="intro-facts" aria-label="Research base">
              <li>
                <strong>443</strong> workflows researched
              </li>
              <li>
                <strong>117</strong> distinct screens
              </li>
              <li>
                <strong>59</strong> roles in play
              </li>
              <li>
                <strong>7.42</strong> screen reuse ratio
              </li>
            </ul>

            <div className="intro-actions">
              <LinkButton
                to="/login"
                variant="primary"
                size="lg"
                endIcon={<ArrowRight size={16} aria-hidden="true" />}
              >
                Open demo product
              </LinkButton>
              <LinkButton
                to="/research"
                variant="secondary"
                size="lg"
                startIcon={<BookOpen size={16} aria-hidden="true" />}
              >
                View the research
              </LinkButton>
            </div>
            <p className="intro-note">
              Demo product: sign in by choosing a role — no password, mock data
              only. Research: the workflow pack, registries and IA explorer the
              product was built from.
            </p>
          </div>

          <figure className="intro-preview">
            <div className="preview-head">
              <span className="preview-title">
                <ClipboardList size={15} aria-hidden="true" />
                Doctor workspace
              </span>
              <StatusBadge tone="success" showDot>
                Connected · Synced
              </StatusBadge>
            </div>

            <div className="preview-identity">
              <div className="spread" style={{ alignItems: "flex-start" }}>
                <div>
                  <p className="identity-name">Meera Nair</p>
                  <p className="identity-meta mono-num">
                    42 years · MRN HOS-024718 · OPD-26-08154
                  </p>
                </div>
                <StatusBadge tone="success" showDot>
                  Consent active
                </StatusBadge>
              </div>
              <p className="identity-meta" style={{ marginTop: 8 }}>
                <strong style={{ color: "var(--critical)" }}>Allergy:</strong>{" "}
                Penicillin · Internal Medicine · OPD 4
              </p>
            </div>

            <p className="section-label" style={{ marginTop: 16 }}>
              Safety-weighted work queue · Current shift 08:00–16:00
            </p>
            <ul className="preview-queue">
              {QUEUE.map((item) => (
                <li key={item.task}>
                  <div>
                    <p className="cell-strong">{item.task}</p>
                    <p className="preview-meta">
                      {item.context} · {item.due}
                    </p>
                  </div>
                  <StatusBadge tone={item.tone} showDot>
                    {item.label}
                  </StatusBadge>
                </li>
              ))}
            </ul>

            <div className="preview-sign">
              <p className="m-0 text-sm text-[color:var(--warning)]">
                <ShieldCheck size={14} aria-hidden="true" /> Signing safety
                check: critical-result acknowledgement and medication-conflict
                review are still required.
              </p>
              <button
                type="button"
                className="spine-button"
                data-variant="primary"
                disabled
              >
                Sign clinical note
              </button>
            </div>

            <figcaption className="preview-foot mono-num">
              Identity anchored · Provenance visible · Last saved 10:32:18
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="intro-principles">
          <h2 id="intro-principles" className="intro-h2">
            Designed around the moments where healthcare software fails.
          </h2>
          <p className="intro-section-lede">
            The system reduces ambiguity at handoffs, protects clinical
            decisions and keeps work recoverable when people, processes or
            technology are under pressure. Safety is expressed through
            hierarchy, language, interaction and recovery — not through
            decorative red.
          </p>
          <div className="principle-grid">
            {PRINCIPLES.map((p) => (
              <div key={p.term} className="principle">
                <p className="principle-term">
                  {p.term} <span>{p.word}</span>
                </p>
                <p className="principle-text">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="intro-inside">
          <h2 id="intro-inside" className="intro-h2">
            What is inside
          </h2>
          <div className="two-up">
            <div className="intro-panel">
              <h3 className="intro-panel-title">Demo product</h3>
              <p className="intro-panel-text">
                The working Hospital OS prototype — ten shipped workspaces
                on local mock data, each role seeing only its own work.
              </p>
              <ul className="module-list">
                {MODULES.map((m) => (
                  <li key={m.name}>
                    <span className="module-icon" aria-hidden="true">
                      <m.icon size={16} />
                    </span>
                    <span>
                      <strong>{m.name}</strong>
                      <span className="module-text">{m.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <LinkButton
                to="/login"
                variant="secondary"
                endIcon={<ArrowRight size={15} aria-hidden="true" />}
              >
                Open demo product
              </LinkButton>
            </div>

            <div className="intro-panel">
              <h3 className="intro-panel-title">Research</h3>
              <p className="intro-panel-text">
                The Hospital IA pack the demo is built from: 164 detailed
                workflow notes (WF-001…165) and 450 operational workflow files
                across 11 hospital domains, a 68-role registry and a
                117-screen registry — plus the preserved IA &amp; journey
                explorer.
              </p>
              <ul className="research-points">
                <li>
                  <strong>Workflows:</strong> patient access → outpatient →
                  emergency → inpatient → surgical &amp; critical care →
                  diagnostics, revenue cycle, supply chain and governance.
                </li>
                <li>
                  <strong>Registries:</strong> every actor resolves to one role;
                  every screen is listed with its workflows, permissions and
                  states.
                </li>
                <li>
                  <strong>IA explorer:</strong> architecture canvas, journey
                  canvas and screens / modules / roles catalogues.
                </li>
              </ul>
              <LinkButton
                to="/research"
                variant="secondary"
                startIcon={<BookOpen size={15} aria-hidden="true" />}
              >
                Explore the research
              </LinkButton>
            </div>
          </div>
        </section>

        <section aria-labelledby="intro-roles">
          <h2 id="intro-roles" className="intro-h2">
            Eight roles, one record.
          </h2>
          <p className="intro-section-lede">
            Roles are permission roles, not personas: switch role from the
            sidebar without re-login and the workspace, navigation and actions
            follow the registry.
          </p>
          <ul className="role-chips">
            {LOGIN_ROLE_ORDER.map((roleId) => (
              <li key={roleId}>
                <Link to="/login" className="role-chip">
                  {ROLE_DEFS[roleId].name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="intro-footer">
        <p className="m-0">
          Prototype only — fictional demonstration data, no backend, no real
          authentication, not production medical software.
        </p>
        <p className="m-0 row-wrap" style={{ gap: 16 }}>
          <a
            href="https://spine-design-system.vercel.app/#overview"
            target="_blank"
            rel="noreferrer"
          >
            Spine Design System <ExternalLink size={12} aria-hidden="true" />
          </a>
          <a
            href="https://github.com/naveenkishor305/healthcare-ia"
            target="_blank"
            rel="noreferrer"
          >
            GitHub repository <ExternalLink size={12} aria-hidden="true" />
          </a>
        </p>
      </footer>
    </div>
  );
}
