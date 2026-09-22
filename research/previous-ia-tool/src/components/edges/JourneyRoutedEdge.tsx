import { BaseEdge, type EdgeProps } from "@xyflow/react";
import type { JourneyEdgePoint } from "../../utils/layoutJourney";

interface RoutedEdgeData {
  points?: JourneyEdgePoint[];
  [key: string]: unknown;
}

function distance(a: JourneyEdgePoint, b: JourneyEdgePoint) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function pointTowards(
  from: JourneyEdgePoint,
  to: JourneyEdgePoint,
  dist: number,
) {
  const total = distance(from, to);

  if (total === 0) {
    return { ...from };
  }

  const t = Math.min(dist, total) / total;

  return {
    x: from.x + (to.x - from.x) * t,
    y: from.y + (to.y - from.y) * t,
  };
}

/**
 * Draws a rounded polyline through dagre's own routed waypoints, instead of
 * letting React Flow guess a path between two fixed handle points. Dagre
 * already solves obstacle avoidance when an edge skips a rank (e.g. a
 * decision branch bypassing an intermediate step) by reserving clearance
 * for it, so following its points directly is what keeps those edges from
 * cutting through unrelated nodes.
 */
function buildRoundedPath(points: JourneyEdgePoint[], radius: number) {
  if (points.length < 2) {
    return "";
  }

  if (points.length === 2) {
    return `M${points[0].x},${points[0].y} L${points[1].x},${points[1].y}`;
  }

  let path = `M${points[0].x},${points[0].y}`;

  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];

    const cornerRadius = Math.min(
      radius,
      distance(prev, curr) / 2,
      distance(curr, next) / 2,
    );

    const entry = pointTowards(curr, prev, cornerRadius);
    const exit = pointTowards(curr, next, cornerRadius);

    path += ` L${entry.x},${entry.y} Q${curr.x},${curr.y} ${exit.x},${exit.y}`;
  }

  const last = points[points.length - 1];
  path += ` L${last.x},${last.y}`;

  return path;
}

function JourneyRoutedEdge({
  id,
  data,
  markerEnd,
  style,
  sourceX,
  sourceY,
  targetX,
  targetY,
}: EdgeProps) {
  const routedPoints = (data as RoutedEdgeData | undefined)?.points;

  const points =
    routedPoints && routedPoints.length >= 2
      ? routedPoints
      : [
          { x: sourceX, y: sourceY },
          { x: targetX, y: targetY },
        ];

  const path = buildRoundedPath(points, 14);

  return <BaseEdge id={id} path={path} markerEnd={markerEnd} style={style} />;
}

export default JourneyRoutedEdge;
