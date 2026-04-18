import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';

export function useInstitutions() {
    const queryClient = useQueryClient();

    // Search institutions (Server-side)
    const searchInstitutions = async (query) => {
        if (!query || query.length < 2) return [];

        return (await api.get(`/institutions?search=${encodeURIComponent(query)}`)).map(institution => ({ ...institution, id: institution._id }));
    };

    // Add a new institution
    const addInstitution = useMutation({
        mutationFn: async (name) => {
            // First check if it exists (case insensitive search could be better but exact match for now)
            return api.post('/institutions', { name, type: 'custom' });
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['institutions'] }),
    });

    return {
        searchInstitutions,
        addInstitution,
    };
}
