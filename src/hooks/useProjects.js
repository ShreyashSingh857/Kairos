import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from './useAuth';

export function useProjects() {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    // Fetch projects where user is owner OR member
    const { data: projects, isLoading } = useQuery({
        queryKey: ['projects', user?._id],
        queryFn: async () => {
            if (!user) return [];

            return (await api.get('/projects')).map(project => {
                const milestones = (project.milestones || []).map(milestone => ({ ...milestone, id: milestone._id, due_date: milestone.dueDate, created_at: milestone.createdAt }));
                const totalMilestones = milestones.length;
                const completedMilestones = milestones.filter(milestone => milestone.status === 'completed').length;
                const progress = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;
                const members = (project.members || []).map(member => ({ ...member, user_id: member.userId, joined_at: member.joinedAt }));
                return { ...project, id: project._id, user_id: project.userId, project_milestones: milestones, project_members: members, milestones, members, progress, totalMilestones, completedMilestones, isOwner: String(project.userId) === String(user._id) };
            });
        },
        enabled: !!user,
    });

    const addProject = useMutation({
        mutationFn: async (newProject) => {
            return api.post('/projects', newProject);
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
    });

    const deleteProject = useMutation({
        mutationFn: async (projectId) => {
            return api.delete(`/projects/${projectId}`);
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
    });

    const addMilestone = useMutation({
        mutationFn: async ({ projectId, title, dueDate }) => {
            return api.post(`/projects/${projectId}/milestones`, { title, dueDate });
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
    });

    const updateMilestoneStatus = useMutation({
        mutationFn: async ({ projectId, milestoneId, status }) => {
            return api.patch(`/projects/${projectId}/milestones/${milestoneId}`, { status });
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
    });

    const deleteMilestone = useMutation({
        mutationFn: async ({ projectId, milestoneId }) => {
            return api.delete(`/projects/${projectId}/milestones/${milestoneId}`);
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
    });

    const addMember = useMutation({
        mutationFn: async ({ projectId, userId, role = 'editor' }) => {
            return api.post(`/projects/${projectId}/members`, { userId, role });
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['projects'] }),
    });

    const searchUsers = async (query) => {
        if (!query || query.length < 3) return [];
        const data = await api.get(`/projects/search-users?q=${encodeURIComponent(query)}`);
        return data.map(user => ({ ...user, id: user._id, full_name: user.fullName, avatar_url: user.avatarUrl }));
    };

    return {
        projects,
        isLoading,
        addProject,
        deleteProject,
        addMilestone,
        updateMilestoneStatus,
        deleteMilestone,
        addMember,
        searchUsers
    };
}
