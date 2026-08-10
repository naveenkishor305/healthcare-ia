import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  MarkerType,
  type Edge,
  type Node,
  type NodeChange,
  type ReactFlowInstance,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { patientRegistrationJourney } from "../../data/journeys/patientRegistration";
import type { JourneyStep, UserJourney } from "../../types/journey";
import { layoutJourneyNodes } from "../../utils/layoutJourney";
import JourneyCustomNode from "../nodes/JourneyCustomNode";
import JourneyInspector from "../panels/JourneyInspector";

const journeys: UserJourney[] = [
  patientRegistrationJourney,
];

const nodeTypes = {
  journeyNode: JourneyCustomNode,
};

interface JourneyCanvasProps {
  onNavigate?: (
    view: "roles" | "modules" | "screens",
    id: string,
  ) => void;
}

const journeyFitViewOptions = {
  padding: 0.1,
  minZoom: 0.7,
  maxZoom: 1.12,
};

function getDecisionSourceHandle(
  nextStepIds: string[],
  nextStepId: string,
) {
  const index = nextStepIds.indexOf(nextStepId);

  if (nextStepIds.length === 1) {
    return "source-bottom";
  }

  if (index === 0) {
    return "source-left";
  }

  if (index === nextStepIds.length - 1) {
    return "source-right";
  }

  return "source-bottom";
}

function JourneyCanvas({
  onNavigate,
}: JourneyCanvasProps) {
  const [selectedJourneyId, setSelectedJourneyId] = useState(
    patientRegistrationJourney.id,
  );

  const [selectedStep, setSelectedStep] =
    useState<JourneyStep | null>(null);

  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance | null>(null);

  const [manualPositions, setManualPositions] =
    useState<Record<string, { x: number; y: number }>>({});

  const selectedJourney =
    journeys.find(
      (journey) => journey.id === selectedJourneyId,
    ) ?? patientRegistrationJourney;

  const handleSelectStep = (step: JourneyStep) => {
    setSelectedStep(step);
  };

  const edges = useMemo<Edge[]>(
    () =>
      selectedJourney.steps.flatMap((step) =>
        (step.nextStepIds ?? []).map((nextStepId) => {
          const sourceHandle =
            step.type === "decision"
              ? getDecisionSourceHandle(
                  step.nextStepIds ?? [],
                  nextStepId,
                )
              : "source-bottom";

          const targetStep = selectedJourney.steps.find(
            (candidate) => candidate.id === nextStepId,
          );

          const incomingSteps = selectedJourney.steps.filter(
            (candidate) =>
              (candidate.nextStepIds ?? []).includes(nextStepId),
          );

          const incomingIndex = incomingSteps.findIndex(
            (candidate) => candidate.id === step.id,
          );

          const targetHandle =
            targetStep?.type === "end" &&
            incomingSteps.length > 1
              ? incomingIndex === 0
                ? "target-left"
                : "target-right"
              : "target-top";
          return {
            id: `${step.id}-${nextStepId}`,
            source: step.id,
            target: nextStepId,
            sourceHandle,
            targetHandle,
            type: "smoothstep",
            pathOptions: {
              offset: 24,
              stepPosition: 0.5,
            },
            markerEnd: {
              type: MarkerType.ArrowClosed,
            },
          };
        }),
      ),
    [selectedJourney],
  );

  const nodes = useMemo<Node[]>(() => {
    const rawNodes: Node[] = selectedJourney.steps.map((step) => ({
      id: step.id,
      position: {
        x: 0,
        y: 0,
      },
      data: {
        label: step.label,
        description: step.description,
        step,
        onSelect: handleSelectStep,
      },
      type: "journeyNode",
    }));

    const laidOutNodes = layoutJourneyNodes(
      rawNodes,
      edges,
    );

    return laidOutNodes.map((node) => ({
      ...node,
      position:
        manualPositions[node.id] ?? node.position,
    }));
  }, [selectedJourney, edges, manualPositions]);

  const fitJourneyView = useCallback(
    (instance: ReactFlowInstance, duration = 0) => {
      instance.fitView({
        ...journeyFitViewOptions,
        duration,
      });
    },
    [],
  );

  const handleNodesChange = useCallback(
    (changes: NodeChange[]) => {
      const positionChanges = changes.filter(
        (change) =>
          change.type === "position" &&
          change.position,
      );

      if (positionChanges.length === 0) {
        return;
      }

      setManualPositions((current) => {
        const next = { ...current };

        positionChanges.forEach((change) => {
          if (
            change.type === "position" &&
            change.position
          ) {
            next[change.id] = {
              x: change.position.x,
              y: change.position.y,
            };
          }
        });

        return next;
      });
    },
    [],
  );

  const handleFitView = () => {
    if (!reactFlowInstance) {
      return;
    }

    fitJourneyView(reactFlowInstance, 400);
  };

  const handleInit = (instance: ReactFlowInstance) => {
    setReactFlowInstance(instance);
  };

  useEffect(() => {
    if (!reactFlowInstance) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      fitJourneyView(reactFlowInstance);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [fitJourneyView, nodes, reactFlowInstance]);

  const handlePaneClick = () => {
    setSelectedStep(null);
  };

  return (
    <div className="journey-workspace">
      <div className="journey-canvas-column">
        <div className="journey-toolbar">
          <div className="journey-toolbar-title">
            <span className="journey-toolbar-eyebrow">
              JOURNEY
            </span>

            <h3>{selectedJourney.name}</h3>

            <p>{selectedJourney.description}</p>
          </div>

          <div className="journey-toolbar-actions">
            <label htmlFor="journey-select">
              Select Journey
            </label>

            <select
              id="journey-select"
              value={selectedJourneyId}
              onChange={(event) => {
                setSelectedJourneyId(event.target.value);
                setSelectedStep(null);
              }}
            >
              {journeys.map((journey) => (
                <option
                  key={journey.id}
                  value={journey.id}
                >
                  {journey.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="ia-toolbar-button"
              onClick={handleFitView}
            >
              Fit View
            </button>
          </div>
        </div>

        <div className="journey-flow">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={handleNodesChange}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={journeyFitViewOptions}
            minZoom={0.45}
            maxZoom={1.6}
            onInit={handleInit}
            onPaneClick={handlePaneClick}
          >
            <Background gap={24} size={1} />
            <Controls />
            <MiniMap />
          </ReactFlow>
        </div>
      </div>

      <JourneyInspector
        step={selectedStep}
        onClose={() => setSelectedStep(null)}
        onNavigate={onNavigate}
      />
    </div>
  );
}

export default JourneyCanvas;














