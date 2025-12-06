import React, { createContext, useContext, useCallback, useState, ReactNode } from 'react';
import {
    Node,
    Edge,
    useNodesState,
    useEdgesState,
    addEdge,
    Connection,
    OnSelectionChangeParams,
    ReactFlowInstance,
} from 'reactflow';

interface WorkflowContextType {
    nodes: Node[];
    edges: Edge[];
    selectedNode: Node | null;
    reactFlowInstance: ReactFlowInstance | null;
    setReactFlowInstance: (instance: ReactFlowInstance) => void;
    onNodesChange: (changes: any) => void;
    onEdgesChange: (changes: any) => void;
    onConnect: (connection: Connection) => void;
    addNode: (node: Node) => void;
    updateNode: (id: string, data: any) => void;
    deleteNode: (id: string) => void;
    onSelectionChange: (params: OnSelectionChangeParams) => void;
    setSelectedNode: (node: Node | null) => void;
}

const WorkflowContext = createContext<WorkflowContextType | null>(null);

export const useWorkflow = () => {
    const context = useContext(WorkflowContext);
    if (!context) {
        throw new Error('useWorkflow must be used within a WorkflowProvider');
    }
    return context;
};

const initialNodes: Node[] = [];

export const WorkflowProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
    const [selectedNode, setSelectedNode] = useState<Node | null>(null);

    const onConnect = useCallback(
        (params: Connection) => setEdges((eds) => addEdge(params, eds)),
        [setEdges]
    );

    const addNode = useCallback(
        (node: Node) => {
            setNodes((nds) => nds.concat(node));
        },
        [setNodes]
    );

    const updateNode = useCallback(
        (nodeId: string, newData: any) => {
            setNodes((nds) =>
                nds.map((node) => {
                    if (node.id === nodeId) {
                        return { ...node, data: { ...node.data, ...newData } };
                    }
                    return node;
                })
            );
            setSelectedNode((prev) =>
                prev?.id === nodeId ? { ...prev, data: { ...prev.data, ...newData } } : prev
            );
        },
        [setNodes]
    );

    const deleteNode = useCallback(
        (nodeId: string) => {
            setNodes((nds) => nds.filter((node) => node.id !== nodeId));
            setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
            setSelectedNode(null);
        },
        [setNodes, setEdges]
    );

    const onSelectionChange = useCallback(({ nodes }: OnSelectionChangeParams) => {
        if (nodes.length > 0) {
            setSelectedNode(nodes[0]);
        } else {
            setSelectedNode(null);
        }
    }, []);

    return (
        <WorkflowContext.Provider
            value={{
                nodes,
                edges,
                selectedNode,
                reactFlowInstance,
                setReactFlowInstance,
                onNodesChange,
                onEdgesChange,
                onConnect,
                addNode,
                updateNode,
                deleteNode,
                onSelectionChange,
                setSelectedNode,
            }}
        >
            {children}
        </WorkflowContext.Provider>
    );
};
