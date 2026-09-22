import type { Edge, Node } from "@xyflow/react";
import { getScreen } from "../data/queries";
import type { IANode } from "../types/ia";

const NODE_WIDTH = 220;
const SYSTEM_NODE_WIDTH = 230;

// Padding + type/toggle row + title, before any description or detail block.
const BASE_HEIGHT = 84;

const DESCRIPTION_LINE_HEIGHT = 16;
const DESCRIPTION_CHARS_PER_LINE = 34;

// Margin/padding/border around the screen-detail block (.ia-node-detail).
const DETAIL_BLOCK_OVERHEAD = 20;

// Label row + inter-subsection gap, charged once per detail subsection shown
// (Purpose, Sections, Actions, Fields, Navigation).
const SUBSECTION_OVERHEAD = 26;

const LIST_ROW_HEIGHT = 17;
const PURPOSE_CHARS_PER_LINE = 36;

// A flat parent with dozens of children (common once a module has 20+
// screens) used to be laid out as one continuous horizontal row by dagre —
// exactly the "wide and unnavigable" sprawl this file now avoids. Siblings
// wrap into a grid after this many columns instead.
const MAX_ROW_CHILDREN = 6;

// Gap between adjacent sibling subtrees within a wrapped row.
const SIBLING_GAP = 32;

// Gap between wrapped rows within the same rank.
const ROW_GAP = 44;

// Gap between a parent node and the block of its children.
const RANK_GAP = 110;

type IACanvasNodeData = {
  description?: string;
  iaNode?: IANode;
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
  const data = node.data as IACanvasNodeData;
  const iaNode = data.iaNode;
  const nodeType = iaNode?.type ?? "module";

  const width = nodeType === "system" ? SYSTEM_NODE_WIDTH : NODE_WIDTH;

  let height =
    BASE_HEIGHT +
    estimateTextLines(data.description, DESCRIPTION_CHARS_PER_LINE) *
      DESCRIPTION_LINE_HEIGHT;

  const screen =
    (nodeType === "page" || nodeType === "modal") && iaNode
      ? getScreen(iaNode.id)
      : undefined;

  const detail = screen?.detail;

  if (detail) {
    height += DETAIL_BLOCK_OVERHEAD;

    if (detail.purpose) {
      height +=
        SUBSECTION_OVERHEAD +
        estimateTextLines(detail.purpose, PURPOSE_CHARS_PER_LINE) *
          LIST_ROW_HEIGHT;
    }

    if (detail.sections && detail.sections.length > 0) {
      // IACustomNode renders every section, unlike actions/fields/navigation.
      height += SUBSECTION_OVERHEAD + detail.sections.length * LIST_ROW_HEIGHT;
    }

    if (detail.actions && detail.actions.length > 0) {
      const rows =
        Math.min(4, detail.actions.length) +
        (detail.actions.length > 4 ? 1 : 0);
      height += SUBSECTION_OVERHEAD + rows * LIST_ROW_HEIGHT;
    }

    if (detail.fields && detail.fields.length > 0) {
      const rows =
        Math.min(4, detail.fields.length) +
        (detail.fields.length > 4 ? 1 : 0);
      height += SUBSECTION_OVERHEAD + rows * LIST_ROW_HEIGHT;
    }

    if (detail.navigation && detail.navigation.length > 0) {
      const rows =
        Math.min(3, detail.navigation.length) +
        (detail.navigation.length > 3 ? 1 : 0);
      height += SUBSECTION_OVERHEAD + rows * LIST_ROW_HEIGHT;
    }
  }

  return { width, height };
}

interface NodeSize {
  width: number;
  height: number;
}

interface SubtreeLayout {
  width: number;
  height: number;
  // Top-left position of every node in this subtree, relative to the
  // subtree's own (0, 0) origin.
  positions: Map<string, { x: number; y: number }>;
}

/**
 * Lays out a node and its descendants top-down, wrapping any run of more
 * than MAX_ROW_CHILDREN siblings into additional rows instead of letting
 * dagre spread them across one ever-widening horizontal band. Each subtree
 * is computed bottom-up so a parent can center itself over its (possibly
 * multi-row) children block.
 */
