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
import { RESEARCH_WORKFLOWS, type ResearchWorkflow } from "../../data/research-corpus";
import { RESEARCH_SCREENS, type ResearchScreen } from "../../data/screen-registry";

/**
 * Research overview — the Hospital IA pack behind the demo, presented
 * as a browsable index with full detail.
 *
 * - Workflows: all 614 files from the pack. The 164 detailed notes
 *   carry parsed metadata (domain, modules, actor, trigger, screen
 *   inventory, status, summary); operational files are index entries.
 * - Screens: all 117 registry screens with purpose, key content,
 *   actions, states and workflow usage (research/hospital-ia-data/).
 * - The interactive canvas version lives at /legacy.
 */

const DOMAIN_LABELS: Record<string, string> = {
  D01: "D01 · Patient access & front-of-house",
  D02: "D02 · Outpatient care",
  D03: "D03 · Emergency & trauma",
  D04: "D04 · Inpatient care",
  D05: "D05 · Surgical & critical care",
  D06: "D06 · Diagnostics & therapeutics",
};

const SPINE_PRINCIPLES = [
  ["Identity before action", "Patient, encounter, location and care context remain visible before any consequential action."],
  ["Safety earns interruption", "Critical alerts interrupt only when immediate clinical attention is justified."],
  ["System state stays visible", "Users always know whether information is saved, syncing, delayed, blocked or offline."],
  ["Roles have clear contracts", "Each workspace reflects the decisions, permissions and responsibilities of its role."],
  ["Provenance is preserved", "Clinical information shows source, author, timestamp and status wherever trust depends on it."],
  ["Recovery is designed", "Interrupted work resumes safely — no duplicate actions, no lost data."],
] as const;

function matchesAllTerms(haystack: string, query: string): boolean {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const text = haystack.toLowerCase();
  return terms.every((t) => text.includes(t));
}

