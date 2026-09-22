import dagre from "@dagrejs/dagre";
import type { Edge, Node } from "@xyflow/react";
import type { JourneyStep } from "../types/journey";

const NODE_WIDTH = 240;
const TERMINAL_NODE_WIDTH = 240;
const DECISION_NODE_WIDTH = 176;

const BASE_NODE_HEIGHT = 70;
const TERMINAL_NODE_HEIGHT = 82;
const DECISION_NODE_HEIGHT = 148;

const LINE_HEIGHT = 15;
const META_ROW_HEIGHT = 13;

type JourneyNodeData = {
  step?: JourneyStep;
};

export interface JourneyEdgePoint {
  x: number;
  y: number;
}

export interface JourneyLayoutResult {
  nodes: Node[];
  // Dagre's own routed polyline per edge (id -> waypoints), already solved
  // to avoid overlapping other nodes when an edge skips a rank (e.g. a
  // decision branch that bypasses an intermediate step). Rendered edges
  // should follow these points instead of drawing a naive straight/step
  // line between fixed handle positions.
  edgePoints: Record<string, JourneyEdgePoint[]>;
}

function estimateTextLines(
  text: string | undefined,
  charactersPerLine: number,
) {
  if (!text) {
    return 0;
  }

  return Math.max(1, Math.ceil(text.trim().length / charactersPerLine));
}

export function estimateNodeSize(node: Node) {
  const step = (node.data as JourneyNodeData).step;

  if (!step) {
    return {
      width: NODE_WIDTH,
      height: BASE_NODE_HEIGHT,
    };
  }

  if (step.type === "decision") {
    return {
      width: DECISION_NODE_WIDTH,
      height: DECISION_NODE_HEIGHT,
    };
  }

  const isTerminal = step.type === "start" || step.type === "end";

  const width = isTerminal ? TERMINAL_NODE_WIDTH : NODE_WIDTH;

  const descriptionLines = estimateTextLines(
    step.description,
    isTerminal ? 34 : 32,
  );

  const metaRows = [step.roleId, step.moduleId, step.screenId].filter(
    Boolean,
  ).length;

  const baseHeight = isTerminal ? TERMINAL_NODE_HEIGHT : BASE_NODE_HEIGHT;

  return {
    width,
    height:
      baseHeight + descriptionLines * LINE_HEIGHT + metaRows * META_ROW_HEIGHT,
  };
}

export function layoutJourneyGraph(
  nodes: Node[],
  edges: Edge[],
): JourneyLayoutResult {
  const graph = new dagre.graphlib.Graph({ multigraph: true });

  graph.setDefaultEdgeLabel(() => ({}));

  graph.setGraph({
    rankdir: "TB",

    // Horizontal separation between branches.
    nodesep: 140,

    // Vertical separation between journey stages. Generous enough that
    // converging/diverging edges have room to curve without looking like
    // they cross back through the row above or below.
    ranksep: 130,

    marginx: 60,
    marginy: 48,

    // network-simplex (dagre's default) minimizes edge crossings more
    // effectively than tight-tree for these small, branch-heavy graphs.
    ranker: "network-simplex",
  });

  const sizes = new Map<string, { width: number; height: number }>();

  nodes.forEach((node) => {
    const size = estimateNodeSize(node);

    sizes.set(node.id, size);
    graph.setNode(node.id, size);
  });

  edges.forEach((edge) => {
    // Named (multigraph) edges so we can look each one back up by id and so
    // dagre never silently merges two distinct edges between the same pair
    // of steps.
    graph.setEdge(edge.source, edge.target, {}, edge.id);
  });

  dagre.layout(graph);

  const laidOutNodes = nodes.map((node) => {
    const position = graph.node(node.id);

    const size = sizes.get(node.id) ?? {
      width: NODE_WIDTH,
      height: BASE_NODE_HEIGHT,
    };

    return {
      ...node,
      position: {
        x: position.x - size.width / 2,
        y: position.y - size.height / 2,
      },
    };
  });

  const edgePoints: Record<string, JourneyEdgePoint[]> = {};

  edges.forEach((edge) => {
    const edgeLabel = graph.edge(edge.source, edge.target, edge.id) as
      | { points?: JourneyEdgePoint[] }
      | undefined;

    if (edgeLabel?.points) {
      edgePoints[edge.id] = edgeLabel.points;
    }
  });

  return { nodes: laidOutNodes, edgePoints };
}
