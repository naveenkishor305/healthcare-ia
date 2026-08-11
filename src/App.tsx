import { useState } from "react";
import "./App.css";

import IACanvas from "./components/canvas/IACanvas";
import JourneyCanvas from "./components/canvas/JourneyCanvas";
import CatalogView from "./components/CatalogView";
import CatalogInspector from "./components/panels/CatalogInspector";

import { hospitalOSModel } from "./data/productModel";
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

  const handleViewChange = (
  view: ViewMode,
  id?: string,
) => {
  setViewMode(view);

  if (
    id &&
    (view === "screens" ||
      view === "modules" ||
      view === "roles")
  ) {
    setSelection({
      type: view === "screens"
        ? "screen"
        : view === "modules"
        ? "module"
        : "role",
      id,
    });
  } else {
    setSelection(null);
  }

  localStorage.setItem(VIEW_STORAGE_KEY, view);
};


  const screenItems = hospitalOSModel.screens.map((screen) => ({
    id: screen.id,
    name: screen.name,
    description: screen.description,
    meta: screen.status,
  }));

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
      return <IACanvas />;

    case "journeys":
      return (
        <JourneyCanvas
          onNavigate={(view, id) => {
        handleViewChange(view, id);
      }}
        />
      );

    case "screens":
      return (
        <div className="catalog-workspace">
          <CatalogView
            eyebrow="SYSTEM INVENTORY"
            title="Screens"
            description="Screens and interface surfaces that make up the hospital product."
            items={screenItems}
            selectedId={selection?.id}
            onSelect={(id) => setSelection({ type: "screen", id })}
          />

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
          />
        </div>
      );

    case "modules":
      return (
        <div className="catalog-workspace">
          <CatalogView
            eyebrow="SYSTEM INVENTORY"
            title="Modules"
            description="Major functional areas that organize the Hospital OS."
            items={moduleItems}
            selectedId={selection?.id}
            onSelect={(id) => setSelection({ type: "module", id })}
          />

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
          />
        </div>
      );

    case "roles":
      return (
        <div className="catalog-workspace">
          <CatalogView
            eyebrow="SYSTEM INVENTORY"
            title="Roles"
            description="People and operational roles that interact with the system."
            items={roleItems}
            selectedId={selection?.id}
            onSelect={(id) => setSelection({ type: "role", id })}
          />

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
          />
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
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Hospital OS</h1>
          <p>
            Information Architecture & Journey Explorer
          </p>
        </div>

        <div className="app-header-context">
          <span className="app-header-eyebrow">
            CURRENT VIEW
          </span>

          <span className="app-header-view">
            {viewLabels[viewMode]}
          </span>
        </div>
      </header>

      <div className="app-body">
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








































