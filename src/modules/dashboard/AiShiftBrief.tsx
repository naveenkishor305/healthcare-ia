import { Sparkles } from "lucide-react";
import { Alert } from "../../design-system";

/**
 * AI shift brief (draft) for the overview workspace.
 *
 * Deterministic counts from live demo data (census, critical-result
 * backlog, upcoming appointments), labelled as a draft with a
 * provenance line — the same contract as the clinical AI summary.
 * Aggregate operational numbers only; no patient-identifiable
 * clinical detail is surfaced here.
 */
export function AiShiftBrief({ lines }: { lines: string[] }) {
  return (
    <Alert tone="information" title="AI shift brief — draft">
      <div className="stack" style={{ gap: 8 }}>
        <ul className="ai-list">
          <li>
            <Sparkles size={13} aria-hidden="true" />{" "}
            <span>{lines[0]}</span>
          </li>
          {lines.slice(1).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <span className="text-xs text-[color:var(--ink-tertiary)]">
          Generated from current demo census and queues. Verify in the source
          worklists before acting on critical items.
        </span>
      </div>
    </Alert>
  );
}
