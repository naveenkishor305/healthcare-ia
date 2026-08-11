import type { ReactNode } from "react";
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
} from "../../data/queries";

import type { ProductSelection } from "../../types/selection";

type CatalogView = "screens" | "modules" | "roles" | "journeys";

interface CatalogInspectorProps {
  selection: ProductSelection | null;
  onClose?: () => void;
  onNavigate?: (selection: ProductSelection) => void;
}

function CatalogInspector({
  selection,
  onClose,
  onNavigate,
}: CatalogInspectorProps) {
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
      <aside className="node-inspector catalog-inspector">
        <div className="inspector-empty">
          <div className="inspector-empty-content">
            <div className="inspector-empty-icon">
              {view === "screens"
                ? "SC"
                : view === "modules"
                  ? "MO"
                  : "RO"}
            </div>

            <h3>Select an item</h3>

            <p>
              Select an item to inspect its relationships
              across the Hospital OS.
            </p>
          </div>
        </div>
      </aside>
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

        <InspectorSection label="JOURNEYS">
          {relatedJourneys.length > 0 ? (
            <div className="inspector-children">
              {relatedJourneys.map((journey) => (
                <div
                  key={journey.id}
                  className="inspector-child"
                >
                  <span className="inspector-child-type">
                    JOURNEY
                  </span>

                  <span className="inspector-child-label">
                    {journey.name}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <EmptyRelationship text="No journeys mapped yet." />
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
                <div
                  key={journey.id}
                  className="inspector-child"
                >
                  <span className="inspector-child-type">
                    JOURNEY
                  </span>

                  <span className="inspector-child-label">
                    {journey.name}
                  </span>
                </div>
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

  return (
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

      <InspectorSection label="JOURNEYS">
        {relatedJourneys.length > 0 ? (
          <div className="inspector-children">
            {relatedJourneys.map((journey) => (
              <div
                key={journey.id}
                className="inspector-child"
              >
                <span className="inspector-child-type">
                  JOURNEY
                </span>

                <span className="inspector-child-label">
                  {journey.name}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <EmptyRelationship text="No journeys mapped yet." />
        )}
      </InspectorSection>
    </aside>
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























