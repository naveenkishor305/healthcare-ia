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
  useNodesState,
  applyNodeChanges,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { hospitalOSModel } from "../../data/productModel";
import type { JourneyStep } from "../../types/journey";
import { layoutJourneyGraph } from "../../utils/layoutJourney";
import JourneyCustomNode from "../nodes/JourneyCustomNode";
import JourneyRoutedEdge from "../edges/JourneyRoutedEdge";
import JourneyInspector from "../panels/JourneyInspector";
import JourneyDiscoveryPanel from "../panels/JourneyDiscoveryPanel";

const nodeTypes = {
  journeyNode: JourneyCustomNode,
};

const edgeTypes = {
  journeyRoutedEdge: JourneyRoutedEdge,
};

interface JourneyCanvasProps {
  selectedJourneyId?: string;
  onSelectJourney?: (id: string) => void;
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

function JourneyCanvas({
  selectedJourneyId: propSelectedJourneyId,
  onSelectJourney,
  onNavigate,
}: JourneyCanvasProps) {
  const [internalSelectedJourneyId, setInternalSelectedJourneyId] = useState(
    hospitalOSModel.journeys[0]?.id || "",
  );

  const selectedJourneyId = propSelectedJourneyId ?? internalSelectedJourneyId;

  const [selectedStep, setSelectedStep] =
    useState<JourneyStep | null>(null);

  const [showJourneyDetails, setShowJourneyDetails] =
    useState(false);

  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance | null>(null);

  const [manualPositions, setManualPositions] =
    useState<Record<string, { x: number; y: number }>>({});

  const [isDiscoveryCollapsed, setIsDiscoveryCollapsed] =
    useState(false);

  const selectedJourney =
    hospitalOSModel.journeys.find(
      (journey) => journey.id === selectedJourneyId,
    ) ?? hospitalOSModel.journeys[0];

  const handleSelectStep = (step: JourneyStep) => {
    setSelectedStep(step);
    setShowJourneyDetails(false);
  };

  // Plain source/target pairs, independent of layout. Dagre needs these to
  // compute both node ranks and each edge's routed waypoints.
  const rawEdges = useMemo(
    () =>
      selectedJourney?.steps.flatMap((step) =>
        (step.nextStepIds ?? []).map((nextStepId) => ({
          id: `${step.id}-${nextStepId}`,
          source: step.id,
          target: nextStepId,
        })),
      ) ?? [],
    [selectedJourney],
  );

  const layout = useMemo(() => {
    if (!selectedJourney) {
      return { nodes: [] as Node[], edgePoints: {} };
    }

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
      draggable: true,
    }));

    return layoutJourneyGraph(rawNodes, rawEdges);
  }, [selectedJourney, rawEdges]);

  const edges = useMemo<Edge[]>(
    () =>
      rawEdges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        sourceHandle: "source-bottom",
        targetHandle: "target-top",
        type: "journeyRoutedEdge",
        // Dagre's own routed polyline for this edge — see JourneyRoutedEdge.
        data: { points: layout.edgePoints[edge.id] },
        markerEnd: {
          type: MarkerType.ArrowClosed,
        },
      })),
    [rawEdges, layout],
  );

  const initialNodes = useMemo<Node[]>(
    () =>
      layout.nodes.map((node) => ({
        ...node,
        position: manualPositions[node.id] ?? node.position,
      })),
    [layout, manualPositions],
  );

  const [nodes, setNodes] = useNodesState(initialNodes);

  useEffect(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  const fitJourneyView = useCallback(
    (instance: ReactFlowInstance, duration = 0) => {
      instance.fitView({
        ...journeyFitViewOptions,
        duration,
      });
    },
    [],
  );

  const handleNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes((nds) => applyNodeChanges(changes, nds));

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
  }, [setNodes]);

  const handleFitView = () => {
    if (!reactFlowInstance) {
      return;
    }

    fitJourneyView(reactFlowInstance, 400);
  };

  const handleResetLayout = () => {
    if (!selectedJourney) {
      return;
    }

    const stepIds = new Set(
      selectedJourney.steps.map((step) => step.id),
    );

    setManualPositions((current) => {
      const next = { ...current };
      stepIds.forEach((stepId) => {
        delete next[stepId];
      });
      return next;
    });

    if (reactFlowInstance) {
      window.requestAnimationFrame(() => {
        fitJourneyView(reactFlowInstance, 400);
      });
    }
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
    setShowJourneyDetails(false);
  };

  const handleSelectJourney = (id: string) => {
    if (!propSelectedJourneyId) {
      setInternalSelectedJourneyId(id);
    }
    onSelectJourney?.(id);
    setSelectedStep(null);
    setShowJourneyDetails(false);
  };

  return (
    <div className="journey-workspace">
      <JourneyDiscoveryPanel
        selectedJourneyId={selectedJourneyId}
        onSelectJourney={handleSelectJourney}
        isCollapsed={isDiscoveryCollapsed}
        onToggleCollapse={() =>
          setIsDiscoveryCollapsed((current) => !current)
        }
      />

      <div className="journey-canvas-column">
        <div className="journey-toolbar">
          <button
            type="button"
            className="journey-toolbar-title"
            onClick={() => {
              setShowJourneyDetails(true);
              setSelectedStep(null);
            }}
            style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
          >
            <span className="journey-toolbar-eyebrow">
              JOURNEY
            </span>

            <h3>{selectedJourney?.name}</h3>

            <p>{selectedJourney?.description}</p>
          </button>

          <div className="journey-toolbar-actions">
            <button
              type="button"
              className="ia-toolbar-button"
              onClick={handleFitView}
            >
              Fit View
            </button>

            <button
              type="button"
              className="ia-toolbar-button"
              onClick={handleResetLayout}
              title="Clear manual positions and restore the organized flow layout"
            >
              Reset Layout
            </button>
          </div>
        </div>

        <div className="journey-flow">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={handleNodesChange}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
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
        journey={showJourneyDetails ? selectedJourney : undefined}
        step={selectedStep}
        onClose={() => {
          setSelectedStep(null);
          setShowJourneyDetails(false);
        }}
        onNavigate={onNavigate}
      />
    </div>
  );
}

export default JourneyCanvas;
