import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { JourneyStep } from "../../types/journey";
import { getScreen } from "../../data/queries";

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
                  <span>
                    {step.screenId}
                    {getScreen(step.screenId)?.presentation === "modal" &&
                      " (Popup)"}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        id="source-bottom"
        className="journey-node-handle"
      />
    </div>
  );
}

export default JourneyCustomNode;

