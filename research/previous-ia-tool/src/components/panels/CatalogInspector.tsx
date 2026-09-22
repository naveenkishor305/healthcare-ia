import { useState, type ReactNode } from "react";
import {
  getModule,
  getRole,
  getScreen,
  getJourney,
  getJourneysForModule,
  getJourneysForRole,
  getJourneysForScreen,
  getModulesForRole,
  getScreensForModule,
  getScreensForRole,
  getRolesForModule,
  getScreenWireframe,
} from "../../data/queries";

import type { ProductSelection } from "../../types/selection";
import * as WireframeModule from "../wireframes/ScreenWireframe";

type CatalogView = "screens" | "modules" | "roles" | "journeys";

interface CatalogInspectorProps {
  selection: ProductSelection | null;
  onClose?: () => void;
  onNavigate?: (selection: ProductSelection) => void;
  isPanelCollapsed?: boolean;
  onTogglePanelCollapse?: () => void;
  isWireframeFullscreen?: boolean;
  onToggleWireframeFullscreen?: () => void;
}

type InspectorTabType = "details" | "wireframe";

function CatalogInspector({
  selection,
  onClose,
  onNavigate,
  isPanelCollapsed = false,
  onTogglePanelCollapse,
  isWireframeFullscreen = false,
  onToggleWireframeFullscreen,
}: CatalogInspectorProps) {
  const [inspectorTab, setInspectorTab] = useState<InspectorTabType>("details");

  const view = selection?.type === "screen"
? "screens"
: selection?.type === "module"
? "modules"
: selection?.type === "role"
? "roles"
: selection?.type === "journey"
? "journeys"
: null;

  const id = selection?.id ?? null;
  if (!id) {
    return (
      <div className="catalog-inspector-wrapper">
        <div className="inspector-collapse-button-top">
          <button
            type="button"
            className="inspector-collapse-btn"
            onClick={onTogglePanelCollapse}
            title={isPanelCollapsed ? "Expand" : "Collapse"}
          >
            {isPanelCollapsed ? "→" : "←"}
          </button>
        </div>
        <aside className="node-inspector catalog-inspector">
          <div className="inspector-empty">
            <div className="inspector-empty-content">
              <div className="inspector-empty-icon">
                IN
              </div>

              <h3>Select an item</h3>

              <p>
                Select an item to inspect its relationships
                across the Hospital OS.
              </p>
            </div>
          </div>
        </aside>
      </div>
    );
  }

  const renderRelatedButton = (
    targetView: CatalogView,
    targetId: string,
    label: string,
    type: string,
  ) => (
    <button
      key={targetId}
      type="button"
      className="inspector-child"
      onClick={() =>
        onNavigate?.({
          type:
            targetView === "screens"
? "screen"
: targetView === "modules"
? "module"
: targetView === "roles"
? "role"
: "journey",
          id: targetId,
        })
      }
    >
      <span className="inspector-child-type">
        {type}
      </span>

      <span className="inspector-child-label">
        {label}
      </span>
    </button>
  );

  if (view === "journeys") {
const journey = getJourney(id);

if (!journey) {
return null;
}

const moduleIds: string[] = Array.from(
new Set(
journey.steps
.map((step) => step.moduleId)
.filter(
(moduleId): moduleId is string =>
Boolean(moduleId),
),
),
);

const screenIds: string[] = Array.from(
new Set(
journey.steps
.map((step) => step.screenId)
.filter(
(screenId): screenId is string =>
Boolean(screenId),
),
),
);

const relatedModules = moduleIds
.map((moduleId) => getModule(moduleId))
.filter(Boolean);

const relatedScreens = screenIds
.map((screenId) => getScreen(screenId))
.filter(Boolean);

return (
<aside className="node-inspector catalog-inspector">
<InspectorHeader
type="JOURNEY"
title={journey.name}
onClose={onClose}
/>

<InspectorDescription
description={journey.description}
/>

<InspectorSection label="JOURNEY ID">
<code className="inspector-code">
{journey.id}
</code>
</InspectorSection>

<InspectorSection label="ROLE">
{renderRelatedButton(
"roles",
journey.roleId,
journey.roleId,
"ROLE",
)}
</InspectorSection>

<InspectorSection label="MODULES">
{relatedModules.length > 0 ? (
<div className="inspector-children">
{relatedModules.map((module) =>
module
? renderRelatedButton(
"modules",
module.id,
module.name,
"MODULE",
)
: null,
)}
</div>
) : (
<div className="inspector-value">
No modules linked
</div>
)}
</InspectorSection>

<InspectorSection label="SCREENS">
{relatedScreens.length > 0 ? (
<div className="inspector-children">
{relatedScreens.map((screen) =>
screen
? renderRelatedButton(
"screens",
screen.id,
screen.name,
"SCREEN",
)
: null,
)}
</div>
) : (
<div className="inspector-value">
No screens linked
</div>
)}
</InspectorSection>

<InspectorSection label="STEPS">
<div className="inspector-value">
{journey.steps.length} steps
</div>
</InspectorSection>
</aside>
);
}
if (view === "modules") {
    const module = getModuleById(id);

    if (!module) {
      return null;
    }

    const relatedScreens = getScreensForModule(id);
    const relatedRoles = getRolesForModule(id);
    const relatedJourneys = getJourneysForModule(id);

    return (
      <aside className="node-inspector catalog-inspector">
        <InspectorHeader
          type="MODULE"
          title={module.name}
          onClose={onClose}
        />

        <InspectorDescription
          description={module.description}
        />

        <InspectorSection label="MODULE ID">
          <code className="inspector-code">
            {module.id}
          </code>
        </InspectorSection>

        <InspectorSection label="SCREENS">
          {relatedScreens.length > 0 ? (
            <div className="inspector-children">
              {relatedScreens.map((screen) =>
                renderRelatedButton(
                  "screens",
                  screen.id,
                  screen.name,
                  "SCREEN",
                ),
              )}
            </div>
          ) : (
            <EmptyRelationship text="No screens mapped yet." />
          )}
        </InspectorSection>

        <InspectorSection label="ROLES USING MODULE">
          {relatedRoles.length > 0 ? (
            <div className="inspector-children">
              {relatedRoles.map((role) =>
                renderRelatedButton(
                  "roles",
                  role.id,
                  role.name,
                  "ROLE",
                ),
              )}
            </div>
          ) : (
            <EmptyRelationship text="No roles using this module." />
          )}
        </InspectorSection>

        <InspectorSection label="JOURNEYS USING MODULE">
          {relatedJourneys.length > 0 ? (
            <div className="inspector-children">
              {relatedJourneys.map((journey) => (
                <button
                  key={journey.id}
                  type="button"
                  className="inspector-child"
                  onClick={() =>
                    onNavigate?.({
                      type: "journey",
                      id: journey.id,
                    })
                  }
                >
                  <span className="inspector-child-type">
                    JOURNEY
                  </span>

                  <span className="inspector-child-label">
                    {journey.name}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <EmptyRelationship text="No journeys using this module." />
          )}
        </InspectorSection>
      </aside>
    );
  }

  if (view === "roles") {
    const role = getRoleById(id);

    if (!role) {
      return null;
    }

    const relatedScreens = getScreensForRole(id);
    const relatedModules = getModulesForRole(id);
    const relatedJourneys = getJourneysForRole(id);

    return (
      <aside className="node-inspector catalog-inspector">
        <InspectorHeader
          type="ROLE"
          title={role.name}
          onClose={onClose}
        />

        <InspectorDescription
          description={role.description}
        />

        <InspectorSection label="ROLE ID">
          <code className="inspector-code">
            {role.id}
          </code>
        </InspectorSection>

        <InspectorSection label="MODULES">
          {relatedModules.length > 0 ? (
            <div className="inspector-children">
              {relatedModules.map((module) =>
                renderRelatedButton(
                  "modules",
                  module.id,
                  module.name,
                  "MODULE",
                ),
              )}
            </div>
          ) : (
            <EmptyRelationship text="No modules mapped yet." />
          )}
        </InspectorSection>

        <InspectorSection label="SCREENS">
          {relatedScreens.length > 0 ? (
            <div className="inspector-children">
              {relatedScreens.map((screen) =>
                renderRelatedButton(
                  "screens",
                  screen.id,
                  screen.name,
                  "SCREEN",
                ),
              )}
            </div>
          ) : (
            <EmptyRelationship text="No screens mapped yet." />
          )}
        </InspectorSection>

        <InspectorSection label="JOURNEYS">
          {relatedJourneys.length > 0 ? (
            <div className="inspector-children">
              {relatedJourneys.map((journey) => (
                <button
                  key={journey.id}
                  type="button"
                  className="inspector-child"
                  onClick={() =>
                    onNavigate?.({
                      type: "journey",
                      id: journey.id,
                    })
                  }
                >
                  <span className="inspector-child-type">
                    JOURNEY
                  </span>

                  <span className="inspector-child-label">
                    {journey.name}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <EmptyRelationship text="No journeys mapped yet." />
          )}
        </InspectorSection>
      </aside>
    );
  }

  const screen = getScreenById(id);

  if (!screen) {
    return null;
  }

  const relatedJourneys = getJourneysForScreen(id);
  const wireframe = getScreenWireframe(id);

  // If viewing wireframe and wireframe exists, show it
  const isWireframeView = inspectorTab === ("wireframe" as InspectorTabType);
  if (isWireframeView && wireframe) {
    const ScreenWireframeComponent = WireframeModule.default;
    return (
      <div className={`catalog-inspector-container ${isWireframeFullscreen ? "fullscreen" : ""}`}>
        <div className="inspector-tab-buttons">
          <button
            className={`inspector-tab-button ${inspectorTab === ("details" as InspectorTabType) ? "active" : ""}`}
            onClick={() => setInspectorTab("details")}
          >
            Details
          </button>
          <button
            className={`inspector-tab-button ${isWireframeView ? "active" : ""}`}
            onClick={() => setInspectorTab("wireframe")}
          >
            Wireframe
          </button>
          <button
            className="inspector-fullscreen-btn"
            onClick={onToggleWireframeFullscreen}
            title={isWireframeFullscreen ? "Exit fullscreen" : "Fullscreen"}
          >
            {isWireframeFullscreen ? "⛶" : "⛶"}
          </button>
        </div>
        <ScreenWireframeComponent wireframe={wireframe} />
      </div>
    );
  }

  return (
    <div className="catalog-inspector-container">
      <div className="inspector-tab-buttons">
        <button
          className={`inspector-tab-button ${inspectorTab === ("details" as InspectorTabType) ? "active" : ""}`}
          onClick={() => setInspectorTab("details")}
        >
          Details
        </button>
        {wireframe && (
          <button
            className={`inspector-tab-button ${inspectorTab === ("wireframe" as InspectorTabType) ? "active" : ""}`}
            onClick={() => setInspectorTab("wireframe")}
          >
            Wireframe
          </button>
        )}
        <button
          className="inspector-collapse-btn"
          onClick={onTogglePanelCollapse}
          title={isPanelCollapsed ? "Expand" : "Collapse"}
        >
          {isPanelCollapsed ? "→" : "←"}
        </button>
      </div>

      <aside className="node-inspector catalog-inspector">
        <InspectorHeader
          type="SCREEN"
          title={screen.name}
          onClose={onClose}
        />

      <InspectorDescription
        description={screen.description}
      />

      <InspectorSection label="SCREEN ID">
        <code className="inspector-code">
          {screen.id}
        </code>
      </InspectorSection>

      <InspectorSection label="STATUS">
        <div className="inspector-value">
          {screen.status}
        </div>
      </InspectorSection>

      <InspectorSection label="PRESENTATION">
        <span className={`presentation-badge ${screen.presentation === "modal" ? "modal" : "screen"}`}>
          {screen.presentation === "modal" ? "Popup / Modal" : "Full Screen"}
        </span>
      </InspectorSection>

      {screen.moduleId && (
        <InspectorSection label="MODULE">
          <button
            type="button"
            className="inspector-child"
            onClick={() =>
              onNavigate?.({ type: "module", id: screen.moduleId! })
            }
          >
            <span className="inspector-child-type">
              MODULE
            </span>

            <span className="inspector-child-label">
              {screen.moduleId}
            </span>
          </button>
        </InspectorSection>
      )}

      {screen.roleIds &&
        screen.roleIds.length > 0 && (
          <InspectorSection label="ROLES">
            <div className="inspector-children">
              {screen.roleIds.map((roleId: string) =>
                renderRelatedButton(
                  "roles",
                  roleId,
                  roleId,
                  "ROLE",
                ),
              )}
            </div>
          </InspectorSection>
        )}

      {screen.detail?.purpose && (
        <InspectorSection label="PURPOSE">
          <div className="inspector-value">
            {screen.detail.purpose}
          </div>
        </InspectorSection>
      )}

      {screen.detail?.sections && screen.detail.sections.length > 0 && (
        <InspectorSection label="SECTIONS">
          <div className="inspector-children">
            {screen.detail.sections.map((section) => (
              <div key={section.id} className="inspector-child">
                <span className="inspector-child-type">
                  {section.type.toUpperCase()}
                </span>
                <span className="inspector-child-label">
                  {section.name}
                </span>
              </div>
            ))}
          </div>
        </InspectorSection>
      )}

      {screen.detail?.actions && screen.detail.actions.length > 0 && (
        <InspectorSection label="ACTIONS">
          <div className="inspector-children">
            {screen.detail.actions.map((action) => (
              <div key={action.id} className="inspector-child">
                <span className="inspector-child-type">
                  {action.type.toUpperCase()}
                </span>
                <span className="inspector-child-label">
                  {action.label}
                </span>
              </div>
            ))}
          </div>
        </InspectorSection>
      )}

      {screen.detail?.fields && screen.detail.fields.length > 0 && (
        <InspectorSection label="FIELDS">
          <div className="inspector-children">
            {screen.detail.fields.map((field) => (
              <div key={field.id} className="inspector-child">
                <span className="inspector-child-type">
                  {field.type.toUpperCase()}
                </span>
                <span className="inspector-child-label">
                  {field.label}
                  {field.required ? " *" : ""}
                </span>
              </div>
            ))}
          </div>
        </InspectorSection>
      )}

      {screen.detail?.navigation && screen.detail.navigation.length > 0 && (
        <InspectorSection label="NAVIGATION">
          <div className="inspector-children">
            {screen.detail.navigation.map((nav) => (
              <button
                key={nav.targetScreenId}
                type="button"
                className="inspector-child"
                onClick={() =>
                  onNavigate?.({
                    type: "screen",
                    id: nav.targetScreenId,
                  })
                }
              >
                <span className="inspector-child-type">
                  SCREEN
                </span>
                <span className="inspector-child-label">
                  {nav.label}
                </span>
              </button>
            ))}
          </div>
        </InspectorSection>
      )}

      {screen.detail?.dataEntities && screen.detail.dataEntities.length > 0 && (
        <InspectorSection label="DATA ENTITIES">
          <div className="inspector-children">
            {screen.detail.dataEntities.map((entity) => (
              <div key={entity} className="inspector-child">
                <span className="inspector-child-type">
                  ENTITY
                </span>
                <span className="inspector-child-label">
                  {entity}
                </span>
              </div>
            ))}
          </div>
        </InspectorSection>
      )}

      <InspectorSection label="JOURNEYS">
        {relatedJourneys.length > 0 ? (
          <div className="inspector-children">
            {relatedJourneys.map((journey) => (
              <button
                key={journey.id}
                type="button"
                className="inspector-child"
                onClick={() =>
                  onNavigate?.({
                    type: "journey",
                    id: journey.id,
                  })
                }
              >
                <span className="inspector-child-type">
                  JOURNEY
                </span>

                <span className="inspector-child-label">
                  {journey.name}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <EmptyRelationship text="No journeys mapped yet." />
        )}
      </InspectorSection>
      </aside>
    </div>
  );
}

function getModuleById(id: string) {
  return getModule(id);
}

function getRoleById(id: string) {
  return getRole(id);
}

function getScreenById(id: string) {
  return getScreen(id);
}

function InspectorHeader({
  type,
  title,
  onClose,
}: {
  type: string;
  title: string;
  onClose?: () => void;
}) {
  return (
    <div className="inspector-header">
      <div>
        <span className="inspector-eyebrow">
          {type}
        </span>

        <h3>{title}</h3>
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
  );
}

function InspectorDescription({
  description,
}: {
  description: string;
}) {
  return (
    <div className="inspector-section">
      <span className="inspector-label">
        DESCRIPTION
      </span>

      <p className="inspector-description">
        {description}
      </p>
    </div>
  );
}

function InspectorSection({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="inspector-section">
      <span className="inspector-label">
        {label}
      </span>

      {children}
    </div>
  );
}

function EmptyRelationship({
  text,
}: {
  text: string;
}) {
  return (
    <div className="inspector-value">
      {text}
    </div>
  );
}

export default CatalogInspector;























