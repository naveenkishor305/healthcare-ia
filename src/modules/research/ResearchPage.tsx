import { useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  GitBranch,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";
import { LinkButton } from "../../components/LinkButton";
import { MetricTile, Panel, PanelBody, StatusBadge } from "../../design-system";
import { ROLE_DEFS, LOGIN_ROLE_ORDER } from "../../data/roles";
import { RESEARCH_WORKFLOWS } from "../../data/research-corpus";

/**
 * Research overview — the Hospital IA pack behind the demo, presented
 * as a browsable index. The workflow index is generated from
 * `H:\ia\repomix-output.xml` (see src/data/research-corpus.ts); the
 * full ROLE_REGISTRY.md and SCREEN_REGISTRY.md are preserved in
 * research/hospital-ia-data/. The interactive canvas version of
 * this research lives at /legacy (IA & journey explorer).
 */

const DOMAIN_LABELS: Record<string, string> = {
  D01: "D01 · Patient access & front-of-house",
  D02: "D02 · Outpatient care",
  D03: "D03 · Emergency & trauma",
  D04: "D04 · Inpatient care",
  D05: "D05 · Surgical & critical care",
  D06: "D06 · Diagnostics & therapeutics",
};

/** Screen counts per module, from SCREEN_REGISTRY.md running totals. */
const SCREEN_MODULES: Array<[string, string, number]> = [
  ["M00", "Platform (shared surfaces)", 49],
  ["M01", "Patient Access", 30],
  ["M02", "Outpatient (OPD)", 1],
  ["M03", "Emergency (ER)", 4],
  ["M04", "Inpatient (IPD)", 4],
  ["M05", "Surgical & Critical Care", 9],
  ["M06", "Diagnostics & Therapeutics", 2],
  ["M08", "Revenue Cycle", 6],
  ["M09", "Supply Chain", 1],
  ["M11", "Administration & Governance", 11],
];

const SPINE_PRINCIPLES = [
  ["Identity before action", "Patient, encounter, location and care context remain visible before any consequential action."],
  ["Safety earns interruption", "Critical alerts interrupt only when immediate clinical attention is justified."],
  ["System state stays visible", "Users always know whether information is saved, syncing, delayed, blocked or offline."],
  ["Roles have clear contracts", "Each workspace reflects the decisions, permissions and responsibilities of its role."],
  ["Provenance is preserved", "Clinical information shows source, author, timestamp and status wherever trust depends on it."],
  ["Recovery is designed", "Interrupted work resumes safely — no duplicate actions, no lost data."],
] as const;

export function ResearchPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("all");

  const groups = useMemo(
    () => [...new Set(RESEARCH_WORKFLOWS.map((w) => w.group))].sort(),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH_WORKFLOWS.filter((w) => {
      if (group !== "all" && w.group !== group) return false;
      if (!q) return true;
      return (
        w.title.toLowerCase().includes(q) ||
        w.id.toLowerCase().includes(q) ||
        w.group.toLowerCase().includes(q) ||
        w.tag.toLowerCase().includes(q)
      );
    });
  }, [query, group]);

  const detailedCount = RESEARCH_WORKFLOWS.filter(
    (w) => w.group === "Detailed workflow notes",
  ).length;

  return (
    <div className="intro-shell">
      <header className="intro-topbar">
        <Link to="/" className="app-brand" style={{ textDecoration: "none" }}>
          <Activity size={18} aria-hidden="true" />
          <strong>Hospital OS</strong>
          <span>Research</span>
        </Link>
        <div className="row" style={{ gap: 8 }}>
          <LinkButton
            to="/legacy"
            variant="secondary"
            size="sm"
            startIcon={<GitBranch size={14} aria-hidden="true" />}
          >
            IA explorer
          </LinkButton>
          <LinkButton
            to="/login"
            variant="primary"
            size="sm"
            endIcon={<ArrowRight size={14} aria-hidden="true" />}
          >
            Demo product
          </LinkButton>
        </div>
      </header>

      <main className="intro-wrap">
        <Link to="/" className="back-link">
          <ArrowLeft size={14} aria-hidden="true" /> Back to intro
        </Link>

        <h1 className="research-title">The research behind Hospital OS</h1>
        <p className="intro-lede" style={{ maxWidth: "72ch" }}>
          This is the Hospital IA research pack the demo is built from — 443
          workflows in the research universe, 164 of them written up as
          detailed workflow notes with screen inventories, triggers and design
          tensions, and 450 operational workflow files spanning administration,
          emergency, inpatient, surgical, pharmacy, revenue cycle, supply
          chain and support services. Every actor resolves to one role in the
          registry; every screen is registered once and reused.
        </p>

        <div className="stat-grid" style={{ marginBlock: 24 }}>
          <MetricTile label="Workflow files indexed" value={String(RESEARCH_WORKFLOWS.length)} />
          <MetricTile label="Detailed WF notes" value={String(detailedCount)} />
          <MetricTile label="Distinct screens" value="117" />
          <MetricTile label="Roles in registry" value="68" />
        </div>

        <section aria-labelledby="research-explorer">
          <h2 id="research-explorer" className="intro-h2">
            Workflow explorer
          </h2>
          <p className="intro-section-lede">
            Search the full index — detailed notes first (WF-001…165, grouped
            by domain D01–D06), then the operational workflow set by hospital
            domain. Example: WF-028, Duplicate Patient Detection — the
            workflow behind the demo&apos;s duplicate-patient checks.
          </p>

          <Panel elevation="flat">
            <PanelBody>
              <div className="list-toolbar">
                <div className="toolbar-search">
                  <Search size={15} aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search workflows, e.g. duplicate, billing, triage…"
                    aria-label="Search research workflows"
                  />
                </div>
                <select
                  className="toolbar-select"
                  value={group}
                  onChange={(e) => setGroup(e.target.value)}
                  aria-label="Filter by workflow group"
                >
                  <option value="all">All groups</option>
                  {groups.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                <span className="result-summary" role="status">
                  {filtered.length} of {RESEARCH_WORKFLOWS.length} workflows
                </span>
              </div>

              {filtered.length === 0 ? (
                <div className="research-empty">
                  <p className="m-0 text-sm text-[color:var(--ink-tertiary)]">
                    No workflows match that search. Try a shorter term, or clear
                    the filters.
                  </p>
                  <LinkButton
                    to="/research"
                    variant="secondary"
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault();
                      setQuery("");
                      setGroup("all");
                    }}
                  >
                    Clear search
                  </LinkButton>
                </div>
              ) : (
                <ul className="research-list">
                  {filtered.map((w) => (
                    <li key={`${w.group}-${w.id}`} className="research-row">
                      <span className="mono-num research-id">{w.id}</span>
                      <span className="research-row-title">
                        {w.title}
                        <span className="research-row-sub">
                          {w.group === "Detailed workflow notes"
                            ? (DOMAIN_LABELS[w.tag] ?? w.tag)
                            : w.group}
                        </span>
                      </span>
                      {w.modules.length > 0 ? (
                        <StatusBadge tone="information">
                          {w.modules.join(" · ")}
                        </StatusBadge>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </PanelBody>
          </Panel>
        </section>

        <div className="two-up" style={{ marginTop: 8 }}>
          <section aria-labelledby="research-screens">
            <h2 id="research-screens" className="intro-h2">
              Screen registry
            </h2>
            <p className="intro-section-lede">
              117 distinct screens, 868 screen uses — a 7.42 reuse ratio.
              Consolidation is the rule: a new screen earns its place only when
              the distinction materially affects hospital functioning. Source:{" "}
              <code className="mono-num">research/hospital-ia-data/SCREEN_REGISTRY.md</code>
            </p>
            <div className="table-scroll">
              <table className="app-table" style={{ minWidth: 0 }}>
                <thead>
                  <tr>
                    <th><span>Module</span></th>
                    <th><span>Area</span></th>
                    <th><span>Screens</span></th>
                  </tr>
                </thead>
                <tbody>
                  {SCREEN_MODULES.map(([code, area, count]) => (
                    <tr key={code}>
                      <td className="mono-num cell-strong">{code}</td>
                      <td>{area}</td>
                      <td className="mono-num">{count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="research-roles">
            <h2 id="research-roles" className="intro-h2">
              Role registry
            </h2>
            <p className="intro-section-lede">
              68 roles defined; 59 in play across the mapped screens. A
              workflow never invents a role — it references the registry or
              adds to it first. The demo ships the eight roles below; switching
              is supported without re-login. Source:{" "}
              <code className="mono-num">research/hospital-ia-data/ROLE_REGISTRY.md</code>
            </p>
            <div className="table-scroll">
              <table className="app-table" style={{ minWidth: 0 }}>
                <thead>
                  <tr>
                    <th><span>Demo role</span></th>
                    <th><span>Designation</span></th>
                    <th><span>Permissions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {LOGIN_ROLE_ORDER.map((roleId) => {
                    const def = ROLE_DEFS[roleId];
                    return (
                      <tr key={roleId}>
                        <td className="cell-strong">{def.name}</td>
                        <td>{def.designation}</td>
                        <td className="mono-num">{def.permissions.length}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <section aria-labelledby="research-ia">
          <h2 id="research-ia" className="intro-h2">
            IA &amp; journey explorer
          </h2>
          <p className="intro-section-lede">
            The preserved research workspace renders the same pack as an
            explorable canvas: information-architecture graph, journey canvas,
            and screens / modules / roles catalogues with inspectors. This is
            the page formerly at <code className="mono-num">/legacy</code>.
          </p>
          <div className="row-wrap">
            <LinkButton
              to="/legacy"
              variant="primary"
              startIcon={<GitBranch size={15} aria-hidden="true" />}
            >
              Open IA &amp; journey explorer
            </LinkButton>
            <LinkButton
              to="/login"
              variant="secondary"
              endIcon={<ArrowRight size={15} aria-hidden="true" />}
            >
              Open demo product
            </LinkButton>
          </div>
        </section>

        <section aria-labelledby="research-spine">
          <h2 id="research-spine" className="intro-h2">
            Design foundations (Spine)
          </h2>
          <p className="intro-section-lede">
            The visual and interaction language comes from the Spine Design
            System. Six of its ten principles govern every demo screen:
          </p>
          <div className="principle-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {SPINE_PRINCIPLES.map(([term, text]) => (
              <div key={term} className="principle">
                <p className="principle-term">{term}</p>
                <p className="principle-text">{text}</p>
              </div>
            ))}
          </div>
          <p className="row-wrap" style={{ gap: 16, marginTop: 16 }}>
            <a
              href="https://spine-design-system.vercel.app/#overview"
              target="_blank"
              rel="noreferrer"
            >
              <BookOpen size={14} aria-hidden="true" /> Spine Design System overview{" "}
              <ExternalLink size={12} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/naveenkishor305/healthcare-ia/tree/main/research"
              target="_blank"
              rel="noreferrer"
            >
              Research folder on GitHub <ExternalLink size={12} aria-hidden="true" />
            </a>
          </p>
        </section>
      </main>

      <footer className="intro-footer">
        <p className="m-0">
          Research pack index generated from the Hospital IA corpus
          (614 workflow files). Demo data is fictional — not production medical
          software.
        </p>
      </footer>
    </div>
  );
}
