import React from 'react';
import { useForm } from 'react-hook-form';

interface TaskNodeData {
    label: string;
    description?: string;
    assignee?: string;
    dueDate?: string;
}

interface TaskNodeFormProps {
    data: TaskNodeData;
    onUpdate: (data: TaskNodeData) => void;
}

export const TaskNodeForm: React.FC<TaskNodeFormProps> = ({ data, onUpdate }) => {
    const { register, handleSubmit } = useForm<TaskNodeData>({
        defaultValues: data,
    });

    const onSubmit = (formData: TaskNodeData) => {
        onUpdate(formData);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                    {...register('label', { required: true })}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                    {...register('description')}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    rows={3}
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Assignee</label>
                <input
                    {...register('assignee')}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="e.g. John Doe"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Due Date</label>
                <input
                    type="date"
                    {...register('dueDate')}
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
