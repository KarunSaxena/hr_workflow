import React from 'react';
import { X } from 'lucide-react';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedNodeForm } from './AutomatedNodeForm';
import { EndNodeForm } from './EndNodeForm';
import { useWorkflow } from '../../context';

export const NodeConfigPanel: React.FC = () => {
    const { selectedNode, setSelectedNode, updateNode, deleteNode } = useWorkflow();

    if (!selectedNode) return null;

    const renderForm = () => {
        switch (selectedNode.type) {
            case 'start':
                return <StartNodeForm data={selectedNode.data} onUpdate={(data) => updateNode(selectedNode.id, data)} />;
            case 'task':
                return <TaskNodeForm data={selectedNode.data} onUpdate={(data) => updateNode(selectedNode.id, data)} />;
            case 'approval':
                return <ApprovalNodeForm data={selectedNode.data} onUpdate={(data) => updateNode(selectedNode.id, data)} />;
            case 'automated':
                return <AutomatedNodeForm data={selectedNode.data} onUpdate={(data) => updateNode(selectedNode.id, data)} />;
            case 'end':
                return <EndNodeForm data={selectedNode.data} onUpdate={(data) => updateNode(selectedNode.id, data)} />;
            default:
                return <div className="p-4 text-gray-500">No configuration available for this node type.</div>;
        }
    };

    return (
        <div className="absolute right-4 top-4 w-80 rounded-lg border border-gray-200 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
                <h3 className="font-semibold text-gray-800">Configuration</h3>
                <button onClick={() => setSelectedNode(null)} className="rounded p-1 hover:bg-gray-100">
                    <X className="h-4 w-4 text-gray-500" />
                </button>
            </div>
            <div className="p-4">
                {renderForm()}

                <div className="mt-6 border-t border-gray-200 pt-4">
                    <button
                        onClick={() => deleteNode(selectedNode.id)}
                        className="w-full rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 hover:border-red-300 transition-colors"
                    >
                        Delete Node
                    </button>
                </div>
            </div>
        </div>
    );
};
