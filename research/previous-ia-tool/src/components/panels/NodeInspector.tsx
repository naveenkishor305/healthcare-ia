import { getScreen, getModule, getJourneysForScreen } from "../../data/queries";
import type { IANode } from "../../types/ia";
import type { ProductSelection } from "../../types/selection";

interface NodeInspectorProps {
  node: IANode | null;
  allNodes: IANode[];
  onSelectNode?: (node: IANode) => void;
  onSelectProduct?: (selection: ProductSelection) => void;
  onClose?: () => void;
  onToggleCollapse?: () => void;
}

function NodeInspector({
  node,
  allNodes,
  onSelectNode,
  onSelectProduct,
  onClose,
  onToggleCollapse,
}: NodeInspectorProps) {
  if (!node) {
    return (
      <aside className="node-inspector">
        <div className="inspector-header" style={{ justifyContent: "space-between" }}>
          <div className="inspector-icon">IA</div>
          {onToggleCollapse && (
            <button
              className="inspector-collapse-btn"
              onClick={onToggleCollapse}
              title="Collapse"
            >
              ←
            </button>
          )}
        </div>
        <div className="inspector-empty">
          <div style={{ textAlign: "center" }}>
            <h3>Select a node</h3>

            <p>
              Select an item in the architecture to inspect its structure,
              relationships, and metadata.
            </p>
          </div>
        </div>
      </aside>
    );
  }

  const children = allNodes.filter(
    (child) => child.parentId === node.id,
  );

  const getProductSelection = (): ProductSelection | null => {
    if (node.type === "module") {
      return {
        type: "module",
        id: node.id,
      };
    }

    if (node.type === "page" || node.type === "modal") {
      return {
        type: "screen",
        id: node.id,
      };
    }

    return null;
  };

  const handleProductSelection = () => {
    const selection = getProductSelection();

    if (selection) {
      onSelectProduct?.(selection);
    }
  };

  const screenDetail =
    node.type === "page" || node.type === "modal"
      ? getScreen(node.id)
      : null;
  const screenModule = screenDetail?.moduleId ? getModule(screenDetail.moduleId) : null;
  const screenJourneys = screenDetail ? getJourneysForScreen(screenDetail.id) : [];

  return (
    <aside className="node-inspector">
      <div className="inspector-header">
        <div>
          <span className="inspector-type">
            {node.type}
          </span>

          <h3>{node.label}</h3>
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

      {node.description && (
        <div className="inspector-section">
          <span className="inspector-label">
            DESCRIPTION
          </span>

          <p className="inspector-description">
            {node.description}
          </p>
        </div>
      )}

      <div className="inspector-section">
        <span className="inspector-label">
          NODE ID
        </span>

        <code className="inspector-code">
          {node.id}
        </code>
      </div>

      {(node.type === "page" || node.type === "modal") && (
        <div className="inspector-section">
          <span className="inspector-label">
            PRESENTATION
          </span>

          <span className={`presentation-badge ${node.type === "modal" ? "modal" : "screen"}`}>
            {node.type === "modal" ? "Popup / Modal" : "Full Screen"}
          </span>
        </div>
      )}

      {getProductSelection() && (
        <div className="inspector-section">
          <button
            type="button"
            className="inspector-link"
            onClick={handleProductSelection}
          >
            Open in system inventory
          </button>
        </div>
      )}

      {screenDetail?.detail?.purpose && (
        <div className="inspector-section">
          <span className="inspector-label">
            PURPOSE
          </span>

          <p className="inspector-description">
            {screenDetail.detail.purpose}
          </p>
        </div>
      )}

      {screenModule && (
        <div className="inspector-section">
          <span className="inspector-label">
            MODULE
          </span>

          <div className="inspector-child">
            <span className="inspector-child-type">
              {screenModule.name}
            </span>
          </div>
        </div>
      )}

      {screenDetail?.roleIds && screenDetail.roleIds.length > 0 && (
        <div className="inspector-section">
          <span className="inspector-label">
            ROLES
          </span>

          <div className="inspector-children">
            {screenDetail.roleIds.map((roleId) => (
              <div
                key={roleId}
                className="inspector-child"
              >
                <span className="inspector-child-type">
                  ROLE
                </span>

                <span className="inspector-child-label">
                  {roleId}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {screenDetail?.detail?.sections && screenDetail.detail.sections.length > 0 && (
        <div className="inspector-section">
          <span className="inspector-label">
            SECTIONS
          </span>

          <div className="inspector-children">
            {screenDetail.detail.sections.slice(0, 4).map((section) => (
              <div
                key={section.id}
                className="inspector-child"
              >
                <span className="inspector-child-type">
                  {section.type}
                </span>

                <span className="inspector-child-label">
                  {section.name}
                </span>
              </div>
            ))}
            {screenDetail.detail.sections.length > 4 && (
              <div className="inspector-child">
                <span className="inspector-child-label">
                  +{screenDetail.detail.sections.length - 4} more
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {screenJourneys.length > 0 && (
        <div className="inspector-section">
          <span className="inspector-label">
            USED IN JOURNEYS
          </span>

          <div className="inspector-children">
            {screenJourneys.slice(0, 3).map((journey) => (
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
            {screenJourneys.length > 3 && (
              <div className="inspector-child">
                <span className="inspector-child-label">
                  +{screenJourneys.length - 3} more
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {node.parentId && (
        <div className="inspector-section">
          <span className="inspector-label">
            PARENT
          </span>

          {(() => {
            const parentNode = allNodes.find(n => n.id === node.parentId);
            return (
              <button
                type="button"
                className="inspector-child"
                onClick={() => {
                  if (parentNode) {
                    onSelectNode?.(parentNode);
                  }
                }}
              >
                <span className="inspector-child-type">
                  {parentNode?.type}
                </span>

                <span className="inspector-child-label">
                  {parentNode?.label || node.parentId}
                </span>
              </button>
            );
          })()}
        </div>
      )}

      {children.length > 0 && (
        <div className="inspector-section">
          <span className="inspector-label">
            CHILDREN
          </span>

          <div className="inspector-children">
            {children.map((child) => (
              <button
                key={child.id}
                type="button"
                className="inspector-child"
                onClick={() => {
                  onSelectNode?.(child);
                }}
              >
                <span className="inspector-child-type">
                  {child.type}
                </span>

                <span className="inspector-child-label">
                  {child.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {node.roleIds && node.roleIds.length > 0 && !screenDetail && (
        <div className="inspector-section">
          <span className="inspector-label">
            ROLES
          </span>

          <div className="inspector-tags">
            {node.roleIds.map((roleId) => (
              <span
                key={roleId}
                className="inspector-tag"
              >
                {roleId}
              </span>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

export default NodeInspector;

