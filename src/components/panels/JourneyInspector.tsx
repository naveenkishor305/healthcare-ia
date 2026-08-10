import type { JourneyStep } from "../../types/journey";

type JourneyNavigationView =
  | "roles"
  | "modules"
  | "screens";

interface JourneyInspectorProps {
  step: JourneyStep | null;
  onClose?: () => void;
  onNavigate?: (
    view: JourneyNavigationView,
    id: string,
  ) => void;
}

function JourneyInspector({
  step,
  onClose,
  onNavigate,
}: JourneyInspectorProps) {
  if (!step) {
    return (
      <aside className="node-inspector inspector-empty">
        <div className="inspector-empty-content">
          <div className="inspector-empty-icon">
            UJ
          </div>

          <h3>Select a step</h3>

          <p>
            Select a journey step to inspect its role, module,
            screen, and workflow details.
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="node-inspector">
      <div className="inspector-header">
        <div>
          <span className="inspector-eyebrow">
            {step.type}
          </span>

          <h3>{step.label}</h3>
        </div>

        {onClose && (
          <button
            type="button"
            className="inspector-close"
            onClick={onClose}
            aria-label="Close inspector"
          >
            ×
          </button>
        )}
      </div>

      {step.description && (
        <div className="inspector-section">
          <span className="inspector-label">
            DESCRIPTION
          </span>

          <p className="inspector-description">
            {step.description}
          </p>
        </div>
      )}

      <div className="inspector-section">
        <span className="inspector-label">
          STEP ID
        </span>

        <code className="inspector-code">
          {step.id}
        </code>
      </div>

      {step.roleId && (
        <div className="inspector-section">
          <span className="inspector-label">
            ROLE
          </span>

          {onNavigate ? (
            <button
              type="button"
              className="inspector-link"
              onClick={() =>
                onNavigate("roles", step.roleId!)
              }
            >
              {step.roleId}
            </button>
          ) : (
            <div className="inspector-value">
              {step.roleId}
            </div>
          )}
        </div>
      )}

      {step.moduleId && (
        <div className="inspector-section">
          <span className="inspector-label">
            MODULE
          </span>

          {onNavigate ? (
            <button
              type="button"
              className="inspector-link"
              onClick={() =>
                onNavigate("modules", step.moduleId!)
              }
            >
              {step.moduleId}
            </button>
          ) : (
            <div className="inspector-value">
              {step.moduleId}
            </div>
          )}
        </div>
      )}

      {step.screenId && (
        <div className="inspector-section">
          <span className="inspector-label">
            SCREEN
          </span>

          {onNavigate ? (
            <button
              type="button"
              className="inspector-link"
              onClick={() =>
                onNavigate("screens", step.screenId!)
              }
            >
              {step.screenId}
            </button>
          ) : (
            <div className="inspector-value">
              {step.screenId}
            </div>
          )}
        </div>
      )}

      {step.nextStepIds && step.nextStepIds.length > 0 && (
        <div className="inspector-section">
          <span className="inspector-label">
            NEXT STEPS
          </span>

          <div className="inspector-tags">
            {step.nextStepIds.map((nextStepId) => (
              <span
                key={nextStepId}
                className="inspector-tag"
              >
                {nextStepId}
              </span>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

export default JourneyInspector;
