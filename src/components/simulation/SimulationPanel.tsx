import React, { useState } from 'react';
import { Play, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { useWorkflow } from '../../context';
import { useSimulation } from '../../hooks';

export const SimulationPanel: React.FC = () => {
    const { nodes, edges } = useWorkflow();
    const [isOpen, setIsOpen] = useState(false);
    const { loading, result, runSimulation } = useSimulation(nodes, edges);

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg hover:bg-blue-700 transition-all"
            >
                <Play className="h-5 w-5" />
                Test Workflow
            </button>
        );
    }

    return (
        <div className="absolute bottom-4 right-4 z-10 w-96 rounded-lg border border-gray-200 bg-white shadow-xl flex flex-col max-h-[500px]">
            <div className="flex items-center justify-between border-b border-gray-200 p-4 bg-gray-50 rounded-t-lg">
                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Play className="h-4 w-4 text-blue-600" />
                    Workflow Simulation
                </h3>
                <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-500 hover:text-gray-700"
                >
                    Close
                </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto">
                {!result && !loading && (
                    <div className="text-center py-8 text-gray-500">
                        <p className="mb-4">Ready to simulate your workflow.</p>
                        <button
                            onClick={runSimulation}
                            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            Start Simulation
                        </button>
                    </div>
                )}

                {loading && (
                    <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600 mb-2"></div>
                        <p>Simulating workflow...</p>
                    </div>
                )}

                {result && (
                    <div className="space-y-4">
                        {result.error ? (
                            <div className="rounded-md bg-red-50 p-4 text-sm text-red-700 flex items-start gap-2">
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                <p>{result.error}</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-green-600 font-medium pb-2 border-b border-gray-100">
                                    <CheckCircle className="h-5 w-5" />
                                    Simulation Successful
                                </div>
                                {result.steps.map((step, index) => (
                                    <div key={step.stepId} className="flex gap-3 relative">
                                        {index !== result.steps.length - 1 && (
                                            <div className="absolute left-[11px] top-6 bottom-[-12px] w-0.5 bg-gray-200"></div>
                                        )}
                                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 ring-4 ring-white">
                                            <CheckCircle className="h-3 w-3 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">{step.nodeLabel}</p>
                                            <p className="text-xs text-gray-500">{step.message}</p>
                                            <div className="mt-1 flex items-center gap-1 text-[10px] text-gray-400">
                                                <Clock className="h-3 w-3" />
                                                {new Date(step.timestamp).toLocaleTimeString()}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <button
                            onClick={runSimulation}
                            className="w-full mt-4 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Run Again
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
