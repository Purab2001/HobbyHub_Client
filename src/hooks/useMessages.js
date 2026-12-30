import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from './useAuth';

export const useMessages = (type, id) =>
    useInfiniteQuery({
        queryKey: ['messages', type, id],
        queryFn: ({ pageParam }) => api(`/${type}s/${id}/messages${pageParam ? `?before=${pageParam}` : ''}`),
        initialPageParam: '',
        getNextPageParam: (page) => (page.hasMore ? page.items[0]._id : undefined),
    });

const useMessageMutation = (type, id, mutationFn) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn,
        // Not returned: the next message can be sent while the list reloads.
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['messages', type, id] });
        },
    });
};

export const useSendMessage = (type, id) =>
    useMessageMutation(type, id, (text) => api(`/${type}s/${id}/messages`, { method: 'POST', body: { text } }));

export const useDeleteMessage = (type, id) =>
    useMessageMutation(type, id, (messageId) => api(`/messages/${messageId}`, { method: 'DELETE' }));

export const useReport = () =>
    useMutation({ mutationFn: (body) => api('/reports', { method: 'POST', body }) });

export const useNotifications = () => {
    const { user } = useAuth();
    return useQuery({
        queryKey: ['notifications', user?.uid],
        queryFn: () => api('/me/notifications'),
        enabled: Boolean(user),
        // A fallback in case the live connection is unavailable.
        refetchInterval: 2 * 60 * 1000,
    });
};

export const useMarkNotificationsRead = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => api('/me/notifications/read', { method: 'POST' }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
    });
};
