import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { useReport } from '../hooks/useMessages';
import { useAuth } from '../hooks/useAuth';

const ReportButton = ({ targetType, targetId, className = 'link text-xs opacity-70' }) => {
    const { user } = useAuth();
    const report = useReport();
    const [open, setOpen] = useState(false);
    const [reason, setReason] = useState('');

    if (!user) return null;

    const submit = (e) => {
        e.preventDefault();
        report.mutate(
            { targetType, targetId, reason },
            {
                onSuccess: () => {
                    toast.success('Thanks, your report was sent');
                    setOpen(false);
                    setReason('');
                },
                onError: (err) => toast.error(err.fields?.reason || err.message),
            },
        );
    };

    if (!open) {
        return <button type="button" className={className} onClick={() => setOpen(true)}>Report</button>;
    }

    return (
        <form onSubmit={submit} className="flex flex-wrap items-center gap-2">
            <input
                className="input input-sm"
                aria-label="What is wrong?"
                placeholder="What is wrong?"
                minLength={3}
                maxLength={500}
                required
                autoFocus
                value={reason}
                onChange={(e) => setReason(e.target.value)}
            />
            <button className="btn btn-sm btn-neutral shadow-none" disabled={report.isPending}>Send</button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
        </form>
    );
};

export default ReportButton;
