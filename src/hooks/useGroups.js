import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from './useAuth';

export const useGroups = (filters) => {
    const params = new URLSearchParams(
        Object.entries(filters).filter(([, value]) => value !== '' && value != null),
    );
    return useQuery({
        queryKey: ['groups', 'list', params.toString()],
        queryFn: () => api(`/groups?${params}`),
        placeholderData: keepPreviousData,
    });
};

export const useGroup = (id) =>
    useQuery({ queryKey: ['groups', 'detail', id], queryFn: () => api(`/groups/${id}`) });

export const useMyGroups = () => {
    const { user } = useAuth();
    return useQuery({
        queryKey: ['groups', 'mine', user?.uid],
        queryFn: () => api('/me/groups'),
        enabled: Boolean(user),
    });
};

const useGroupMutation = (mutationFn) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['groups'] }),
    });
};

export const useCreateGroup = () =>
    useGroupMutation((body) => api('/groups', { method: 'POST', body }));

export const useUpdateGroup = () =>
    useGroupMutation(({ id, ...body }) => api(`/groups/${id}`, { method: 'PUT', body }));

export const useDeleteGroup = () =>
    useGroupMutation((id) => api(`/groups/${id}`, { method: 'DELETE' }));
