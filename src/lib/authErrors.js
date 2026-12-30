const MESSAGES = {
    'auth/invalid-credential': 'That email or password is not right.',
    'auth/wrong-password': 'That email or password is not right.',
    'auth/user-not-found': 'That email or password is not right.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/email-already-in-use': 'An account with this email already exists. Sign in instead.',
    'auth/weak-password': 'Use at least 6 characters, with an uppercase and a lowercase letter.',
    'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
    'auth/user-disabled': 'This account has been turned off.',
    'auth/network-request-failed': "We couldn't connect. Check your internet and try again.",
    'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups and try again.',
};

// Closing the Google window is a choice, not an error.
const CANCELLED = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request'];

export const authErrorMessage = (error) =>
    CANCELLED.includes(error.code) ? '' : MESSAGES[error.code] || 'Something went wrong. Please try again.';
