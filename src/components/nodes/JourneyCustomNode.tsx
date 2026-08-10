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

  const isTerminal =
    step.type === "start" || step.type === "end";

  const isDecision = step.type === "decision";

  return (
    <div
      className={`journey-node journey-node-${step.type}`}
      onClick={() => nodeData.onSelect?.(step)}
    >
      <Handle
        type="target"
        position={Position.Top}
        id="target-top"
        className="journey-node-handle"
      />

      {step.type === "end" && (
        <>
          <Handle
            type="target"
            position={Position.Left}
            id="target-left"
            className="journey-node-handle journey-node-target-left"
          />

          <Handle
            type="target"
            position={Position.Right}
            id="target-right"
            className="journey-node-handle journey-node-target-right"
          />
        </>
      )}

      {isDecision ? (
        <>
          <div className="journey-decision-shape" />

          <div className="journey-decision-content">
            <span className="journey-node-type">
              {step.type}
            </span>

            <div className="journey-node-title">
              {step.label}
            </div>
          </div>

          <Handle
            type="source"
            position={Position.Left}
            id="source-left"
            className="journey-node-handle journey-node-handle-left"
          />

          <Handle
            type="source"
            position={Position.Right}
            id="source-right"
            className="journey-node-handle journey-node-handle-right"
          />

          <Handle
            type="source"
            position={Position.Bottom}
            id="source-bottom"
            className="journey-node-handle"
          />
        </>
      ) : (
        <div className={isTerminal ? "journey-terminal-content" : undefined}>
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

          {(step.roleId ||
            step.moduleId ||
            step.screenId) && (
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
          )}
        </div>
      )}

      {!isDecision && (
        <Handle
          type="source"
          position={Position.Bottom}
          id="source-bottom"
          className="journey-node-handle"
        />
      )}
    </div>
  );
}

export default JourneyCustomNode;

