import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from './useAuth';
import { api } from '../lib/api';

export function useProjects() {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const { data: projects, isLoading } = useQuery({
        queryKey: ['projects', user?.id],
        queryFn: async () => {
            if (!user) return [];
            const data = await api.productivity.getProjects();
            return data.map(project => ({
                ...project,
                progress: 0,
                totalMilestones: 0,
                completedMilestones: 0,
                isOwner: true,
            }));
        },
        enabled: !!user,
    });

    const addProject = useMutation({
        mutationFn: async (newProject) => {
            return api.productivity.createProject(newProject);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['projects']);
        },
    });

    const deleteProject = useMutation({
        mutationFn: async (projectId) => {
            // Would need a delete endpoint
            console.log('Delete project:', projectId);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['projects']);
        },
    });

    return {
        projects,
        isLoading,
        addProject,
        deleteProject,
    };
}