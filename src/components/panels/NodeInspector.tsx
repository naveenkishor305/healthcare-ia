import type { IANode } from "../../types/ia";

interface NodeInspectorProps {
  node: IANode | null;
  allNodes: IANode[];
  onSelectNode?: (node: IANode) => void;
  onClose?: () => void;
}

function NodeInspector({
  node,
  allNodes,
  onSelectNode,
  onClose,
}: NodeInspectorProps) {
  if (!node) {
    return (
      <aside className="node-inspector">
        <div className="inspector-empty">
          <div className="inspector-empty-icon">
            IA
          </div>

          <h3>Select a node</h3>

          <p>
            Select an item in the architecture to inspect its structure,
            relationships, and metadata.
          </p>
        </div>
      </aside>
    );
  }

  const children = allNodes.filter(
    (child) => child.parentId === node.id,
  );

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

      {node.parentId && (
        <div className="inspector-section">
          <span className="inspector-label">
            PARENT
          </span>

          <div className="inspector-value">
            {node.parentId}
          </div>
        </div>
      )}

      {node.moduleId && (
        <div className="inspector-section">
          <span className="inspector-label">
            MODULE
          </span>

          <div className="inspector-value">
            {node.moduleId}
          </div>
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
                onClick={() => onSelectNode?.(child)}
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

      {node.roleIds && node.roleIds.length > 0 && (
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