export function ResearchPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("all");
  const [selectedWorkflow, setSelectedWorkflow] = useState<ResearchWorkflow>(
    () => RESEARCH_WORKFLOWS.find((w) => w.id === "WF-028") ?? RESEARCH_WORKFLOWS[0],
  );

  const [screenQuery, setScreenQuery] = useState("");
  const [screenModule, setScreenModule] = useState<string>("all");
  const [selectedScreen, setSelectedScreen] = useState<ResearchScreen>(
    () => RESEARCH_SCREENS.find((s) => s.id === "SCR-PLT-010") ?? RESEARCH_SCREENS[0],
  );

  const groups = useMemo(
    () => [...new Set(RESEARCH_WORKFLOWS.map((w) => w.group))].sort(),
    [],
  );

  const screenModules = useMemo(
    () => [...new Set(RESEARCH_SCREENS.map((s) => s.module))].sort(),
    [],
  );

  const filtered = useMemo(() => {
    return RESEARCH_WORKFLOWS.filter((w) => {
      if (group !== "all" && w.group !== group) return false;
      return matchesAllTerms(
        `${w.id} ${w.title} ${w.group} ${w.tag} ${w.modules.join(" ")} ${w.actor} ${w.summary}`,
        query,
      );
    });
  }, [query, group]);

  const filteredScreens = useMemo(() => {
    return RESEARCH_SCREENS.filter((s) => {
      if (screenModule !== "all" && s.module !== screenModule) return false;
      return matchesAllTerms(
        `${s.id} ${s.name} ${s.module} ${s.moduleLabel} ${s.purpose} ${s.keyContent} ${s.actions} ${s.states}`,
        screenQuery,
      );
    });
  }, [screenQuery, screenModule]);

  const detailedCount = RESEARCH_WORKFLOWS.filter(
    (w) => w.group === "Detailed workflow notes",
  ).length;

  const moduleCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of RESEARCH_SCREENS) counts.set(s.module, (counts.get(s.module) ?? 0) + 1);
    return counts;
  }, []);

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
          workflows in the research universe, 164 written up as detailed notes
          with triggers, actors, screen inventories and design tensions, and
          450 operational workflow files spanning administration, emergency,
          inpatient, surgical, pharmacy, revenue cycle, supply chain and
          support services. Select any workflow or screen below for its full
          registry detail.
        </p>

        <div className="stat-grid" style={{ marginBlock: 24 }}>
          <MetricTile label="Workflow files indexed" value={String(RESEARCH_WORKFLOWS.length)} />
          <MetricTile label="Detailed WF notes" value={String(detailedCount)} />
          <MetricTile label="Distinct screens" value={String(RESEARCH_SCREENS.length)} />
          <MetricTile label="Roles in registry" value="68" />
        </div>

        <section aria-labelledby="research-explorer">
          <h2 id="research-explorer" className="intro-h2">
            Workflow explorer
          </h2>
          <p className="intro-section-lede">
            Search the full index with multiple terms (for example{" "}
            <code className="mono-num">duplicate patient</code> or{" "}
            <code className="mono-num">billing claim</code>). Detailed notes
            (WF-001…165) carry domain D01–D06 metadata; selecting a row shows
            its trigger, actors, screens and summary.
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
                    placeholder="Search workflows, e.g. duplicate patient, triage, billing…"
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
                    No workflows match that search. Try fewer terms, or clear
                    the filters — entered searches are never lost silently.
                  </p>
                  <button
                    type="button"
                    className="spine-button"
                    data-variant="secondary"
                    data-size="sm"
                    onClick={() => {
                      setQuery("");
                      setGroup("all");
                    }}
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <ul className="research-list">
                  {filtered.map((w) => (
                    <li key={`${w.group}-${w.id}`} className="research-row">
                      <button
                        type="button"
                        className="research-row-btn"
                        aria-current={selectedWorkflow === w || undefined}
                        onClick={() => setSelectedWorkflow(w)}
                      >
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
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <WorkflowDetail workflow={selectedWorkflow} />
            </PanelBody>
          </Panel>
        </section>

        <section aria-labelledby="research-screens">
          <h2 id="research-screens" className="intro-h2">
            Screen catalog — all 117 screens
          </h2>
          <p className="intro-section-lede">
            Every screen in the product is registered once: 117 distinct
            screens, 868 screen uses — a 7.42 reuse ratio. Consolidation is
            the rule; a new screen earns its place only when the distinction
            materially affects hospital functioning. Counts by module:{" "}
            {screenModules
              .map((m) => `${m} ${moduleCounts.get(m) ?? 0}`)
              .join(" · ")}
            . Source:{" "}
            <code className="mono-num">research/hospital-ia-data/SCREEN_REGISTRY.md</code>
          </p>

          <Panel elevation="flat">
            <PanelBody>
              <div className="list-toolbar">
                <div className="toolbar-search">
                  <Search size={15} aria-hidden="true" />
                  <input
                    type="search"
                    value={screenQuery}
                    onChange={(e) => setScreenQuery(e.target.value)}
                    placeholder="Search screens, e.g. duplicate, queue, triage…"
                    aria-label="Search registry screens"
                  />
                </div>
                <select
                  className="toolbar-select"
                  value={screenModule}
                  onChange={(e) => setScreenModule(e.target.value)}
                  aria-label="Filter screens by module"
                >
                  <option value="all">All modules</option>
                  {screenModules.map((m) => (
                    <option key={m} value={m}>
                      {m} · {RESEARCH_SCREENS.find((s) => s.module === m)?.moduleLabel}
                    </option>
                  ))}
                </select>
                <span className="result-summary" role="status">
                  {filteredScreens.length} of {RESEARCH_SCREENS.length} screens
                </span>
              </div>

              {filteredScreens.length === 0 ? (
                <div className="research-empty">
                  <p className="m-0 text-sm text-[color:var(--ink-tertiary)]">
                    No screens match that search.
                  </p>
                  <button
                    type="button"
                    className="spine-button"
                    data-variant="secondary"
                    data-size="sm"
                    onClick={() => {
                      setScreenQuery("");
                      setScreenModule("all");
                    }}
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <ul className="research-list">
                  {filteredScreens.map((s) => (
                    <li key={s.id} className="research-row">
                      <button
                        type="button"
                        className="research-row-btn"
                        aria-current={selectedScreen === s || undefined}
                        onClick={() => setSelectedScreen(s)}
                      >
                        <span className="mono-num research-id">{s.id}</span>
                        <span className="research-row-title">
                          {s.name}
                          <span className="research-row-sub">
                            {s.module} · {s.moduleLabel} · used by {s.uses} workflows
                          </span>
                        </span>
                        <StatusBadge tone="neutral">{s.module}</StatusBadge>
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <ScreenDetail screen={selectedScreen} />
            </PanelBody>
          </Panel>
        </section>

        <section aria-labelledby="research-roles">
          <h2 id="research-roles" className="intro-h2">
            Role registry
          </h2>
          <p className="intro-section-lede">
            68 roles defined; 59 in play across the mapped screens. A workflow
            never invents a role — it references the registry or adds to it
            first. The demo ships the eight roles below; switching is
            supported without re-login. Source:{" "}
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
          (614 workflow files · 117 registered screens). Demo data is
          fictional — not production medical software.
        </p>
      </footer>
    </div>
  );
}

function WorkflowDetail({ workflow }: { workflow: ResearchWorkflow }) {
  const isDetailed = workflow.group === "Detailed workflow notes";
  return (
    <div className="detail-panel" aria-live="polite">
      <div className="spread" style={{ alignItems: "flex-start" }}>
        <div>
          <p className="detail-id mono-num">{workflow.id}</p>
          <h3 className="detail-title">{workflow.title}</h3>
        </div>
        <StatusBadge tone={isDetailed ? "information" : "neutral"}>
          {isDetailed ? (DOMAIN_LABELS[workflow.tag] ?? workflow.tag) : workflow.group}
        </StatusBadge>
      </div>

      {workflow.summary ? (
        <p className="detail-summary">{workflow.summary}</p>
      ) : (
        <p className="detail-summary">
          Operational workflow file from the research pack. This title-level
          index entry is expanded in the detailed WF notes for the mapped
          subset; the explorer canvas at <code className="mono-num">/legacy</code>{" "}
          traces its journey, screens and roles.
        </p>
      )}

      <dl className="detail-grid">
        {workflow.actor ? (
          <div className="kv">
            <dt>Primary actor / operator</dt>
            <dd className="mono-num">{workflow.actor}</dd>
          </div>
        ) : null}
        {workflow.trigger ? (
          <div className="kv">
            <dt>Trigger</dt>
            <dd>{workflow.trigger}</dd>
          </div>
        ) : null}
        {workflow.screens ? (
          <div className="kv">
            <dt>Screen inventory</dt>
            <dd>{workflow.screens}</dd>
          </div>
        ) : null}
        {workflow.modules.length > 0 ? (
          <div className="kv">
            <dt>Registry modules</dt>
            <dd className="mono-num">{workflow.modules.join(" · ")}</dd>
          </div>
        ) : null}
        {workflow.status ? (
          <div className="kv">
            <dt>Research status</dt>
            <dd>{workflow.status}</dd>
          </div>
        ) : null}
      </dl>
    </div>
  );
}

function ScreenDetail({ screen }: { screen: ResearchScreen }) {
  return (
    <div className="detail-panel" aria-live="polite">
      <div className="spread" style={{ alignItems: "flex-start" }}>
        <div>
          <p className="detail-id mono-num">{screen.id}</p>
          <h3 className="detail-title">{screen.name}</h3>
        </div>
        <StatusBadge tone="neutral">
          {screen.module} · {screen.moduleLabel}
        </StatusBadge>
      </div>

      {screen.purpose ? <p className="detail-summary">{screen.purpose}</p> : null}
      {screen.note ? <p className="detail-note">{screen.note}</p> : null}

      <dl className="detail-grid">
        <div className="kv">
          <dt>First defined · Uses · Roles</dt>
          <dd className="mono-num">
            {screen.firstDefined} · {screen.uses} uses · {screen.roles} roles
          </dd>
        </div>
        {screen.usedBy ? (
          <div className="kv">
            <dt>Used by</dt>
            <dd>{screen.usedBy}</dd>
          </div>
        ) : null}
        {screen.keyContent ? (
          <div className="kv">
            <dt>Key content</dt>
            <dd>{screen.keyContent}</dd>
          </div>
        ) : null}
        {screen.actions ? (
          <div className="kv">
            <dt>Actions</dt>
            <dd>{screen.actions}</dd>
          </div>
        ) : null}
        {screen.states ? (
          <div className="kv">
            <dt>States</dt>
            <dd>{screen.states}</dd>
          </div>
        ) : null}
      </dl>
    </div>
  );
}