function layoutSubtree(
  nodeId: string,
  childrenOf: Map<string, string[]>,
  sizes: Map<string, NodeSize>,
): SubtreeLayout {
  const size = sizes.get(nodeId) ?? { width: NODE_WIDTH, height: BASE_HEIGHT };
  const children = childrenOf.get(nodeId) ?? [];

  if (children.length === 0) {
    return {
      width: size.width,
      height: size.height,
      positions: new Map([[nodeId, { x: 0, y: 0 }]]),
    };
  }

  const childLayouts = children.map((childId) => ({
    id: childId,
    layout: layoutSubtree(childId, childrenOf, sizes),
  }));

  const rows: (typeof childLayouts)[] = [];
  for (let i = 0; i < childLayouts.length; i += MAX_ROW_CHILDREN) {
    rows.push(childLayouts.slice(i, i + MAX_ROW_CHILDREN));
  }

  const positions = new Map<string, { x: number; y: number }>();

  let cursorY = 0;
  let blockWidth = 0;

  rows.forEach((row) => {
    const rowWidth =
      row.reduce((sum, item) => sum + item.layout.width, 0) +
      SIBLING_GAP * (row.length - 1);
    const rowHeight = Math.max(...row.map((item) => item.layout.height));

    blockWidth = Math.max(blockWidth, rowWidth);

    let cursorX = -rowWidth / 2;

    row.forEach((item) => {
      item.layout.positions.forEach((pos, id) => {
        positions.set(id, {
          x: cursorX + pos.x,
          y: cursorY + pos.y,
        });
      });

      cursorX += item.layout.width + SIBLING_GAP;
    });

    cursorY += rowHeight + ROW_GAP;
  });

  const childrenBlockHeight = cursorY - ROW_GAP;
  const totalWidth = Math.max(size.width, blockWidth);

  // Shift the (currently zero-centered) children block so its left edge is
  // at x = 0 within a totalWidth-wide frame, then drop it below the parent.
  const shiftX = totalWidth / 2;
  const shiftY = size.height + RANK_GAP;

  const finalPositions = new Map<string, { x: number; y: number }>();
  positions.forEach((pos, id) => {
    finalPositions.set(id, { x: pos.x + shiftX, y: pos.y + shiftY });
  });

  finalPositions.set(nodeId, { x: totalWidth / 2 - size.width / 2, y: 0 });

  return {
    width: totalWidth,
    height: size.height + RANK_GAP + childrenBlockHeight,
    positions: finalPositions,
  };
}

export function layoutIANodes(
  nodes: Node[],
  edges: Edge[],
): Node[] {
  if (nodes.length === 0) {
    return nodes;
  }

  const sizes = new Map<string, NodeSize>();
  nodes.forEach((node) => sizes.set(node.id, estimateNodeSize(node)));

  const nodeIds = new Set(nodes.map((node) => node.id));
  const childrenOf = new Map<string, string[]>();
  const hasIncoming = new Set<string>();

  edges.forEach((edge) => {
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
      return;
    }

    const list = childrenOf.get(edge.source) ?? [];
    list.push(edge.target);
    childrenOf.set(edge.source, list);
    hasIncoming.add(edge.target);
  });

  // The node(s) with no incoming "contains" edge are the roots of whatever
  // is currently visible (normally just the one focused module).
  const rootIds = nodes
    .map((node) => node.id)
    .filter((id) => !hasIncoming.has(id));

  if (rootIds.length === 0) {
    rootIds.push(nodes[0].id);
  }

  const positions = new Map<string, { x: number; y: number }>();
  let cursorX = 0;

  rootIds.forEach((rootId) => {
    const layout = layoutSubtree(rootId, childrenOf, sizes);
    const offsetX = cursorX;

    layout.positions.forEach((pos, id) => {
      positions.set(id, { x: pos.x + offsetX, y: pos.y });
    });

    cursorX += layout.width + RANK_GAP;
  });

  return nodes.map((node) => ({
    ...node,
    position: positions.get(node.id) ?? { x: 0, y: 0 },
  }));
}
