import React from 'react';
import { Link, useLocation } from 'react-router';
import { toast } from 'react-toastify';
import Button from '../../ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { useJoinAndRsvp, useRsvp, useSetRsvp } from '../../hooks/useEvents';
import { isOver } from '../../lib/eventDates';

const Status = ({ children }) => <p className="font-semibold text-center">{children}</p>;

// The one place that decides what a visitor can do about an event.
const RsvpPanel = ({ event }) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    const rsvp = useRsvp(event._id);
    const setRsvp = useSetRsvp(event._id);
    const joinAndRsvp = useJoinAndRsvp(event._id, event.groupId);

    if (event.status === 'cancelled') return <Status>This event was cancelled</Status>;
    if (isOver(event)) return <Status>This event is over</Status>;
    if (loading || (user && rsvp.isPending)) return <Status>Checking your reply...</Status>;
    if (rsvp.error) return <Status>{rsvp.error.message}</Status>;

    const full = event.goingCount >= event.capacity;

    if (!user) {
        return (
            <Link to="/login" state={{ from: location }} className="btn btn-primary btn-lg w-full">
                {full ? 'Sign in to join the waiting list' : 'Sign in to RSVP'}
            </Link>
        );
    }

    const { status, role } = rsvp.data;
    const report = (message) => ({
        onSuccess: (data) => toast.success(data?.status === 'waitlisted' ? "You're on the waiting list" : message),
        onError: (err) => toast.error(err.message),
    });
    const change = (going, message) => setRsvp.mutate(going, report(message));

    if (status) {
        return (
            <div className="flex flex-col items-center gap-3 w-full">
                <Status>{status === 'going' ? "You're going" : "You're on the waiting list"}</Status>
                <Button variant="outline" className="w-full" disabled={setRsvp.isPending} onClick={() => change(false, 'Your reply was removed')}>
                    {status === 'going' ? "Can't make it" : 'Leave waiting list'}
                </Button>
            </div>
        );
    }

    if (!role) {
        return (
            <div className="flex flex-col gap-2 w-full">
                <Button
                    size="lg"
                    className="w-full"
                    disabled={joinAndRsvp.isPending}
                    onClick={() => joinAndRsvp.mutate(undefined, report(`You joined ${event.groupName} and you're going`))}
                >
                    {full ? 'Join group and waiting list' : 'Join group and RSVP'}
                </Button>
                <p className="text-sm text-base-content/70 text-center">
                    Events are for members, so you&apos;ll also join{' '}
                    <Link to={`/groups/${event.groupId}`} className="link">{event.groupName}</Link>.
                </p>
            </div>
        );
    }

    return (
        <Button size="lg" className="w-full" disabled={setRsvp.isPending} onClick={() => change(true, "You're going")}>
            {full ? 'Join waiting list' : "I'm going"}
        </Button>
    );
};

export default RsvpPanel;
