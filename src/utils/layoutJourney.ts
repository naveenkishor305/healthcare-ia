import dagre from "@dagrejs/dagre";
import type { Edge, Node } from "@xyflow/react";
import type { JourneyStep } from "../types/journey";

const NODE_WIDTH = 250;
const TERMINAL_NODE_WIDTH = 260;
const DECISION_NODE_WIDTH = 190;

const BASE_NODE_HEIGHT = 74;
const TERMINAL_NODE_HEIGHT = 92;
const DECISION_NODE_HEIGHT = 158;
const LINE_HEIGHT = 16;
const META_ROW_HEIGHT = 13;

type JourneyNodeData = {
  step?: JourneyStep;
};

function estimateTextLines(text: string | undefined, charactersPerLine: number) {
  if (!text) {
    return 0;
  }

  return Math.max(1, Math.ceil(text.length / charactersPerLine));
}

function estimateNodeSize(node: Node) {
  const step = (node.data as JourneyNodeData).step;

  if (step?.type === "decision") {
    return {
      width: DECISION_NODE_WIDTH,
      height: DECISION_NODE_HEIGHT,
    };
  }

  if (step?.type === "start" || step?.type === "end") {
    const descriptionLines = estimateTextLines(step.description, 38);
    const metaRows = [step.roleId, step.moduleId, step.screenId].filter(
      Boolean,
    ).length;

    return {
      width: TERMINAL_NODE_WIDTH,
      height:
        TERMINAL_NODE_HEIGHT +
        descriptionLines * LINE_HEIGHT +
        metaRows * META_ROW_HEIGHT,
    };
  }

  const descriptionLines = estimateTextLines(step?.description, 36);
  const metaRows = [step?.roleId, step?.moduleId, step?.screenId].filter(
    Boolean,
  ).length;

  return {
    width: NODE_WIDTH,
    height:
      BASE_NODE_HEIGHT +
      descriptionLines * LINE_HEIGHT +
      metaRows * META_ROW_HEIGHT,
  };
}

export function layoutJourneyNodes(
  nodes: Node[],
  edges: Edge[],
): Node[] {
  const graph = new dagre.graphlib.Graph();

  graph.setDefaultEdgeLabel(() => ({}));
  graph.setGraph({
    rankdir: "TB",
    nodesep: 170,
    ranksep: 92,
    marginx: 48,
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
