import { Graph, type NetworkEdge, type NetworkNode } from '../dsa/Graph';
import { createSampleNetwork } from './sampleNetwork';

export type TopologyId = 'regional-ring' | 'campus-grid' | 'enterprise-mesh';

export interface TopologyPreset {
  id: TopologyId;
  name: string;
  description: string;
}

export const TOPOLOGY_PRESETS: TopologyPreset[] = [
  { id: 'regional-ring', name: 'Regional Ring', description: 'Clean, resilient ring with two transit hubs and 20 nodes.' },
  { id: 'campus-grid', name: 'Campus Grid', description: 'Organized three-zone campus network with redundant distribution.' },
  { id: 'enterprise-mesh', name: 'Enterprise Mesh', description: 'Dense 20-node topology for stress-testing rerouting.' },
];

const node = (
  id: string, name: string, type: NetworkNode['type'], x: number, y: number, roleDescription: string,
): NetworkNode => ({ id, name, type, ipAddress: `10.50.${id.replace(/\D/g, '') || '1'}.1`, status: 'active', position: { x, y }, roleDescription });

const edge = (from: string, to: string, cost: number): Omit<NetworkEdge, 'status'> =>
  ({ from, to, cost, bandwidth: 1000, capacity: 100 });

function buildGraph(nodes: NetworkNode[], edges: Omit<NetworkEdge, 'status'>[]): Graph {
  const graph = new Graph();
  nodes.forEach((item) => graph.addNode(item));
  edges.forEach((item) => graph.addEdge(item.from, item.to, { ...item, status: 'active' }, true));
  return graph;
}

function createRegionalRing(): Graph {
  const nodes = [
    node('HQ-PC', 'HQ Workstation', 'device', 55, 130, 'Head Office Endpoint'),
    node('R1', 'R1 West Gateway', 'router', 120, 170, 'Source Gateway'),
    node('R2', 'R2 North-West', 'router', 230, 75, 'North Ring'),
    node('R3', 'R3 North Core', 'router', 390, 55, 'Core Transit'),
    node('R4', 'R4 North-East', 'router', 550, 75, 'North Ring'),
    node('R5', 'R5 East Gateway', 'router', 680, 155, 'Destination Gateway'),
    node('WEB-SRV', 'Web Server', 'device', 765, 105, 'Target Host'),
    node('R6', 'R6 East South', 'router', 700, 295, 'East Ring'),
    node('DB-SRV', 'Database Server', 'device', 770, 270, 'Data Centre Host'),
    node('R7', 'R7 South-East', 'router', 570, 390, 'South Ring'),
    node('R8', 'R8 South Core', 'router', 390, 405, 'Core Transit'),
    node('R9', 'R9 South-West', 'router', 215, 385, 'South Ring'),
    node('R10', 'R10 West South', 'router', 95, 295, 'West Ring'),
    node('BRANCH-A', 'Branch A PC', 'device', 210, 445, 'Branch Endpoint'),
    node('R11', 'R11 Transit Hub', 'router', 325, 210, 'Core Hub'),
    node('R12', 'R12 Transit Hub', 'router', 505, 245, 'Core Hub'),
    node('IOT-GW', 'IoT Gateway', 'device', 650, 435, 'IoT Endpoint'),
    node('R13', 'R13 Service Edge', 'router', 640, 225, 'Service Gateway'),
    node('R14', 'R14 Branch Edge', 'router', 245, 290, 'Branch Gateway'),
    node('R15', 'R15 Service Core', 'router', 555, 180, 'Service Transit'),
  ];
  const edges = [
    edge('HQ-PC', 'R1', 1), edge('R1', 'R2', 2), edge('R2', 'R3', 2), edge('R3', 'R4', 2), edge('R4', 'R5', 2),
    edge('R5', 'R6', 2), edge('R6', 'R7', 2), edge('R7', 'R8', 2), edge('R8', 'R9', 2), edge('R9', 'R10', 2), edge('R10', 'R1', 2),
    edge('R5', 'WEB-SRV', 1), edge('R6', 'DB-SRV', 1), edge('R7', 'IOT-GW', 1), edge('R9', 'BRANCH-A', 1),
    edge('R2', 'R11', 2), edge('R11', 'R12', 2), edge('R12', 'R6', 2), edge('R11', 'R14', 2), edge('R14', 'R9', 2),
    edge('R4', 'R15', 2), edge('R15', 'R13', 1), edge('R13', 'R6', 2), edge('R12', 'R13', 1),
  ];
  return buildGraph(nodes, edges);
}

function createCampusGrid(): Graph {
  const nodes = [
    node('HQ-PC', 'Admin Workstation', 'device', 55, 100, 'Head Office Endpoint'),
    node('R1', 'R1 Admin Edge', 'router', 135, 125, 'Source Gateway'),
    node('R2', 'R2 Academic Edge', 'router', 135, 245, 'Campus Edge'),
    node('R3', 'R3 Research Edge', 'router', 135, 365, 'Campus Edge'),
    node('R4', 'R4 Distribution A', 'router', 310, 85, 'Distribution Router'),
    node('R5', 'R5 Distribution B', 'router', 310, 195, 'Distribution Router'),
    node('R6', 'R6 Distribution C', 'router', 310, 305, 'Distribution Router'),
    node('R7', 'R7 Distribution D', 'router', 310, 410, 'Distribution Router'),
    node('R8', 'R8 Core North', 'router', 480, 125, 'Core Hub'),
    node('R9', 'R9 Core South', 'router', 480, 290, 'Core Hub'),
    node('R10', 'R10 Data Centre', 'router', 645, 100, 'Data Centre Gateway'),
    node('R11', 'R11 Internet Edge', 'router', 645, 225, 'Destination Gateway'),
    node('R12', 'R12 IoT Edge', 'router', 645, 355, 'Service Gateway'),
    node('WEB-SRV', 'Campus Web Server', 'device', 760, 70, 'Target Host'),
    node('DB-SRV', 'Student Database', 'device', 760, 190, 'Data Centre Host'),
    node('IOT-GW', 'Smart Campus IoT', 'device', 760, 380, 'IoT Endpoint'),
    node('LIB-PC', 'Library Terminal', 'device', 55, 285, 'Campus Endpoint'),
    node('LAB-PC', 'Research Lab', 'device', 55, 405, 'Campus Endpoint'),
  ];
  const edges = [
    edge('HQ-PC', 'R1', 1), edge('LIB-PC', 'R2', 1), edge('LAB-PC', 'R3', 1),
    edge('R1', 'R4', 2), edge('R1', 'R5', 3), edge('R2', 'R5', 2), edge('R2', 'R6', 2), edge('R3', 'R6', 2), edge('R3', 'R7', 3),
    edge('R4', 'R5', 1), edge('R5', 'R6', 1), edge('R6', 'R7', 1), edge('R4', 'R8', 2), edge('R5', 'R8', 1), edge('R5', 'R9', 2), edge('R6', 'R9', 1), edge('R7', 'R9', 2),
    edge('R8', 'R10', 2), edge('R8', 'R11', 2), edge('R9', 'R11', 2), edge('R9', 'R12', 2),
    edge('R10', 'WEB-SRV', 1), edge('R10', 'DB-SRV', 1), edge('R11', 'DB-SRV', 2), edge('R12', 'IOT-GW', 1),
  ];
  return buildGraph(nodes, edges);
}

export function createTopology(id: TopologyId): Graph {
  if (id === 'campus-grid') return createCampusGrid();
  if (id === 'enterprise-mesh') return createSampleNetwork();
  return createRegionalRing();
}
