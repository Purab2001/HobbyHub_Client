import showAlert from '../ui/Alert';
import { useAuth } from './useAuth';

export const useSignOut = () => {
    const { logOut } = useAuth();
    return () =>
        showAlert({
            title: 'Sign Out',
            text: 'Are you sure you want to sign out?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Yes, Sign Out',
            onConfirm: async () => {
                try {
                    await logOut();
                    showAlert({ title: 'Success', text: 'You have been signed out successfully' });
                } catch (error) {
                    console.error('Logout error:', error);
                    showAlert({ title: 'Error', text: 'Failed to sign out. Please try again.', icon: 'error' });
                }
            },
        });
};
