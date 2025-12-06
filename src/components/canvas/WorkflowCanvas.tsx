import React, { useCallback, useRef } from 'react';
import ReactFlow, {
    ReactFlowProvider,
    Controls,
    Background,
    BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { Sidebar } from '../sidebar/Sidebar';
import { nodeTypes } from '../nodes';
import { NodeConfigPanel } from '../forms/NodeConfigPanel';
import { SimulationPanel } from '../simulation/SimulationPanel';
import { useWorkflow } from '../../context';

const id = () => `node_${Date.now()}`;

const WorkflowCanvasContent = () => {
    const reactFlowWrapper = useRef<HTMLDivElement>(null);
    const {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        onConnect,
        setReactFlowInstance,
        addNode,
        reactFlowInstance,
        onSelectionChange,
    } = useWorkflow();

    const onDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event: React.DragEvent) => {
            event.preventDefault();

            const type = event.dataTransfer.getData('application/reactflow');

            if (typeof type === 'undefined' || !type) {
                return;
            }

            const position = reactFlowInstance!.screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });

            const newNode = {
                id: id(),
                type,
                position,
                data: { label: `${type} node` },
            };

            addNode(newNode);
        },
        [reactFlowInstance, addNode]
    );

    return (
        <div className="flex h-screen w-full bg-gray-50">
            <Sidebar />
            <div className="flex-1 h-full relative" ref={reactFlowWrapper}>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    onInit={setReactFlowInstance}
                    onDrop={onDrop}
                    onDragOver={onDragOver}
                    nodeTypes={nodeTypes}
                    onSelectionChange={onSelectionChange}
                    fitView
                >
                    <Controls />
                    <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
                </ReactFlow>

                <NodeConfigPanel />
                <SimulationPanel />
            </div>
        </div>
    );
};

export const WorkflowCanvas = () => {
    return (
        <ReactFlowProvider>
            <WorkflowCanvasContent />
        </ReactFlowProvider>
    );
};
