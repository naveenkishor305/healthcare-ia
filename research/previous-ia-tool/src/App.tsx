import { useState } from "react";
import "./App.css";

import IACanvas from "./components/canvas/IACanvas";
import JourneyCanvas from "./components/canvas/JourneyCanvas";
import CatalogView from "./components/CatalogView";
import CatalogInspector from "./components/panels/CatalogInspector";

import { hospitalOSModel } from "./data/productModel";
import { screenCategories } from "./data/screens/screenCategories";
import type { ProductSelection } from "./types/selection";



type ViewMode =
  | "architecture"
  | "journeys"
  | "screens"
  | "modules"
  | "roles";

const VIEW_STORAGE_KEY = "hospital-os-view";

function getInitialView(): ViewMode {
  const storedView = localStorage.getItem(VIEW_STORAGE_KEY);

  const validViews: ViewMode[] = [
    "architecture",
    "journeys",
    "screens",
    "modules",
    "roles",
  ];

  if (
    storedView &&
    validViews.includes(storedView as ViewMode)
  ) {
    return storedView as ViewMode;
  }

  return "architecture";
}

function App() {
  const [selection, setSelection] =
useState<ProductSelection | null>(null);
  const [viewMode, setViewMode] =
    useState<ViewMode>(getInitialView);
  const [isPanelCollapsed, setIsPanelCollapsed] = useState(false);
  const [isWireframeFullscreen, setIsWireframeFullscreen] = useState(false);

  const handleViewChange = (
  view: ViewMode,
  id?: string,
) => {
  setViewMode(view);

  if (
    id &&
    (view === "screens" ||
      view === "modules" ||
      view === "roles" || view === "journeys")
  ) {
    setSelection({
      type: view === "screens"
        ? "screen"
        : view === "modules"
        ? "module"
        : view === "roles" ? "role" : "journey",
      id,
    });
  } else {
    setSelection(null);
  }

  localStorage.setItem(VIEW_STORAGE_KEY, view);
};


  const screenById = new Map(
    hospitalOSModel.screens.map((screen) => [screen.id, screen]),
  );

  const categorizedScreenIds = new Set(
    screenCategories.flatMap((category) => category.screenIds),
  );

  const screenItems = [
    ...screenCategories.flatMap((category) =>
      category.screenIds
        .map((screenId) => screenById.get(screenId))
        .filter((screen): screen is (typeof hospitalOSModel.screens)[number] =>
          Boolean(screen),
        )
        .map((screen) => ({
          id: screen.id,
          name: screen.name,
          description: screen.description,
          meta: screen.status,
          groupLabel: category.label,
          groupDescription: category.description,
          presentation: screen.presentation,
        })),
    ),
    ...hospitalOSModel.screens
      .filter((screen) => !categorizedScreenIds.has(screen.id))
      .map((screen) => ({
        id: screen.id,
        name: screen.name,
        description: screen.description,
        meta: screen.status,
        groupLabel: "Uncategorized",
        groupDescription: "Screens not yet assigned to a category.",
        presentation: screen.presentation,
      })),
  ];

  const moduleItems = hospitalOSModel.modules.map((module) => ({
    id: module.id,
    name: module.name,
    description: module.description,
    meta: "module",
  }));

  const roleItems = hospitalOSModel.roles.map((role) => ({
    id: role.id,
    name: role.name,
    description: role.description,
    meta: "role",
  }));


  const renderView = () => {
  switch (viewMode) {
    case "architecture":
      return (
        <IACanvas
          onSelectProduct={(nextSelection) => {
            setSelection(nextSelection);
            if (nextSelection.type === "module") {
              handleViewChange("modules", nextSelection.id);
            } else if (nextSelection.type === "screen") {
              handleViewChange("screens", nextSelection.id);
            }
          }}
          isPanelCollapsed={isPanelCollapsed}
          onTogglePanelCollapse={() => setIsPanelCollapsed(!isPanelCollapsed)}
        />
      );

    case "journeys":
      return (
        <JourneyCanvas
          selectedJourneyId={selection?.type === "journey" ? selection.id : undefined}
          onSelectJourney={(id) => setSelection({ type: "journey", id })}
          onNavigate={(view, id) => {
        handleViewChange(view, id);
      }}
        />
      );

    case "screens":
      return (
        <div className={`catalog-workspace ${isWireframeFullscreen ? "wireframe-fullscreen" : ""} ${isPanelCollapsed ? "panel-collapsed" : ""}`}>
          {!isWireframeFullscreen && (
            <CatalogView
              eyebrow="SYSTEM INVENTORY"
              title="Screens"
              description="Screens and interface surfaces that make up the hospital product."
              items={screenItems}
              selectedId={selection?.id}
              onSelect={(id) => setSelection({ type: "screen", id })}
            />
          )}

          {!isPanelCollapsed && (
            <CatalogInspector
          selection={selection}
              onClose={() => setSelection(null)}
              onNavigate={(nextSelection) => {
            setSelection(nextSelection);
            handleViewChange(
              nextSelection.type === "screen"
                ? "screens"
                : nextSelection.type === "module"
                ? "modules"
                : "roles",
              nextSelection.id,
            );
          }}
              isPanelCollapsed={isPanelCollapsed}
              onTogglePanelCollapse={() => setIsPanelCollapsed(!isPanelCollapsed)}
              isWireframeFullscreen={isWireframeFullscreen}
              onToggleWireframeFullscreen={() => setIsWireframeFullscreen(!isWireframeFullscreen)}
            />
          )}

          {isPanelCollapsed && (
            <div className="panel-collapsed-toggle">
              <button
                className="panel-expand-btn"
                onClick={() => setIsPanelCollapsed(false)}
                title="Expand panel"
              >
                ?
              </button>
            </div>
          )}
        </div>
      );

    case "modules":
      return (
        <div className={`catalog-workspace ${isPanelCollapsed ? "panel-collapsed" : ""}`}>
          <CatalogView
            eyebrow="SYSTEM INVENTORY"
            title="Modules"
            description="Major functional areas that organize the Hospital OS."
            items={moduleItems}
            selectedId={selection?.id}
            onSelect={(id) => setSelection({ type: "module", id })}
          />

          {!isPanelCollapsed && (
            <CatalogInspector
          selection={selection}
              onClose={() => setSelection(null)}
              onNavigate={(nextSelection) => {
            setSelection(nextSelection);
            handleViewChange(
              nextSelection.type === "screen"
                ? "screens"
                : nextSelection.type === "module"
                ? "modules"
                : "roles",
              nextSelection.id,
            );
          }}
              isPanelCollapsed={isPanelCollapsed}
              onTogglePanelCollapse={() => setIsPanelCollapsed(!isPanelCollapsed)}
            />
          )}

          {isPanelCollapsed && (
            <div className="panel-collapsed-toggle">
              <button
                className="panel-expand-btn"
                onClick={() => setIsPanelCollapsed(false)}
                title="Expand panel"
              >
                ?
              </button>
            </div>
          )}
        </div>
      );

    case "roles":
      return (
        <div className={`catalog-workspace ${isPanelCollapsed ? "panel-collapsed" : ""}`}>
          <CatalogView
            eyebrow="SYSTEM INVENTORY"
            title="Roles"
            description="People and operational roles that interact with the system."
            items={roleItems}
            selectedId={selection?.id}
            onSelect={(id) => setSelection({ type: "role", id })}
          />

          {!isPanelCollapsed && (
            <CatalogInspector
          selection={selection}
              onClose={() => setSelection(null)}
              onNavigate={(nextSelection) => {
            setSelection(nextSelection);
            handleViewChange(
              nextSelection.type === "screen"
                ? "screens"
                : nextSelection.type === "module"
                ? "modules"
                : "roles",
              nextSelection.id,
            );
          }}
              isPanelCollapsed={isPanelCollapsed}
              onTogglePanelCollapse={() => setIsPanelCollapsed(!isPanelCollapsed)}
            />
          )}

          {isPanelCollapsed && (
            <div className="panel-collapsed-toggle">
              <button
                className="panel-expand-btn"
                onClick={() => setIsPanelCollapsed(false)}
                title="Expand panel"
              >
                ?
              </button>
            </div>
          )}
        </div>
      );

    default:
      return null;
  }
};
const viewLabels: Record<ViewMode, string> = {
    architecture: "Information Architecture",
    journeys: "User Journeys",
    screens: "Screens",
    modules: "Modules",
    roles: "Roles",
  };

  return (
    <div className="ia-shell">
      <header className="ia-header">
        <div>
          <h1>Hospital OS</h1>
          <p>
            Information Architecture & Journey Explorer
          </p>
        </div>

        <div className="ia-header-context">
          <span className="ia-header-eyebrow">
            CURRENT VIEW
          </span>

          <span className="ia-header-view">
            {viewLabels[viewMode]}
          </span>
        </div>
      </header>

      <div className="ia-body">
        <aside className="sidebar">
          <nav>
            <button
              type="button"
              className={`nav-item ${
                viewMode === "architecture"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleViewChange("architecture")
              }
            >
              Architecture
            </button>

            <button
              type="button"
              className={`nav-item ${
                viewMode === "journeys"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleViewChange("journeys")
              }
            >
              Journeys
            </button>

            <button
              type="button"
              className={`nav-item ${
                viewMode === "screens"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleViewChange("screens")
              }
            >
              Screens
            </button>

            <button
              type="button"
              className={`nav-item ${
                viewMode === "modules"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleViewChange("modules")
              }
            >
              Modules
            </button>

            <button
              type="button"
              className={`nav-item ${
                viewMode === "roles"
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleViewChange("roles")
              }
            >
              Roles
            </button>
          </nav>
        </aside>

        <main className="workspace">
          <div className="workspace-header">
            <div>
              <span className="eyebrow">
                HOSPITAL OS
              </span>

              <h2>{viewLabels[viewMode]}</h2>
            </div>
          </div>

          <div className="canvas-placeholder">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;


















































