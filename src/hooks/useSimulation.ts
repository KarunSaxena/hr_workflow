import { useState, useCallback } from 'react';
import { Node, Edge } from 'reactflow';
import { simulateWorkflow, SimulationResult } from '../services/api/simulation';

export const useSimulation = (nodes: Node[], edges: Edge[]) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);

  const runSimulation = useCallback(async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await simulateWorkflow(nodes, edges);
      setResult(res);
    } catch (error) {
      console.error(error);
      setResult({
        success: false,
        steps: [],
        error: 'An unexpected error occurred during simulation.',
      });
    } finally {
      setLoading(false);
    }
  }, [nodes, edges]);

  const resetSimulation = useCallback(() => {
    setResult(null);
    setLoading(false);
  }, []);

  return {
    loading,
    result,
    runSimulation,
    resetSimulation,
  };
};
