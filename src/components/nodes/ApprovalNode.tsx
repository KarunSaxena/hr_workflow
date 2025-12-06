import React from 'react';
import { NodeProps } from 'reactflow';
import { CheckCircle } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const ApprovalNode: React.FC<NodeProps> = ({ selected, data }) => {
    return (
        <BaseNode selected={selected}>
            <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
                    <CheckCircle className="h-4 w-4 text-orange-600" />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-gray-900">{data.label || 'Approval'}</h3>
                    <p className="text-xs text-gray-500">{data.approverRole || 'Select Role'}</p>
                </div>
            </div>
        </BaseNode>
    );
};
