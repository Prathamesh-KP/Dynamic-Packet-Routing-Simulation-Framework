/** Default enterprise topology: redundant edge, core, data-centre and branch zones. */
import { Graph, type NetworkNode, type NetworkEdge } from '../dsa/Graph';

export const SAMPLE_NODES: NetworkNode[] = [
  { id: 'HQ-PC', name: 'HQ Workstation', type: 'device', ipAddress: '10.10.1.10', status: 'active', position: { x: 55, y: 230 }, roleDescription: 'Head Office Endpoint' },
  { id: 'R1', name: 'R1 Edge Gateway', type: 'router', ipAddress: '10.10.0.1', status: 'active', position: { x: 120, y: 175 }, roleDescription: 'Source Gateway' },
  { id: 'R2', name: 'R2 North Edge', type: 'router', ipAddress: '10.10.0.2', status: 'active', position: { x: 215, y: 75 }, roleDescription: 'North Distribution' },
  { id: 'R3', name: 'R3 Metro Edge', type: 'router', ipAddress: '10.10.0.3', status: 'active', position: { x: 215, y: 190 }, roleDescription: 'Metro Distribution' },
  { id: 'R4', name: 'R4 South Edge', type: 'router', ipAddress: '10.10.0.4', status: 'active', position: { x: 215, y: 345 }, roleDescription: 'South Distribution' },
  { id: 'R5', name: 'R5 Core West', type: 'router', ipAddress: '10.10.0.5', status: 'active', position: { x: 345, y: 75 }, roleDescription: 'Core Transit' },
  { id: 'R6', name: 'R6 Core Central', type: 'router', ipAddress: '10.10.0.6', status: 'active', position: { x: 345, y: 195 }, roleDescription: 'Core Hub' },
  { id: 'R7', name: 'R7 Core South', type: 'router', ipAddress: '10.10.0.7', status: 'active', position: { x: 345, y: 350 }, roleDescription: 'Core Transit' },
  { id: 'BRANCH-A', name: 'Branch A PC', type: 'device', ipAddress: '10.20.1.10', status: 'active', position: { x: 345, y: 430 }, roleDescription: 'Branch Endpoint' },
  { id: 'R8', name: 'R8 Cloud North', type: 'router', ipAddress: '10.10.0.8', status: 'active', position: { x: 470, y: 75 }, roleDescription: 'Cloud Transit' },
  { id: 'R9', name: 'R9 Cloud Central', type: 'router', ipAddress: '10.10.0.9', status: 'active', position: { x: 470, y: 195 }, roleDescription: 'Core Hub' },
  { id: 'R10', name: 'R10 Cloud South', type: 'router', ipAddress: '10.10.0.10', status: 'active', position: { x: 470, y: 350 }, roleDescription: 'Cloud Transit' },
  { id: 'R11', name: 'R11 Data Centre A', type: 'router', ipAddress: '10.10.0.11', status: 'active', position: { x: 590, y: 105 }, roleDescription: 'Data Centre Gateway' },
  { id: 'R12', name: 'R12 Data Centre B', type: 'router', ipAddress: '10.10.0.12', status: 'active', position: { x: 590, y: 235 }, roleDescription: 'Data Centre Gateway' },
  { id: 'R13', name: 'R13 Branch Gateway', type: 'router', ipAddress: '10.10.0.13', status: 'active', position: { x: 590, y: 365 }, roleDescription: 'Branch Gateway' },
  { id: 'R14', name: 'R14 East Edge', type: 'router', ipAddress: '10.10.0.14', status: 'active', position: { x: 700, y: 160 }, roleDescription: 'Destination Gateway' },
  { id: 'R15', name: 'R15 East South', type: 'router', ipAddress: '10.10.0.15', status: 'active', position: { x: 700, y: 330 }, roleDescription: 'East Distribution' },
  { id: 'WEB-SRV', name: 'Web Server', type: 'device', ipAddress: '10.30.1.20', status: 'active', position: { x: 770, y: 80 }, roleDescription: 'Target Host' },
  { id: 'DB-SRV', name: 'Database Server', type: 'device', ipAddress: '10.30.1.30', status: 'active', position: { x: 770, y: 240 }, roleDescription: 'Data Centre Host' },
  { id: 'IOT-GW', name: 'IoT Gateway', type: 'device', ipAddress: '10.40.1.1', status: 'active', position: { x: 770, y: 410 }, roleDescription: 'IoT Endpoint' },
];

const link = (from: string, to: string, cost: number, bandwidth = 10000, capacity = 250): Omit<NetworkEdge, 'status'> => ({ from, to, cost, bandwidth, capacity });

export const SAMPLE_LINKS: Omit<NetworkEdge, 'status'>[] = [
  link('HQ-PC', 'R1', 1, 1000, 100), link('R1', 'R2', 3), link('R1', 'R3', 2), link('R1', 'R4', 4, 500, 80),
  link('R2', 'R3', 2), link('R2', 'R5', 3), link('R3', 'R5', 3), link('R3', 'R6', 2), link('R3', 'R7', 5),
  link('R4', 'R6', 4), link('R4', 'R7', 2), link('R5', 'R6', 1, 40000, 500), link('R5', 'R8', 2),
  link('R6', 'R8', 3), link('R6', 'R9', 1, 40000, 500), link('R6', 'R10', 3), link('R7', 'R9', 3), link('R7', 'R10', 2),
  link('R7', 'BRANCH-A', 1, 1000, 50), link('R8', 'R9', 2), link('R8', 'R11', 2), link('R9', 'R11', 2),
  link('R9', 'R12', 1, 40000, 500), link('R9', 'R13', 3), link('R10', 'R12', 3), link('R10', 'R13', 2),
  link('R11', 'R12', 2), link('R11', 'R14', 2), link('R12', 'R14', 2), link('R12', 'R15', 3), link('R13', 'R15', 2),
  link('R14', 'R15', 2, 1000, 100), link('R14', 'WEB-SRV', 1, 1000, 100), link('R14', 'DB-SRV', 2, 1000, 100),
  link('R15', 'DB-SRV', 2, 1000, 100), link('R15', 'IOT-GW', 1, 500, 50),
];

export function createSampleNetwork(): Graph {
  const graph = new Graph();
  for (const node of SAMPLE_NODES) graph.addNode(node);
  for (const edge of SAMPLE_LINKS) graph.addEdge(edge.from, edge.to, { ...edge, status: 'active' }, true);
  return graph;
}
