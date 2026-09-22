import type { ScreenWireframe } from "../../types/wireframe";

interface ScreenWireframeProps {
  wireframe: ScreenWireframe;
}

function ScreenWireframe({ wireframe }: ScreenWireframeProps) {
  const isModal = wireframe.presentation === "modal";

  return (
    <div className={`screen-wireframe${isModal ? " screen-wireframe-modal" : ""}`}>
      <div className={`wireframe-container${isModal ? " wireframe-container-modal" : ""}`}>
        {/* Header */}
        <div className="wireframe-header">
          <div className="wireframe-header-top">
            <span className={`presentation-badge ${isModal ? "modal" : "screen"}`}>
              {isModal ? "Popup / Modal" : "Full Screen"}
            </span>

            {isModal && (
              <span className="wireframe-modal-close" aria-hidden="true">
                ×
              </span>
            )}
          </div>

          <div className="wireframe-title">
            {wireframe.title}
          </div>
          <div className="wireframe-description">
            {wireframe.description}
          </div>
        </div>

        {/* Main Content Area */}
        <div
          className={`wireframe-content wireframe-layout-${wireframe.layout}`}
        >
          {wireframe.elements.map((element, idx) => (
            <div
              key={idx}
              className={`wireframe-element wireframe-${element.type}${
                element.fullWidth ? " full-width" : ""
              }`}
              style={{
                height: element.height,
              }}
            >
              {element.label && (
                <div className="wireframe-element-label">
                  {element.label}
                </div>
              )}

              {element.type === "header" && (
                <div className="wireframe-header-block">
                  <div className="wireframe-placeholder">
                    {element.content ||
                      element.label}
                  </div>
                </div>
              )}

              {element.type === "search" && (
                <div className="wireframe-search">
                  <div className="wireframe-search-input">
                    🔍
                  </div>
                  <div className="wireframe-placeholder">
                    {element.content}
                  </div>
                </div>
              )}

              {element.type === "section" && (
                <div className="wireframe-section">
                  <div className="wireframe-placeholder">
                    {element.content}
                  </div>
                </div>
              )}

              {element.type === "card" && (
                <div className="wireframe-card">
                  {element.items?.map((item, i) => (
                    <div key={i} className="wireframe-card-item">
                      • {item}
                    </div>
                  ))}
                  {element.content && (
                    <div className="wireframe-placeholder">
                      {element.content}
                    </div>
                  )}
                </div>
              )}

              {element.type === "table" && (
                <div className="wireframe-table">
                  <div className="wireframe-table-header">
                    {element.columns?.map((col, i) => (
                      <div key={i} className="wireframe-table-cell">
                        {col}
                      </div>
                    ))}
                  </div>
                  {Array.from({ length: element.rows || 3 }).map(
                    (_, rowIdx) => (
                      <div
                        key={rowIdx}
                        className="wireframe-table-row"
                      >
                        {element.columns?.map((_, colIdx) => (
                          <div
                            key={colIdx}
                            className="wireframe-table-cell"
                          />
                        ))}
                      </div>
                    ),
                  )}
                </div>
              )}

              {element.type === "form" && (
                <div className="wireframe-form">
                  {element.items?.map((item, i) => (
                    <div key={i} className="wireframe-form-field">
                      <div className="wireframe-form-label">
                        {item}
                      </div>
                      <div className="wireframe-form-input" />
                    </div>
                  ))}
                </div>
              )}

              {element.type === "list" && (
                <div className="wireframe-list">
                  {element.items?.map((item, i) => (
                    <div key={i} className="wireframe-list-item">
                      • {item}
                    </div>
                  ))}
                </div>
              )}

              {element.type === "tabs" && (
                <div className="wireframe-tabs">
                  {element.items?.map((item, i) => (
                    <div
                      key={i}
                      className={`wireframe-tab ${
                        i === 0 ? "active" : ""
                      }`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}

              {element.type === "summary" && (
                <div className="wireframe-summary">
                  <div className="wireframe-placeholder">
                    {element.content}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Actions Footer */}
        {(wireframe.primaryActions ||
          wireframe.secondaryActions) && (
          <div className="wireframe-actions">
            {wireframe.primaryActions?.map((action, idx) => (
              <button
                key={`primary-${idx}`}
                className="wireframe-button primary"
              >
                {action}
              </button>
            ))}
            {wireframe.secondaryActions?.map((action, idx) => (
              <button
                key={`secondary-${idx}`}
                className="wireframe-button secondary"
              >
                {action}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ScreenWireframe;
