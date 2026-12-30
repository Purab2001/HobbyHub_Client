import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useAuth } from './useAuth';

export const useProfile = (uid) =>
    useQuery({ queryKey: ['profile', uid], queryFn: () => api(`/users/${encodeURIComponent(uid)}`) });

export const useOwnProfile = () => {
    const { user } = useAuth();
    return useQuery({ queryKey: ['profile', 'own', user?.uid], queryFn: () => api('/me'), enabled: Boolean(user) });
};
