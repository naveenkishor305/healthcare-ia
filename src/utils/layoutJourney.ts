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

function estimateTextLines(
  text: string | undefined,
  charactersPerLine: number,
) {
  if (!text) {
    return 0;
  }

  return Math.max(1, Math.ceil(text.trim().length / charactersPerLine));
}

function estimateNodeSize(node: Node) {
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

export function layoutJourneyNodes(nodes: Node[], edges: Edge[]): Node[] {
  const graph = new dagre.graphlib.Graph();

  graph.setDefaultEdgeLabel(() => ({}));

  graph.setGraph({
    rankdir: "TB",

    // Horizontal separation between branches.
    nodesep: 100,

    // Vertical separation between journey stages.
    ranksep: 72,

    marginx: 40,
    marginy: 32,
  });

  const sizes = new Map<string, { width: number; height: number }>();

  nodes.forEach((node) => {
    const size = estimateNodeSize(node);

    sizes.set(node.id, size);
    graph.setNode(node.id, size);
  });

  edges.forEach((edge) => {
    graph.setEdge(edge.source, edge.target);
  });

  dagre.layout(graph);

  return nodes.map((node) => {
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
}
