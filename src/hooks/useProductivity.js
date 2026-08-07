import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from './useAuth';
import { api } from '../lib/api';

export function useProductivity(projectId) {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const { data: tasks, isLoading } = useQuery({
        queryKey: ['tasks', user?.id, projectId],
        queryFn: async () => {
            if (!user) return [];
            return api.productivity.getTasks(projectId);
        },
        enabled: !!user,
    });

    const addTask = useMutation({
        mutationFn: async (newTask) => {
            return api.productivity.createTask({ ...newTask, project_id: projectId });
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['tasks', user?.id, projectId]);
        },
    });

    const updateTaskStatus = useMutation({
        mutationFn: async ({ taskId, status }) => {
            return api.productivity.updateTask(taskId, { status });
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['tasks', user?.id, projectId]);
        },
    });

    const deleteTask = useMutation({
        mutationFn: async (taskId) => {
            return api.productivity.deleteTask(taskId);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['tasks', user?.id, projectId]);
        },
    });

    return {
        tasks,
        isLoading,
        addTask,
        updateTaskStatus,
        deleteTask,
    };
}