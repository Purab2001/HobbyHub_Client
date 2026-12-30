import React from 'react';
import { Link, useLocation } from 'react-router';
import { toast } from 'react-toastify';
import Button from '../../ui/Button';
import showAlert from '../../ui/Alert';
import { useAuth } from '../../hooks/useAuth';
import { useJoinGroup, useLeaveGroup, useMembership } from '../../hooks/useMembership';
import { isPastDay } from '../../lib/dates';

const Status = ({ children }) => <p className="font-semibold text-center">{children}</p>;

// The one place that decides what a visitor can do with a group.
const JoinPanel = ({ group }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    const membership = useMembership(group._id);
    const join = useJoinGroup(group._id);
    const leave = useLeaveGroup(group._id);

    if (loading || (user && membership.isPending)) return <Status>Checking membership...</Status>;
    if (membership.error) return <Status>{membership.error.message}</Status>;

    const role = user ? membership.data.role : null;

    if (role === 'owner') return <Status>You own this group</Status>;

    if (role) {
        const handleLeave = () =>
            showAlert({
                title: 'Leave group',
                text: `Leave "${group.groupName}"?`,
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Leave',
                onConfirm: () =>
                    leave.mutate(undefined, {
                        onSuccess: () => toast.info(`You left ${group.groupName}`),
                        onError: (err) => toast.error(err.message),
                    }),
            });
        return (
            <div className="flex flex-col items-center gap-3">
                <Status>{role === 'moderator' ? "You're a moderator" : "You're a member"}</Status>
                <Button variant="outline" onClick={handleLeave} disabled={leave.isPending}>Leave Group</Button>
            </div>
        );
    }

    if (isPastDay(group.startDate)) return <Status>This group is no longer active</Status>;
    if (group.memberCount >= group.maxMembers) return <Status>This group is full</Status>;

    if (!user) {
        return (
            <Link to="/login" state={{ from: location }} className="btn btn-neutral btn-lg shadow-none">
                Sign in to join
            </Link>
        );
    }

    const handleJoin = () =>
        join.mutate(undefined, {
            onSuccess: () => toast.success(`You joined ${group.groupName}`),
            onError: (err) => toast.error(err.message),
        });

    return (
        <Button size="lg" onClick={handleJoin} disabled={join.isPending}>
            {join.isPending ? 'Joining...' : 'Join Group'}
        </Button>
    );
};

export default JoinPanel;
