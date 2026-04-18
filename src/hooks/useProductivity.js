import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from './useAuth';

export function useProductivity() {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const { data: tasks, isLoading } = useQuery({
        queryKey: ['tasks', user?._id],
        queryFn: async () => {
            if (!user) return [];
            return (await api.get('/tasks')).map(task => ({ ...task, id: task._id, user_id: task.userId, project_id: task.projectId, due_date: task.dueDate, is_recurring: task.isRecurring, created_at: task.createdAt }));
        },
        enabled: !!user,
    });

    const addTask = useMutation({
        mutationFn: async (newTask) => api.post('/tasks', { title: newTask.title, description: newTask.description, priority: newTask.priority, status: newTask.status, dueDate: newTask.due_date || newTask.dueDate, duration: newTask.duration, isRecurring: newTask.is_recurring || newTask.isRecurring, projectId: newTask.projectId }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
    });

    const updateTaskStatus = useMutation({
        mutationFn: async ({ taskId, status }) => {
            return api.patch(`/tasks/${taskId}`, { status });
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
    });

    const deleteTask = useMutation({
        mutationFn: async (taskId) => {
            return api.delete(`/tasks/${taskId}`);
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
    });

    return {
        tasks,
        isLoading,
        addTask,
        updateTaskStatus,
        deleteTask,
    };
}
