import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { JourneyStep } from "../../types/journey";

type JourneyNodeData = {
  label: string;
  description?: string;
  step: JourneyStep;
  onSelect?: (step: JourneyStep) => void;
};

function JourneyCustomNode({ data }: NodeProps) {
  const nodeData = data as unknown as JourneyNodeData;
  const step = nodeData.step;

  const isDecision = step.type === "decision";

  return (
    <div
      className={`journey-node journey-node-${step.type}`}
      onClick={() => nodeData.onSelect?.(step)}
    >
      <Handle
        id="target-top"
        type="target"
        position={Position.Top}
        className="journey-node-handle"
      />

      {isDecision ? (
        <>
          <div className="journey-decision-shape" />

          <div className="journey-decision-content">
            <div className="journey-node-type">
              {step.type}
            </div>

            <div className="journey-node-title">
              {step.label}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="journey-node-header">
            <span className="journey-node-type">
              {step.type}
            </span>
          </div>

          <div className="journey-node-title">
            {step.label}
          </div>

          {step.description && (
            <div className="journey-node-description">
              {step.description}
            </div>
          )}

          <div className="journey-node-meta-list">
            {step.roleId && (
              <div className="journey-node-meta">
                <span>Role:</span>
                <span>{step.roleId}</span>
              </div>
            )}

            {step.moduleId && (
              <div className="journey-node-meta">
                <span>Module:</span>
                <span>{step.moduleId}</span>
              </div>
            )}

            {step.screenId && (
              <div className="journey-node-meta">
                <span>Screen:</span>
                <span>{step.screenId}</span>
              </div>
            )}
          </div>
        </>
      )}

      {isDecision && (
        <>
          <Handle
            id="source-left"
            type="source"
            position={Position.Left}
            className="journey-node-handle journey-node-handle-left"
          />

          <Handle
            id="source-right"
            type="source"
            position={Position.Right}
            className="journey-node-handle journey-node-handle-right"
          />
        </>
      )}

      <Handle
        id="source-bottom"
        type="source"
        position={Position.Bottom}
        className="journey-node-handle"
      />
    </div>
  );
}

export default JourneyCustomNode;
