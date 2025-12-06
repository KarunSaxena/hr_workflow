import React from 'react';
import { Settings, FileText, CheckCircle, Play, StopCircle } from 'lucide-react';

export const Sidebar = () => {
    const onDragStart = (event: React.DragEvent, nodeType: string) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
    };

    return (
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
            <div className="p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800">Workflow Nodes</h2>
                <p className="text-sm text-gray-500">Drag nodes to the canvas</p>
            </div>
            <div className="p-4 space-y-3">
                <div
                    className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg cursor-move hover:border-blue-500 hover:shadow-sm transition-all"
                    onDragStart={(event) => onDragStart(event, 'start')}
                    draggable
                >
                    <Play className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium text-gray-700">Start Node</span>
                </div>

                <div
                    className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg cursor-move hover:border-blue-500 hover:shadow-sm transition-all"
                    onDragStart={(event) => onDragStart(event, 'task')}
                    draggable
                >
                    <FileText className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-medium text-gray-700">Task Node</span>
                </div>

                <div
                    className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg cursor-move hover:border-blue-500 hover:shadow-sm transition-all"
                    onDragStart={(event) => onDragStart(event, 'approval')}
                    draggable
                >
                    <CheckCircle className="w-5 h-5 text-orange-500" />
                    <span className="text-sm font-medium text-gray-700">Approval Node</span>
                </div>

                <div
                    className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg cursor-move hover:border-blue-500 hover:shadow-sm transition-all"
                    onDragStart={(event) => onDragStart(event, 'automated')}
                    draggable
                >
                    <Settings className="w-5 h-5 text-purple-500" />
                    <span className="text-sm font-medium text-gray-700">Automated Step</span>
                </div>

                <div
                    className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg cursor-move hover:border-blue-500 hover:shadow-sm transition-all"
                    onDragStart={(event) => onDragStart(event, 'end')}
                    draggable
                >
                    <StopCircle className="w-5 h-5 text-red-500" />
                    <span className="text-sm font-medium text-gray-700">End Node</span>
                </div>
            </div>
        </aside>
    );
};
