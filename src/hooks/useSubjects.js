import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from './useAuth';
import { api } from '../lib/api';

export function useSubjects() {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const { data: subjects, isLoading } = useQuery({
        queryKey: ['subjects', user?.id],
        queryFn: async () => {
            if (!user) return [];

            const courses = await api.academic.getCourses();
            
            return courses.map(course => ({
                id: course.id,
                name: course.name,
                code: course.code,
                credits: course.credits,
                semester: course.semester,
                color: course.color,
                category: 'academic',
                attendancePercentage: 100,
                totalClasses: 0,
                presentClasses: 0,
                studyProgress: 0,
                totalChapters: 0,
                masteredChapters: 0,
                created_at: course.created_at,
            }));
        },
        enabled: !!user,
    });

    const addSubject = useMutation({
        mutationFn: async (newSubject) => {
            const data = await api.academic.createCourse({
                name: newSubject.name,
                code: newSubject.code,
                credits: newSubject.credits,
                semester: newSubject.semester,
                color: newSubject.color || '#3B82F6',
            });
            return {
                ...data,
                category: 'academic',
                attendancePercentage: 100,
                totalClasses: 0,
                presentClasses: 0,
                studyProgress: 0,
                totalChapters: 0,
                masteredChapters: 0,
            };
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['subjects']);
        },
    });

    const deleteSubject = useMutation({
        mutationFn: async (subjectId) => {
            await api.academic.deleteCourse(subjectId);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['subjects']);
        },
    });

    return {
        subjects,
        isLoading,
        addSubject,
        deleteSubject,
    };
}