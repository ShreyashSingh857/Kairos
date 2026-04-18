import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from './useAuth';

export function useResources(projectId = null, chapterId = null) {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    // Fetch resources for a specific project or chapter
    const { data: resources, isLoading } = useQuery({
        queryKey: ['resources', projectId, chapterId],
        queryFn: async () => {
            if (!projectId && !chapterId) return [];
            const ownerType = projectId ? 'project' : 'chapter';
            const ownerId = projectId || chapterId;
            return (await api.get(`/resources?ownerType=${ownerType}&ownerId=${ownerId}`)).map(resource => ({ ...resource, id: resource._id }));
        },
        enabled: !!user && (!!projectId || !!chapterId),
    });

    // Add a new resource
    const addResource = useMutation({
        mutationFn: async (newResource) => {
            return api.post('/resources', { ...newResource, ownerType: projectId ? 'project' : 'chapter', ownerId: projectId || chapterId, isPublic: !!newResource.is_public });
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['resources', projectId, chapterId] }),
    });

    // Upload a file to storage
    const uploadFile = async (file, metadata = {}) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('ownerType', metadata.ownerType || (projectId ? 'project' : 'chapter'));
        formData.append('ownerId', metadata.ownerId || projectId || chapterId);
        formData.append('title', metadata.title || file.name);
        formData.append('type', metadata.type || 'file');
        if (metadata.isPublic) formData.append('isPublic', 'true');
        const resource = await api.upload('/resources/upload', formData);
        return resource.url;
    };

    // Delete a resource
    const deleteResource = useMutation({
        mutationFn: async (resourceId) => {
            return api.delete(`/resources/${resourceId}`);
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['resources', projectId, chapterId] }),
    });

    return {
        resources,
        isLoading,
        addResource,
        deleteResource,
        uploadFile
    };
}

export function usePublicResources() {
    const { user } = useAuth();

    const { data: publicResources, isLoading } = useQuery({
        queryKey: ['public-resources', user?.id],
        queryFn: async () => {
            if (!user) return [];

            return (await api.get('/resources?isPublic=true')).map(resource => ({ ...resource, id: resource._id }));
        },
        enabled: !!user,
    });

    return { publicResources, isLoading };
}
