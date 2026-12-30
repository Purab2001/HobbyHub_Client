import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
import { toast } from 'react-toastify';
import AuthFrame from './AuthFrame';
import Button from '../../ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { authErrorMessage } from '../../lib/authErrors';

// The frame shared by the sign-in and register pages. `onSubmit` may throw a Firebase error.
const AuthPage = ({ title, note, image, submitLabel, onSubmit, welcome, other, children }) => {
    const { signInWithGoogle } = useAuth();
    const navigate = useNavigate();
    const { state } = useLocation();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const run = async (action, message) => {
        setBusy(true);
        setError('');
        try {
            await action();
            toast.success(message);
            navigate(state?.from || '/', { replace: true });
        } catch (err) {
            console.error('Sign-in error:', err);
            setError(authErrorMessage(err));
            setBusy(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        run(onSubmit, welcome);
    };

    return (
        <AuthFrame title={title} note={note} image={image}>
            <button
                type="button"
                className="btn btn-outline w-full"
                onClick={() => run(signInWithGoogle, 'Signed in with Google')}
                disabled={busy}
            >
                <FcGoogle size={20} aria-hidden="true" /> Continue with Google
            </button>
            <div className="divider text-sm text-base-content/70">or use your email</div>

            <form onSubmit={handleSubmit} className="space-y-4">
                {children}
                {error && <p role="alert" className="alert alert-error alert-soft">{error}</p>}
                <Button type="submit" className="w-full" disabled={busy}>
                    {busy && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
                    {submitLabel}
                </Button>
            </form>

            <p className="mt-6">
                {other.text}{' '}
                <Link to={other.to} state={state} className="link link-primary font-semibold">{other.label}</Link>
            </p>
            <p className="text-sm text-base-content/70 mt-6">
                By continuing, you agree to our <Link to="/terms" className="link">terms of service</Link> and{' '}
                <Link to="/privacy" className="link">privacy policy</Link>.
            </p>
        </AuthFrame>
    );
};

export default AuthPage;
