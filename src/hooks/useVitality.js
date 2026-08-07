import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from './useAuth';
import { api } from '../lib/api';

export function useVitality() {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const today = new Date().toISOString().split('T')[0];

    const { data: metrics, isLoading, refetch } = useQuery({
        queryKey: ['vitality', user?.id, today],
        queryFn: async () => {
            if (!user) return null;

            try {
                const data = await api.vitality.getLogs();
                const todayLogs = data.filter(log => log.date === today);
                
                return {
                    calories_consumed: todayLogs.filter(l => l.type === 'diet').reduce((sum, l) => sum + (l.data.calories || 0), 0),
                    protein_consumed: todayLogs.filter(l => l.type === 'diet').reduce((sum, l) => sum + (l.data.protein || 0), 0),
                    water_intake: todayLogs.filter(l => l.type === 'water').reduce((sum, l) => sum + (l.data.amount || 0), 0),
                    sleep_hours: todayLogs.filter(l => l.type === 'sleep').reduce((sum, l) => sum + (l.data.hours || 0), 0),
                    mood_rating: todayLogs.filter(l => l.type === 'mood').reduce((sum, l) => sum + (l.data.rating || 0), 0) / Math.max(1, todayLogs.filter(l => l.type === 'mood').length) || 5,
                    calories_burned: todayLogs.filter(l => l.type === 'exercise').reduce((sum, l) => sum + (l.data.calories || 0), 0),
                };
            } catch {
                return {
                    calories_consumed: 0,
                    protein_consumed: 0,
                    water_intake: 0,
                    sleep_hours: 0,
                    mood_rating: 5,
                    calories_burned: 0,
                };
            }
        },
        enabled: !!user,
    });

    const updateMetric = useMutation({
        mutationFn: async (updates) => {
            if (!user) return;
            const today = new Date().toISOString().split('T')[0];
            
            for (const [key, value] of Object.entries(updates)) {
                let type, data;
                switch (key) {
                    case 'calories_consumed':
                    case 'protein_consumed':
                        type = 'diet';
                        data = { [key]: value };
                        break;
                    case 'water_intake':
                        type = 'water';
                        data = { amount: value };
                        break;
                    case 'sleep_hours':
                        type = 'sleep';
                        data = { hours: value };
                        break;
                    case 'mood_rating':
                        type = 'mood';
                        data = { rating: value };
                        break;
                    case 'calories_burned':
                        type = 'exercise';
                        data = { calories: value };
                        break;
                    default:
                        continue;
                }
                
                const existing = await api.vitality.getLogs(type);
                const todayLog = existing.find(l => l.date === today);
                
                if (todayLog) {
                    await api.vitality.updateLog(todayLog.id, { ...todayLog.data, ...data });
                } else {
                    await api.vitality.createLog({ type, data, date: today });
                }
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['vitality', user?.id, today]);
        },
    });

    return {
        metrics,
        isLoading,
        updateMetric,
        refetch,
    };
}