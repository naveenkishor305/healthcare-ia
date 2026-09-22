import type { JourneyStep, UserJourney } from "../../types/journey";
import {
  getRole,
  getScreen,
  getModulesForJourney,
  getScreensForJourney,
} from "../../data/queries";

type JourneyNavigationView =
  | "roles"
  | "modules"
  | "screens";

interface JourneyInspectorProps {
  journey?: UserJourney | null;
  step?: JourneyStep | null;
  onClose?: () => void;
  onNavigate?: (
    view: JourneyNavigationView,
    id: string,
  ) => void;
}

function JourneyInspector({
  journey,
  step,
  onClose,
  onNavigate,
}: JourneyInspectorProps) {
  if (!journey && !step) {
    return (
      <aside className="node-inspector inspector-empty">
        <div className="inspector-empty-content">
          <div className="inspector-empty-icon">
            UJ
          </div>

          <h3>Select a journey or step</h3>

          <p>
            Click on a journey or select a step to inspect
            its relationships across the Hospital OS.
          </p>
        </div>
      </aside>
    );
  }

  if (journey && !step) {
    const primaryRole = getRole(journey.roleId);
    const modules = getModulesForJourney(journey.id);
    const screens = getScreensForJourney(journey.id);

    return (
      <aside className="node-inspector">
        <div className="inspector-header">
          <div>
            <span className="inspector-eyebrow">
              JOURNEY
            </span>

            <h3>{journey.name}</h3>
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

        {journey.description && (
          <div className="inspector-section">
            <span className="inspector-label">
              DESCRIPTION
            </span>

            <p className="inspector-description">
              {journey.description}
            </p>
          </div>
        )}

        <div className="inspector-section">
          <span className="inspector-label">
            JOURNEY ID
          </span>

          <code className="inspector-code">
            {journey.id}
          </code>
        </div>

        <div className="inspector-section">
          <span className="inspector-label">
            PRIMARY ROLE
          </span>

          {onNavigate ? (
            <button
              type="button"
              className="inspector-link"
              onClick={() =>
                onNavigate("roles", journey.roleId)
              }
            >
              {primaryRole?.name || journey.roleId}
            </button>
          ) : (
            <div className="inspector-value">
              {primaryRole?.name || journey.roleId}
            </div>
          )}
        </div>

        <div className="inspector-section">
          <span className="inspector-label">
            MODULES
          </span>

          {modules.length > 0 ? (
            <div className="inspector-children">
              {modules.map((module) => (
                <button
                  key={module.id}
                  type="button"
                  className="inspector-child"
                  onClick={() =>
                    onNavigate?.("modules", module.id)
                  }
                >
                  <span className="inspector-child-type">
                    MODULE
                  </span>

                  <span className="inspector-child-label">
                    {module.name}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="inspector-value">
              No modules linked
            </div>
          )}
        </div>

        <div className="inspector-section">
          <span className="inspector-label">
            SCREENS
          </span>

          {screens.length > 0 ? (
            <div className="inspector-children">
              {screens.map((screen) => (
                <button
                  key={screen.id}
                  type="button"
                  className="inspector-child"
                  onClick={() =>
                    onNavigate?.("screens", screen.id)
                  }
                >
                  <span className="inspector-child-type">
                    SCREEN
                  </span>

                  <span className="inspector-child-label">
                    {screen.name}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="inspector-value">
              No screens linked
            </div>
          )}
        </div>

        <div className="inspector-section">
          <span className="inspector-label">
            STEPS
          </span>

          <div className="inspector-value">
            {journey.steps.length} steps
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="node-inspector">
      <div className="inspector-header">
        <div>
          <span className="inspector-eyebrow">
            {step?.type}
          </span>

          <h3>{step?.label}</h3>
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

      {step?.description && (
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
          {step?.id}
        </code>
      </div>

      {step?.roleId && (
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

      {step?.moduleId && (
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

      {step?.screenId && (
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

          <span
            className={`presentation-badge ${
              getScreen(step.screenId)?.presentation === "modal"
                ? "modal"
                : "screen"
            }`}
            style={{ marginTop: 8 }}
          >
            {getScreen(step.screenId)?.presentation === "modal"
              ? "Popup / Modal"
              : "Full Screen"}
          </span>
        </div>
      )}

      {step?.nextStepIds && step.nextStepIds.length > 0 && (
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
