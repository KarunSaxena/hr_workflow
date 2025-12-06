import React from 'react';
import { NodeProps } from 'reactflow';
import { Play } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const StartNode: React.FC<NodeProps> = ({ selected, data }) => {
    return (
        <BaseNode selected={selected} showTargetHandle={false}>
            <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                    <Play className="h-4 w-4 text-green-600" />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-gray-900">{data.label || 'Start'}</h3>
                    <p className="text-xs text-gray-500">Workflow Entry</p>
                </div>
            </div>
        </BaseNode>
    );
};
