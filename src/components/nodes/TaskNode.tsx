import React from 'react';
import { NodeProps } from 'reactflow';
import { FileText, User } from 'lucide-react';
import { BaseNode } from './BaseNode';

export const TaskNode: React.FC<NodeProps> = ({ selected, data }) => {
    return (
        <BaseNode selected={selected}>
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                        <FileText className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-gray-900">{data.label || 'Task'}</h3>
                        <p className="text-xs text-gray-500 line-clamp-1">{data.description || 'Human task'}</p>
                    </div>
                </div>

                {data.assignee && (
                    <div className="mt-1 flex items-center gap-1 rounded bg-gray-50 px-2 py-1 text-xs text-gray-600">
                        <User className="h-3 w-3" />
                        <span>{data.assignee}</span>
                    </div>
                )}
            </div>
        </BaseNode>
    );
};
