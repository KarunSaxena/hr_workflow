import React from 'react';
import { NodeProps } from 'reactflow';
import { StopCircle } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const EndNode: React.FC<NodeProps> = ({ selected, data }) => {
    return (
        <BaseNode selected={selected} showSourceHandle={false}>
            <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                    <StopCircle className="h-4 w-4 text-red-600" />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-gray-900">{data.label || 'End'}</h3>
                    <p className="text-xs text-gray-500">Workflow Completion</p>
                </div>
            </div>
        </BaseNode>
    );
};
