import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from './useAuth';

export function useSubjects() {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const { data: subjects, isLoading } = useQuery({
        queryKey: ['subjects', user?._id],
        queryFn: async () => {
            if (!user) return [];
            const data = await api.get('/subjects');
            return data.map(subject => {
                const chapters = (subject.chapters || []).map(chapter => ({ ...chapter, id: chapter._id, revision_count: chapter.revisionCount, created_at: chapter.createdAt }));
                const attendanceLogs = (subject.attendanceLogs || []).map(log => ({ ...log, id: log._id, created_at: log.createdAt }));
                const totalClasses = attendanceLogs.length;
                const presentClasses = attendanceLogs.filter(log => log.status === 'present').length;
                const attendancePercentage = totalClasses > 0 ? Math.round((presentClasses / totalClasses) * 100) : 100;
                const totalChapters = chapters.length;
                const masteredChapters = chapters.filter(chapter => chapter.status === 'mastered').length;
                const studyProgress = totalChapters > 0 ? Math.round((masteredChapters / totalChapters) * 100) : 0;
                return { ...subject, id: subject._id, professor_name: subject.professorName, target_attendance: subject.targetAttendance, attendance_logs: attendanceLogs, chapters, attendanceLogs, attendancePercentage, totalClasses, presentClasses, studyProgress, totalChapters, masteredChapters };
            });
        },
        enabled: !!user,
    });

    const addSubject = useMutation({ mutationFn: newSubject => api.post('/subjects', { ...newSubject, category: newSubject.category || 'academic' }), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['subjects'] }) });
    const markAttendance = useMutation({ mutationFn: ({ subjectId, status }) => api.post(`/subjects/${subjectId}/attendance`, { status }), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['subjects'] }) });
    const deleteSubject = useMutation({ mutationFn: subjectId => api.delete(`/subjects/${subjectId}`), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['subjects'] }) });
    const deleteAttendanceLog = useMutation({ mutationFn: ({ subjectId, logId }) => api.delete(`/subjects/${subjectId}/attendance/${logId}`), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['subjects'] }) });
    const updateAttendanceLog = useMutation({ mutationFn: ({ subjectId, logId, status }) => api.patch(`/subjects/${subjectId}/attendance/${logId}`, { status }), onSuccess: () => queryClient.invalidateQueries({ queryKey: ['subjects'] }) });

    return { subjects, isLoading, addSubject, markAttendance, deleteSubject, deleteAttendanceLog, updateAttendanceLog };
}
