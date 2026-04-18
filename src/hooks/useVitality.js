import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from './useAuth';

export function useVitality() {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const today = new Date().toISOString().split('T')[0];

    const { data: metrics, isLoading, refetch } = useQuery({
        queryKey: ['vitality', user?._id, today],
        queryFn: async () => {
            if (!user) return null;
            const data = await api.get(`/vitality/metrics?date=${today}`);
            return data ? { ...data, calories_consumed: data.caloriesConsumed || 0, protein_consumed: data.proteinConsumed || 0, carbs_consumed: data.carbsConsumed || 0, fats_consumed: data.fatsConsumed || 0, calories_burned: data.caloriesBurned || 0, water_intake: data.waterIntake || 0, mood_rating: data.moodRating || 5, sleep_hours: data.sleepHours || 0 } : { calories_consumed: 0, protein_consumed: 0, carbs_consumed: 0, fats_consumed: 0, calories_burned: 0, water_intake: 0, mood_rating: 5, sleep_hours: 0 };
        },
        enabled: !!user,
    });

    const updateMetric = useMutation({
        mutationFn: async (updates) => {
            return api.put('/vitality/metrics', { date: today, caloriesConsumed: updates.calories_consumed, proteinConsumed: updates.protein_consumed, carbsConsumed: updates.carbs_consumed, fatsConsumed: updates.fats_consumed, caloriesBurned: updates.calories_burned, waterIntake: updates.water_intake, moodRating: updates.mood_rating, sleepHours: updates.sleep_hours });
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['vitality', user?._id, today] }),
    });

    return {
        metrics,
        isLoading,
        updateMetric,
        refetch,
    };
}
