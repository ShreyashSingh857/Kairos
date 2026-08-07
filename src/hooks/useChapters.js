import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from './useAuth';
import { api } from '../lib/api';

export function useChapters(courseId) {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const { data: chapters, isLoading } = useQuery({
        queryKey: ['chapters', courseId],
        queryFn: async () => {
            if (!courseId || !user) return [];
            return api.academic.getChapters(courseId);
        },
        enabled: !!courseId && !!user,
    });

    return {
        chapters,
        isLoading,
    };
}