import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { IANode } from "../../types/ia";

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

      <Handle
        type="source"
        position={Position.Bottom}
        className="ia-node-handle"
      />
    </div>
  );
}

export default IACustomNode;
