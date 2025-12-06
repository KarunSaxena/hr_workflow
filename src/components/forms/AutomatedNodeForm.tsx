import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { getAutomations, AutomationAction } from '../../services/api/automations';

interface AutomatedNodeData {
    label: string;
    action: string;
    params: Record<string, string>;
}

interface AutomatedNodeFormProps {
    data: AutomatedNodeData;
    onUpdate: (data: AutomatedNodeData) => void;
}

export const AutomatedNodeForm: React.FC<AutomatedNodeFormProps> = ({ data, onUpdate }) => {
    const { register, handleSubmit, watch, setValue } = useForm<AutomatedNodeData>({
        defaultValues: {
            label: data.label || 'Automated Step',
            action: data.action || '',
            params: data.params || {},
        },
    });

    const [automations, setAutomations] = useState<AutomationAction[]>([]);
    const selectedActionId = watch('action');

    useEffect(() => {
        getAutomations().then(setAutomations);
    }, []);

    const selectedAction = automations.find(a => a.id === selectedActionId);

    const onSubmit = (formData: AutomatedNodeData) => {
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
                <label className="block text-sm font-medium text-gray-700">Action</label>
                <select
                    {...register('action')}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                    <option value="">Select Action</option>
                    {automations.map(a => (
                        <option key={a.id} value={a.id}>{a.label}</option>
                    ))}
                </select>
            </div>

            {selectedAction && (
                <div className="space-y-2 border-t border-gray-200 pt-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase">Parameters</p>
                    {selectedAction.params.map(param => (
                        <div key={param}>
                            <label className="block text-sm font-medium text-gray-700 capitalize">{param.replace('_', ' ')}</label>
                            <input
                                {...register(`params.${param}`)}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>
                    ))}
                </div>
            )}

            <button
                type="submit"
                className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
                Save Changes
            </button>
        </form>
    );
};
