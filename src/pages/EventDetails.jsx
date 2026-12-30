import React, { lazy, Suspense, useState } from 'react';
import { Link, useParams } from 'react-router';
import { toast } from 'react-toastify';
import { FaCalendarAlt, FaUsers } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';
import LoadingSpinner from '../ui/LoadingSpinner';
import ErrorMessage from '../ui/ErrorMessage';
import Button from '../ui/Button';
import showAlert from '../ui/Alert';
import Avatar from '../components/Avatar';
import Chat from '../components/Chat';
import ReportButton from '../components/ReportButton';
import EventForm from '../components/events/EventForm';
import RsvpPanel from '../components/events/RsvpPanel';
import { useAttendees, useCancelEvent, useEvent, useRsvp, useUpdateEvent } from '../hooks/useEvents';
import { eventDay, eventTime, isOver } from '../lib/eventDates';
import { downloadIcs } from '../lib/ics';

const EventMap = lazy(() => import('../components/events/EventMap'));

const Card = ({ title, children }) => (
    <div className="bg-base-100 rounded-lg shadow-md p-6">
        {title && <h2 className="text-xl font-semibold mb-4">{title}</h2>}
        {children}
    </div>
);

const Attendees = ({ eventId }) => {
    const { data } = useAttendees(eventId);
    if (!data) return null;
    if (!data.items.length) return <p className="opacity-70">No replies yet.</p>;
    return (
        <ul className="flex flex-wrap gap-4">
            {data.items.map((person) => (
                <li key={person.uid}>
                    <Link to={`/u/${person.uid}`} className="flex items-center gap-2">
                        <Avatar name={person.name} photo={person.photo} />
                        <span>{person.name}</span>
                        {person.status === 'waitlisted' && <span className="badge badge-sm">Waiting</span>}
                    </Link>
                </li>
            ))}
        </ul>
    );
};

const EventDetails = () => {
    const { id } = useParams();
    const { data: event, isPending, error, refetch } = useEvent(id);
    const role = useRsvp(id).data?.role;
    const update = useUpdateEvent(id);
    const cancel = useCancelEvent(id);
    const [editing, setEditing] = useState(false);

    if (isPending) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} onRetry={error.status === 404 ? undefined : refetch} />;

    const canManage = role === 'owner' || role === 'moderator';
    const open = event.status === 'scheduled' && !isOver(event);

    const confirmCancel = () =>
        showAlert({
            title: 'Cancel event',
            text: `Cancel "${event.title}"? Everyone who replied will be told. This can't be undone.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Cancel event',
            cancelButtonText: 'Keep it',
            onConfirm: () =>
                cancel.mutate(undefined, {
                    onSuccess: () => toast.info('The event was cancelled'),
                    onError: (err) => toast.error(err.message),
                }),
        });

    const save = async (values) => {
        await update.mutateAsync(values);
        toast.success('Event updated');
        setEditing(false);
    };

    return (
        <section className="bg-base-200 min-h-[calc(100vh-65px)]">
            <div className="container mx-auto px-6 py-12 max-w-4xl space-y-6">
                <Card>
                    <Link to={`/groups/${event.groupId}?tab=events`} className="link text-sm">{event.groupName}</Link>
                    <h1 className="text-2xl md:text-3xl font-bold my-2">{event.title}</h1>
                    {event.status === 'cancelled' && <p className="badge badge-error mb-2">Cancelled</p>}
                    <p className="flex items-start gap-2 mt-2">
                        <FaCalendarAlt className="mt-1 shrink-0" /> <span>{eventDay(event)}, {eventTime(event)}</span>
                    </p>
                    <p className="flex items-start gap-2 mt-2">
                        <MdLocationOn className="mt-1 shrink-0" /> <span>{event.venue}</span>
                    </p>
                    <p className="flex items-center gap-2 mt-2">
                        <FaUsers className="shrink-0" /> {event.goingCount} of {event.capacity} going
                    </p>
                    {event.description && <p className="whitespace-pre-line mt-4 text-base-content/80">{event.description}</p>}

                    <div className="flex flex-wrap justify-center gap-3 mt-6 border-t border-base-300 pt-6">
                        <RsvpPanel event={event} />
                    </div>
                    <div className="flex flex-wrap items-center gap-3 mt-4">
                        {open && <Button variant="outline" size="sm" onClick={() => downloadIcs(event)}>Add to calendar</Button>}
                        {canManage && open && (
                            <>
                                <Button variant="outline" size="sm" onClick={() => setEditing(!editing)}>Edit</Button>
                                <Button variant="outline" size="sm" onClick={confirmCancel} disabled={cancel.isPending}>Cancel event</Button>
                            </>
                        )}
                        <div className="ml-auto"><ReportButton targetType="event" targetId={event._id} /></div>
                    </div>
                </Card>

                {editing && (
                    <Card title="Edit event">
                        <EventForm event={event} submitLabel="Save changes" onSubmit={save} onCancel={() => setEditing(false)} />
                    </Card>
                )}

                {event.coordinates && (
                    <Suspense fallback={<LoadingSpinner />}>
                        <EventMap events={[event]} className="h-64" />
                    </Suspense>
                )}

                <Card title="Who's coming"><Attendees eventId={event._id} /></Card>

                {role && (
                    <Card title="Event chat">
                        <Chat type="event" id={event._id} canModerate={canManage} />
                    </Card>
                )}
            </div>
        </section>
    );
};

export default EventDetails;
