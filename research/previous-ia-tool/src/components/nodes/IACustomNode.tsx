import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { IANode } from "../../types/ia";
import { getScreen } from "../../data/queries";
import type { Screen } from "../../data/screens/screens";

type IACustomNodeData = {
  label: string;
  description?: string;
  iaNode?: IANode;
  hasChildren?: boolean;
  isExpanded?: boolean;
  onToggle?: (nodeId: string) => void;
};

function IACustomNode({ data }: NodeProps) {
  const nodeData = data as unknown as IACustomNodeData;

  const nodeType = nodeData.iaNode?.type ?? "module";
  const nodeId = nodeData.iaNode?.id ?? "";
  const hasChildren = nodeData.hasChildren === true;
  const isExpanded = nodeData.isExpanded === true;

  let screen: Screen | undefined;
  if (nodeType === "page" || nodeType === "modal") {
    screen = getScreen(nodeId);
  }

  return (
    <div className={`ia-node ia-node-${nodeType}`}>
      <Handle
        type="target"
        position={Position.Top}
        className="ia-node-handle"
      />

      <div className="ia-node-header">
        <span className="ia-node-type">
          {nodeType}
        </span>

        {hasChildren && (
          <button
            type="button"
            className="ia-node-toggle"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              nodeData.onToggle?.(nodeId);
            }}
            title={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? "-" : "+"}
          </button>
        )}
      </div>

      <div className="ia-node-title">
        {nodeData.label}
      </div>

      {nodeData.description && (
        <div className="ia-node-description">
          {nodeData.description}
        </div>
      )}

      {screen?.detail && (
        <div className="ia-node-detail">
          {screen.detail.purpose && (
            <div className="ia-node-detail-section">
              <div className="ia-node-detail-label">
                Purpose
              </div>
              <div className="ia-node-detail-value">
                {screen.detail.purpose}
              </div>
            </div>
          )}

          {screen.detail.sections && screen.detail.sections.length > 0 && (
            <div className="ia-node-detail-section">
              <div className="ia-node-detail-label">
                Sections
              </div>
              <ul className="ia-node-detail-list">
                {screen.detail.sections.map((section) => (
                  <li key={section.id}>
                    <span className="ia-node-detail-type">
                      {section.type}
                    </span>
                    <span className="ia-node-detail-item">
                      {section.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {screen.detail.actions && screen.detail.actions.length > 0 && (
            <div className="ia-node-detail-section">
              <div className="ia-node-detail-label">
                Actions
              </div>
              <ul className="ia-node-detail-list">
                {screen.detail.actions.slice(0, 4).map((action) => (
                  <li key={action.id}>
                    <span className="ia-node-detail-type">
                      {action.type}
                    </span>
                    <span className="ia-node-detail-item">
                      {action.label}
                    </span>
                  </li>
                ))}
                {screen.detail.actions.length > 4 && (
                  <li className="ia-node-detail-more">
                    +{screen.detail.actions.length - 4} more
                  </li>
                )}
              </ul>
            </div>
          )}

          {screen.detail.fields && screen.detail.fields.length > 0 && (
            <div className="ia-node-detail-section">
              <div className="ia-node-detail-label">
                Fields
              </div>
              <ul className="ia-node-detail-list">
                {screen.detail.fields.slice(0, 4).map((field) => (
                  <li key={field.id}>
                    <span className="ia-node-detail-type">
                      {field.type}
                    </span>
                    <span className="ia-node-detail-item">
                      {field.label}
                      {field.required && " *"}
                    </span>
                  </li>
                ))}
                {screen.detail.fields.length > 4 && (
                  <li className="ia-node-detail-more">
                    +{screen.detail.fields.length - 4} more
                  </li>
                )}
              </ul>
            </div>
          )}

          {screen.detail.navigation && screen.detail.navigation.length > 0 && (
            <div className="ia-node-detail-section">
              <div className="ia-node-detail-label">
                Navigation
              </div>
              <ul className="ia-node-detail-list">
                {screen.detail.navigation.slice(0, 3).map((nav) => (
                  <li key={nav.targetScreenId}>
                    <span className="ia-node-detail-type">
                      link
                    </span>
                    <span className="ia-node-detail-item">
                      {nav.label}
                    </span>
                  </li>
                ))}
                {screen.detail.navigation.length > 3 && (
                  <li className="ia-node-detail-more">
                    +{screen.detail.navigation.length - 3} more
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        className="ia-node-handle"
      />
    </div>
  );
}

export default IACustomNode;
