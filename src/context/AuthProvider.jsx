import React, { useCallback, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { auth } from '../firebase/firebase.init';
import { api } from '../lib/api';
import { queryClient } from '../lib/queryClient';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    onAuthStateChanged,
    sendEmailVerification,
    sendPasswordResetEmail,
    signOut,
    updateProfile
} from 'firebase/auth';

// Saves the account on our server, which also hands over groups the user
// created before accounts were tracked.
const syncAccount = async () => {
    try {
        // After someone verifies their email, their saved token still says
        // "unverified" until it is renewed.
        const { claims } = await auth.currentUser.getIdTokenResult();
        if (auth.currentUser.emailVerified && !claims.email_verified) {
            await auth.currentUser.getIdToken(true);
        }
        const { claimedGroups } = await api('/me', { method: 'PUT' });
        if (claimedGroups > 0) queryClient.invalidateQueries({ queryKey: ['groups'] });
    } catch (error) {
        console.error('Could not sync the account:', error);
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // Firebase edits its user object in place, so React needs a nudge to re-render.
    const [, refresh] = useState(0);

    const createUser = (email, password) => createUserWithEmailAndPassword(auth, email, password);

    const signIn = (email, password) => signInWithEmailAndPassword(auth, email, password);

    const resetPassword = (email) => sendPasswordResetEmail(auth, email);

    const signInWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());

    // Name, photo and verified status travel inside the token, so get a new one.
    const reloadUser = async () => {
        await auth.currentUser.reload();
        await auth.currentUser.getIdToken(true);
        await syncAccount();
        refresh((n) => n + 1);
        return auth.currentUser;
    };

    const updateUserProfile = async (displayName, photoURL) => {
        await updateProfile(auth.currentUser, { displayName, photoURL });
        await reloadUser();
    };

    const sendVerification = () => sendEmailVerification(auth.currentUser);

    const logOut = useCallback(async () => {
        await signOut(auth);
        queryClient.clear();
    }, []);

    useEffect(() => {
        return onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
            if (currentUser) syncAccount();
        });
    }, []);

    const authInfo = {
        user,
        loading,
        createUser,
        signIn,
        resetPassword,
        signInWithGoogle,
        updateUserProfile,
        reloadUser,
        sendVerification,
        logOut
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
