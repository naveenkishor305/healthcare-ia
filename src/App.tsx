import { useState } from "react";
import "./App.css";
import IACanvas from "./components/canvas/IACanvas";
import JourneyCanvas from "./components/canvas/JourneyCanvas";

type ViewMode = "ia" | "journeys";

const VIEW_STORAGE_KEY = "hospital-os-view";

function getInitialView(): ViewMode {
  const storedView = localStorage.getItem(VIEW_STORAGE_KEY);

  return storedView === "journeys" ? "journeys" : "ia";
}

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>(
    getInitialView,
  );

  const handleViewChange = (view: ViewMode) => {
    setViewMode(view);
    localStorage.setItem(VIEW_STORAGE_KEY, view);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Hospital OS</h1>
          <p>Information Architecture & Journey Explorer</p>
        </div>

        <div className="view-switcher">
          <button
            className={viewMode === "ia" ? "active" : ""}
            onClick={() => handleViewChange("ia")}
          >
            Information Architecture
          </button>

          <button
            className={viewMode === "journeys" ? "active" : ""}
            onClick={() => handleViewChange("journeys")}
          >
            User Journeys
          </button>
        </div>
      </header>

      <div className="app-body">
        <aside className="sidebar">
          <nav>
            <button className="nav-item active">Architecture</button>
            <button className="nav-item">Journeys</button>
            <button className="nav-item">Screens</button>
            <button className="nav-item">Modules</button>
            <button className="nav-item">Roles</button>
          </nav>
        </aside>

        <main className="workspace">
          <div className="workspace-header">
            <div>
              <span className="eyebrow">
                {viewMode === "ia" ? "SYSTEM VIEW" : "JOURNEY VIEW"}
              </span>

              <h2>
                {viewMode === "ia"
                  ? "Information Architecture"
                  : "User Journeys"}
              </h2>
            </div>
          </div>

          <div className="canvas-placeholder">
            {viewMode === "ia" ? (
              <IACanvas />
            ) : (
              <JourneyCanvas />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
