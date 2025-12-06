import React from 'react';
import { NodeProps } from 'reactflow';
import { Settings } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const AutomatedNode: React.FC<NodeProps> = ({ selected, data }) => {
    return (
        <BaseNode selected={selected}>
            <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
                    <Settings className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-gray-900">{data.label || 'Automated'}</h3>
                    <p className="text-xs text-gray-500">{data.action || 'Select Action'}</p>
                </div>
            </div>
        </BaseNode>
    );
};
