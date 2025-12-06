import { Node, Edge } from 'reactflow';

export interface SimulationStep {
  stepId: string;
  nodeId: string;
  nodeLabel: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  message?: string;
  timestamp: string;
}

export interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  error?: string;
}

export const simulateWorkflow = async (nodes: Node[], edges: Edge[]): Promise<SimulationResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const startNode = nodes.find((n) => n.type === 'start');
      if (!startNode) {
        resolve({
          success: false,
          steps: [],
          error: 'Workflow must have a Start Node.',
        });
        return;
      }

      const steps: SimulationStep[] = [];
      let currentNode = startNode;
      const visited = new Set<string>();

      while (currentNode) {
        if (visited.has(currentNode.id)) {
          resolve({
            success: false,
            steps,
            error: 'Cycle detected in workflow.',
          });
          return;
        }
        visited.add(currentNode.id);

        steps.push({
          stepId: `step_${Date.now()}_${currentNode.id}`,
          nodeId: currentNode.id,
          nodeLabel: currentNode.data.label,
          status: 'completed',
          timestamp: new Date().toISOString(),
          message: `Executed ${currentNode.type} node`,
        });

        const edge = edges.find((e) => e.source === currentNode!.id);
        
        if (!edge) {
          // If we stop and it's not an end node, that's a missing connection
          if (currentNode.type !== 'end') {
             resolve({
              success: false,
              steps,
              error: `Workflow ended at "${currentNode.data.label}" but it is not an End Node. Missing connection?`,
            });
            return;
          }
          break;
        }

        currentNode = nodes.find((n) => n.id === edge.target)!;
      }

      resolve({
        success: true,
        steps,
      });
    }, 1000);
  });
};
