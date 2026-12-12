import { lazy, Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * The previous IA research workspace, mounted here as a standalone
 * tool at /legacy. Loaded lazily so its canvas
 * dependencies never weigh down the main Hospital OS bundle.
 */
const LegacyApp = lazy(
  () => import("../../../research/previous-ia-tool/src/App"),
);

export function LegacyIAPage() {
  return (
    <div className="legacy-root">
      <Link to="/research" className="spine-button legacy-back" data-variant="secondary">
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Back to research</span>
      </Link>
      <Suspense
        fallback={
          <p className="legacy-loading">Loading IA workspace…</p>
        }
      >
        <LegacyApp />
      </Suspense>
    </div>
  );
}
