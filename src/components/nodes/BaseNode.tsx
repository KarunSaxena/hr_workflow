import React, { ReactNode } from 'react';
import { Handle, Position } from 'reactflow';
import clsx from 'clsx';

interface BaseNodeProps {
    children: ReactNode;
    selected?: boolean;
    className?: string;
    showSourceHandle?: boolean;
    showTargetHandle?: boolean;
}

export const BaseNode: React.FC<BaseNodeProps> = ({
    children,
    selected,
    className,
    showSourceHandle = true,
    showTargetHandle = true,
}) => {
    return (
        <div
            className={clsx(
                'relative min-w-[150px] rounded-lg border-2 bg-white p-3 shadow-md transition-all',
                selected ? 'border-blue-500 shadow-lg' : 'border-gray-200 hover:border-gray-300',
                className
            )}
        >
            {showTargetHandle && (
                <Handle
                    type="target"
                    position={Position.Top}
                    className="!bg-gray-400 !w-3 !h-3 !-top-2"
                />
            )}

            {children}

            {showSourceHandle && (
                <Handle
                    type="source"
                    position={Position.Bottom}
                    className="!bg-gray-400 !w-3 !h-3 !-bottom-2"
                />
            )}
        </div>
    );
};
