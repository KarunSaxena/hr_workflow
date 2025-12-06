import React from 'react';
import { useForm } from 'react-hook-form';

interface EndNodeData {
    label: string;
    message?: string;
    isSummary?: boolean;
}

interface EndNodeFormProps {
    data: EndNodeData;
    onUpdate: (data: EndNodeData) => void;
}

export const EndNodeForm: React.FC<EndNodeFormProps> = ({ data, onUpdate }) => {
    const { register, handleSubmit } = useForm<EndNodeData>({
        defaultValues: data,
    });

    const onSubmit = (formData: EndNodeData) => {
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
                <label className="block text-sm font-medium text-gray-700">End Message</label>
                <textarea
                    {...register('message')}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    rows={2}
                />
            </div>
            <div className="flex items-center gap-2">
                <input
                    type="checkbox"
                    {...register('isSummary')}
                    id="isSummary"
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="isSummary" className="text-sm font-medium text-gray-700">Show Summary</label>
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
