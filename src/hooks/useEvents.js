import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from './useAuth';

const toQuery = (values) =>
    new URLSearchParams(Object.entries(values).filter(([, value]) => value !== '' && value != null)).toString();

export const useEvents = (filters) => {
    const query = toQuery(filters);
    return useQuery({
        queryKey: ['events', 'list', query],
        queryFn: () => api(`/events?${query}`),
        placeholderData: keepPreviousData,
    });
};

export const useEvent = (id) =>
    useQuery({ queryKey: ['events', 'detail', id], queryFn: () => api(`/events/${id}`) });

export const useAttendees = (id) =>
    useQuery({ queryKey: ['events', 'attendees', id], queryFn: () => api(`/events/${id}/attendees`) });

export const useRsvp = (id) => {
    const { user } = useAuth();
    return useQuery({
        queryKey: ['events', 'rsvp', id, user?.uid],
        queryFn: () => api(`/events/${id}/rsvp`),
        enabled: Boolean(user),
    });
};

export const useGroupEvents = (groupId, when) =>
    useQuery({
        queryKey: ['events', 'group', groupId, when],
        queryFn: () => api(`/groups/${groupId}/events?when=${when}`),
    });

export const useMyEvents = () => {
    const { user } = useAuth();
    return useQuery({
        queryKey: ['events', 'mine', user?.uid],
        queryFn: () => api('/me/events'),
        enabled: Boolean(user),
    });
};

const useEventMutation = (mutationFn) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn,
        onSettled: () => queryClient.invalidateQueries({ queryKey: ['events'] }),
    });
};

export const useCreateEvent = (groupId) =>
    useEventMutation((body) => api(`/groups/${groupId}/events`, { method: 'POST', body }));

export const useUpdateEvent = (id) =>
    useEventMutation((body) => api(`/events/${id}`, { method: 'PUT', body }));

export const useCancelEvent = (id) =>
    useEventMutation(() => api(`/events/${id}/cancel`, { method: 'POST' }));

export const useSetRsvp = (id) =>
    useEventMutation((going) => api(`/events/${id}/rsvp`, { method: going ? 'POST' : 'DELETE' }));
