import React, { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'react-toastify';
import showAlert from '../../ui/Alert';
import ErrorMessage from '../../ui/ErrorMessage';
import Avatar from '../Avatar';
import Pagination from './Pagination';
import { useAuth } from '../../hooks/useAuth';
import {
    useMembers,
    useMembership,
    useRemoveMember,
    useSetRole,
    useTransferOwnership,
} from '../../hooks/useMembership';

const ROLE_LABELS = { owner: 'Owner', moderator: 'Moderator' };

const MemberList = ({ groupId }) => {
    const { user } = useAuth();
    const [page, setPage] = useState(1);
    const { data, isPending, error, refetch } = useMembers(groupId, page);
    const myRole = useMembership(groupId).data?.role;
    const setRole = useSetRole(groupId);
    const remove = useRemoveMember(groupId);
    const transfer = useTransferOwnership(groupId);
    const busy = setRole.isPending || remove.isPending || transfer.isPending;

    if (isPending) return <p className="text-center py-8">Loading members...</p>;
    if (error) return <ErrorMessage error={error} onRetry={refetch} />;

    const run = (mutation, input, done) =>
        mutation.mutate(input, {
            onSuccess: () => toast.success(done),
            onError: (err) => toast.error(err.message),
        });

    const confirm = (title, text, action) =>
        showAlert({ title, text, icon: 'warning', showCancelButton: true, confirmButtonText: title, onConfirm: action });

    const actionsFor = (person) => {
        if (!user || person.uid === user.uid || person.role === 'owner') return [];
        const removal = [
            'Remove',
            () => confirm('Remove', `Remove ${person.name} from this group?`, () =>
                run(remove, person.uid, `${person.name} was removed`)),
        ];
        if (myRole === 'owner') {
            const isModerator = person.role === 'moderator';
            return [
                [
                    isModerator ? 'Remove as moderator' : 'Make moderator',
                    () => run(setRole, { uid: person.uid, role: isModerator ? 'member' : 'moderator' }, 'Role updated'),
                ],
                [
                    'Make owner',
                    () => confirm('Make owner', `${person.name} will own this group and you will become a moderator.`, () =>
                        run(transfer, person.uid, `${person.name} now owns this group`)),
                ],
                removal,
            ];
        }
        return myRole === 'moderator' && person.role === 'member' ? [removal] : [];
    };

    return (
        <>
            <ul className="divide-y divide-base-300 border-t-2 border-base-content">
                {data.items.map((person) => (
                    <li key={person.uid} className="flex flex-col sm:flex-row sm:items-center gap-3 py-4">
                        <Link to={`/u/${person.uid}`} className="flex items-center gap-3 flex-1">
                            <Avatar name={person.name} photo={person.photo} />
                            <span className="font-semibold">{person.name}</span>
                            {ROLE_LABELS[person.role] && <span className="badge badge-sm badge-ghost">{ROLE_LABELS[person.role]}</span>}
                        </Link>
                        <div className="flex flex-wrap gap-2">
                            {actionsFor(person).map(([label, onClick]) => (
                                <button
                                    key={label}
                                    className="btn btn-sm btn-outline"
                                    aria-label={`${label}: ${person.name}`}
                                    disabled={busy}
                                    onClick={onClick}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </li>
                ))}
            </ul>
            {data.items.length === 0 && <p className="text-center py-8 opacity-70">No members yet.</p>}
            <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
        </>
    );
};

export default MemberList;
