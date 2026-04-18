import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';

export function useChapters(subjectId) {
    const queryClient = useQueryClient();
    const { data: chapters, isLoading } = useQuery({ queryKey: ['chapters', subjectId], queryFn: async () => subjectId ? (await api.get(`/subjects/${subjectId}/chapters`)).map(chapter => ({ ...chapter, id: chapter._id })) : [], enabled: !!subjectId });
    const addChapter = useMutation({ mutationFn: title => api.post(`/subjects/${subjectId}/chapters`, { title }), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['chapters', subjectId] }) });
    const updateStatus = useMutation({ mutationFn: ({ chapterId, status }) => api.patch(`/subjects/${subjectId}/chapters/${chapterId}`, { status }), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['chapters', subjectId] }) });
    const deleteChapter = useMutation({ mutationFn: chapterId => api.delete(`/subjects/${subjectId}/chapters/${chapterId}`), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['chapters', subjectId] }) });
    return { chapters, isLoading, addChapter, updateStatus, deleteChapter };
}
