/**
 * Yen's K-shortest loopless paths algorithm. It uses A* for each spur-path
 * calculation and is intentionally limited to a small K in the UI (default 3).
 */
import { Graph } from './Graph';
import { PriorityQueue } from './PriorityQueue';
import { calculateAStarPath } from './AStar';

export interface AlternativePath {
  path: string[];
  totalCost: number;
}

function calculatePathCost(graph: Graph, path: string[]): number {
  let cost = 0;
  for (let index = 0; index < path.length - 1; index++) {
    const edge = graph.getEdge(path[index], path[index + 1]);
    if (!edge) return Infinity;
    cost += edge.cost;
  }
  return cost;
}

export function calculateKShortestPaths(
  graph: Graph,
  source: string,
  destination: string,
  k = 3,
): AlternativePath[] {
  const first = calculateAStarPath(graph, source, destination);
  if (!first.success) return [];

  const accepted: AlternativePath[] = [{ path: first.path, totalCost: first.totalCost }];
  const candidates = new PriorityQueue<AlternativePath>();
  const knownPaths = new Set<string>([first.path.join('>')]);

  for (let routeIndex = 1; routeIndex < k; routeIndex++) {
    const previousPath = accepted[routeIndex - 1].path;

    for (let spurIndex = 0; spurIndex < previousPath.length - 1; spurIndex++) {
      const spurNode = previousPath[spurIndex];
      const rootPath = previousPath.slice(0, spurIndex + 1);
      const temporaryGraph = graph.clone();

      // Prevent paths already accepted with this same prefix from reappearing.
      for (const acceptedPath of accepted) {
        const sameRoot = acceptedPath.path.slice(0, spurIndex + 1).join('>') === rootPath.join('>');
        if (sameRoot) {
          temporaryGraph.removeEdge(acceptedPath.path[spurIndex], acceptedPath.path[spurIndex + 1], false);
        }
      }

      // Remove earlier root nodes so the candidate remains loopless.
      for (const rootNode of rootPath.slice(0, -1)) temporaryGraph.removeNode(rootNode);

      const spurPath = calculateAStarPath(temporaryGraph, spurNode, destination);
      if (!spurPath.success) continue;

      const fullPath = [...rootPath.slice(0, -1), ...spurPath.path];
      const key = fullPath.join('>');
      if (knownPaths.has(key)) continue;

      const totalCost = calculatePathCost(graph, fullPath);
      if (Number.isFinite(totalCost)) {
        candidates.insert({ path: fullPath, totalCost }, totalCost);
        knownPaths.add(key);
      }
    }

    const nextBest = candidates.extractMin();
    if (!nextBest) break;
    accepted.push(nextBest);
  }

  return accepted;
}
