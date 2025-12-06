import React from 'react';
import { useForm } from 'react-hook-form';

interface StartNodeData {
    label: string;
    metadata?: string;
}

interface StartNodeFormProps {
    data: StartNodeData;
    onUpdate: (data: StartNodeData) => void;
}

export const StartNodeForm: React.FC<StartNodeFormProps> = ({ data, onUpdate }) => {
    const { register, handleSubmit } = useForm<StartNodeData>({
        defaultValues: data,
    });

    const onSubmit = (formData: StartNodeData) => {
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
                <label className="block text-sm font-medium text-gray-700">Metadata (JSON)</label>
                <textarea
                    {...register('metadata')}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder='{"key": "value"}'
                    rows={3}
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
