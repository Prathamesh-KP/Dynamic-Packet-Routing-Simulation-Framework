/**
 * A* shortest-path routing for the network simulator.
 *
 * Like Dijkstra, A* returns an optimal route for non-negative link costs. It
 * additionally uses each node's canvas position as an admissible lower-bound
 * estimate of the remaining cost, so it normally examines fewer nodes on the
 * visual topology.
 */
import { Graph } from './Graph';
import { PriorityQueue } from './PriorityQueue';
import type { DijkstraResult } from './Dijkstra';

function distanceBetween(graph: Graph, first: string, second: string): number {
  const a = graph.getNode(first)?.position;
  const b = graph.getNode(second)?.position;
  if (!a || !b) return 0;
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/**
 * Finds a cost-per-pixel lower bound from active links. Multiplying it by the
 * straight-line distance keeps the heuristic conservative. If positions are
 * unavailable, the heuristic is zero and A* safely behaves as Dijkstra.
 */
function minimumCostPerPixel(graph: Graph): number {
  let minimum = Infinity;

  for (const edge of graph.getAllEdges(false)) {
    if (edge.status !== 'active') continue;
    const length = distanceBetween(graph, edge.from, edge.to);
    if (length > 0) minimum = Math.min(minimum, edge.cost / length);
  }

  return Number.isFinite(minimum) ? minimum : 0;
}

export function calculateAStarPath(
  graph: Graph,
  source: string,
  destination: string,
): DijkstraResult {
  const src = source.trim();
  const dst = destination.trim();

  if (!graph.hasNode(src) || !graph.hasNode(dst)) {
    return {
      success: false, source: src, destination: dst, path: [], totalCost: Infinity,
      visitedNodes: [], distances: {}, previousMap: {},
      reason: 'Source or destination node does not exist.'
    };
  }

  if (src === dst) {
    return {
      success: true, source: src, destination: dst, path: [src], totalCost: 0,
      visitedNodes: [src], distances: { [src]: 0 }, previousMap: { [src]: null }
    };
  }

  const costPerPixel = minimumCostPerPixel(graph);
  const estimate = (nodeId: string) => distanceBetween(graph, nodeId, dst) * costPerPixel;
  const distances = new Map<string, number>();
  const previous = new Map<string, string | null>();
  const closed = new Set<string>();
  const visitedNodes: string[] = [];
  const openSet = new PriorityQueue<string>();

  for (const node of graph.getAllNodes()) {
    distances.set(node.id, Infinity);
    previous.set(node.id, null);
  }
  distances.set(src, 0);
  openSet.insert(src, estimate(src));

  while (!openSet.isEmpty()) {
    const current = openSet.extractMin()!;
    if (closed.has(current)) continue;

    closed.add(current);
    visitedNodes.push(current);
    if (current === dst) break;

    const currentCost = distances.get(current) ?? Infinity;
    for (const edge of graph.getNeighbors(current)) {
      const target = graph.getNode(edge.to);
      if (edge.status !== 'active' || !target || target.status === 'inactive' || closed.has(edge.to)) {
        continue;
      }

      const candidateCost = currentCost + edge.cost;
      if (candidateCost < (distances.get(edge.to) ?? Infinity)) {
        distances.set(edge.to, candidateCost);
        previous.set(edge.to, current);
        openSet.insert(edge.to, candidateCost + estimate(edge.to));
      }
    }
  }

  const totalCost = distances.get(dst) ?? Infinity;
  if (totalCost === Infinity) {
    return {
      success: false, source: src, destination: dst, path: [], totalCost,
      visitedNodes, distances: Object.fromEntries(distances), previousMap: Object.fromEntries(previous),
      reason: `No active path exists from "${src}" to "${dst}".`
    };
  }

  const path: string[] = [];
  for (let current: string | null = dst; current !== null; current = previous.get(current) ?? null) {
    path.unshift(current);
    if (current === src) break;
  }

  return {
    success: true, source: src, destination: dst, path, totalCost,
    visitedNodes, distances: Object.fromEntries(distances), previousMap: Object.fromEntries(previous)
  };
}
