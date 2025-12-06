import React from 'react';
import { useForm } from 'react-hook-form';

interface ApprovalNodeData {
    label: string;
    approverRole: string;
    threshold?: number;
}

interface ApprovalNodeFormProps {
    data: ApprovalNodeData;
    onUpdate: (data: ApprovalNodeData) => void;
}

export const ApprovalNodeForm: React.FC<ApprovalNodeFormProps> = ({ data, onUpdate }) => {
    const { register, handleSubmit } = useForm<ApprovalNodeData>({
        defaultValues: data,
    });

    const onSubmit = (formData: ApprovalNodeData) => {
        onUpdate(formData);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                    {...register('label')}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Approver Role</label>
                <select
                    {...register('approverRole')}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                    <option value="">Select Role</option>
                    <option value="Manager">Manager</option>
                    <option value="HRBP">HRBP</option>
                    <option value="Director">Director</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Auto-approve Threshold</label>
                <input
                    type="number"
                    {...register('threshold')}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
            </div>
            <button
                type="submit"
                className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
                Save Changes
            </button>
        </form>
    );
};
