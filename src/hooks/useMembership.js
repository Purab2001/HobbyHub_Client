import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from './useAuth';

export const useMembership = (groupId) => {
    const { user } = useAuth();
    return useQuery({
        queryKey: ['groups', 'membership', groupId, user?.uid],
        queryFn: () => api(`/groups/${groupId}/membership`),
        enabled: Boolean(user),
    });
};

export const useMembers = (groupId, page) =>
    useQuery({
        queryKey: ['groups', 'members', groupId, page],
        queryFn: () => api(`/groups/${groupId}/members?page=${page}`),
    });

// Any membership change affects counts, lists and profiles, so reload them all,
// also after a failure: it usually means what's on screen is out of date.
const useMemberMutation = (mutationFn) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn,
        onSettled: () =>
            Promise.all([
                queryClient.invalidateQueries({ queryKey: ['groups'] }),
                queryClient.invalidateQueries({ queryKey: ['profile'] }),
                // What someone can do at an event depends on their membership.
                queryClient.invalidateQueries({ queryKey: ['events'] }),
            ]),
    });
};

const member = (groupId, uid) => `/groups/${groupId}/members/${encodeURIComponent(uid)}`;

export const useJoinGroup = (groupId) =>
    useMemberMutation(() => api(`/groups/${groupId}/membership`, { method: 'POST' }));

export const useLeaveGroup = (groupId) =>
    useMemberMutation(() => api(`/groups/${groupId}/membership`, { method: 'DELETE' }));

export const useSetRole = (groupId) =>
    useMemberMutation(({ uid, role }) => api(member(groupId, uid), { method: 'PATCH', body: { role } }));

export const useRemoveMember = (groupId) =>
    useMemberMutation((uid) => api(member(groupId, uid), { method: 'DELETE' }));

export const useTransferOwnership = (groupId) =>
    useMemberMutation((uid) => api(`/groups/${groupId}/owner`, { method: 'POST', body: { uid } }));
