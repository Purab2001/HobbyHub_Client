import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';

const VerifyEmailNotice = () => {
    const { user, sendVerification, reloadUser } = useAuth();
    const [busy, setBusy] = useState(false);
    if (!user || user.emailVerified) return null;

    const run = async (action) => {
        setBusy(true);
        try {
            await action();
        } catch (error) {
            console.error('Email verification error:', error);
            toast.error("That didn't work. Please wait a moment and try again.");
        } finally {
            setBusy(false);
        }
    };

    const handleSend = () =>
        run(async () => {
            await sendVerification();
            toast.success(`Verification link sent to ${user.email}`);
        });

    const handleCheck = () =>
        run(async () => {
            const current = await reloadUser();
            if (current.emailVerified) toast.success('Your email is verified');
            else toast.info('Not verified yet. Open the link in your email first.');
        });

    return (
        <div className="flex flex-wrap items-center gap-4 p-4 mb-10 bg-base-200 border border-base-300 rounded-box">
            <p className="grow basis-64">Missing a group you made earlier? Verify your email address to get it back.</p>
            <div className="flex shrink-0 gap-2">
                <button className="btn btn-sm btn-neutral" disabled={busy} onClick={handleSend}>Send link</button>
                <button className="btn btn-sm btn-ghost" disabled={busy} onClick={handleCheck}>I've verified</button>
            </div>
        </div>
    );
};

export default VerifyEmailNotice;
