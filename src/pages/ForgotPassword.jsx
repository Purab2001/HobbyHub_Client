import React, { useState } from 'react';
import { Link, useLocation } from 'react-router';
import AuthFrame from '../components/auth/AuthFrame';
import Button from '../ui/Button';
import Field from '../ui/Field';
import { useAuth } from '../hooks/useAuth';
import { authErrorMessage } from '../lib/authErrors';
import image from '../assets/slider1.webp';
import { useTitle } from '../hooks/useTitle';

const ForgotPassword = () => {
    useTitle('Reset your password');
    const { resetPassword } = useAuth();
    // Carries the typed email here, and the page to return to after signing in.
    const { state } = useLocation();
    const [email, setEmail] = useState(state?.email || '');
    const [sentTo, setSentTo] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            await resetPassword(email);
            setSentTo(email);
        } catch (err) {
            // Saying "no such account" would tell strangers who is registered.
            if (err.code === 'auth/user-not-found') {
                setSentTo(email);
            } else {
                console.error('Password reset error:', err);
                setError(authErrorMessage(err));
            }
        } finally {
            setBusy(false);
        }
    };

    return (
        <AuthFrame title="Reset your password" note="We'll email you a link to choose a new one." image={image}>
            {sentTo ? (
                <div role="status" className="space-y-4">
                    <p>
                        If <b className="break-words">{sentTo}</b> has an account, a reset link is on its way. Check your spam
                        folder if you don&apos;t see it.
                    </p>
                    <Button variant="outline" onClick={() => setSentTo('')}>Use another email</Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Field label="Email address" name="email">
                        <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                    </Field>
                    {error && <p role="alert" className="alert alert-error alert-soft">{error}</p>}
                    <Button type="submit" className="w-full" disabled={busy}>{busy ? 'Sending...' : 'Send reset link'}</Button>
                </form>
            )}
            <p className="mt-6">
                <Link to="/login" state={state} className="link link-primary font-semibold">Back to log in</Link>
            </p>
        </AuthFrame>
    );
};

export default ForgotPassword;
