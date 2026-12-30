import React, { lazy, Suspense, useState } from 'react';
import { Link, useParams } from 'react-router';
import { toast } from 'react-toastify';
import { FaCalendarAlt, FaUsers } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';
import LoadingSpinner from '../ui/LoadingSpinner';
import SectionHeading from '../ui/SectionHeading';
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
import { useTitle } from '../hooks/useTitle';

const EventMap = lazy(() => import('../components/events/EventMap'));

const Fact = ({ icon, title, children }) => (
    <div className="flex gap-3">
        <span className="mt-1 shrink-0" aria-hidden="true">{icon}</span>
        <div className="grow">
            <p className="font-bold">{title}</p>
            {children}
        </div>
    </div>
);

const Attendees = ({ eventId }) => {
    const { data } = useAttendees(eventId);
    if (!data) return null;
    if (!data.items.length) return <p className="text-base-content/70">No replies yet.</p>;
    return (
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {data.items.map((person) => (
                <li key={person.uid}>
                    <Link to={`/u/${person.uid}`} className="flex items-center gap-2">
                        <Avatar name={person.name} photo={person.photo} />
                        <span>{person.name}</span>
                        {person.status === 'waitlisted' && <span className="badge badge-sm badge-warning">Waiting</span>}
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
    useTitle(event?.title);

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

    const left = Math.max(0, event.capacity - event.goingCount);

    return (
        <section className="min-h-[calc(100vh-65px)] px-4 lg:px-12 py-6">
            <div className="max-w-6xl mx-auto">
                <nav className="breadcrumbs text-sm" aria-label="Breadcrumb">
                    <ul>
                        <li><Link to="/events">Events</Link></li>
                        <li><Link to={`/groups/${event.groupId}?tab=events`}>{event.groupName}</Link></li>
                        <li>{event.title}</li>
                    </ul>
                </nav>

                <div className="grid lg:grid-cols-[minmax(0,1fr)_24rem] lg:grid-rows-[auto_1fr] gap-x-10 gap-y-8 mt-4">
                    <div>
                        <div className="flex flex-wrap gap-2">
                            <span className="badge badge-soft badge-primary">{event.category}</span>
                            {event.status === 'cancelled' && <span className="badge badge-error">Cancelled</span>}
                        </div>
                        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight my-3 break-words">{event.title}</h1>
                        {event.description && (
                            <p className="text-lg text-base-content/80 whitespace-pre-line max-w-2xl">{event.description}</p>
                        )}
                    </div>

                    {/* Comes right after the title on phones, so replying needs no scrolling. */}
                    <aside className="lg:col-start-2 lg:row-start-1 lg:row-span-2">
                        <div className="card card-border lg:sticky lg:top-24">
                            <div className="card-body gap-4">
                                <Fact icon={<FaCalendarAlt />} title={eventDay(event)}>
                                    <p className="text-base-content/70">{eventTime(event)}</p>
                                </Fact>
                                <Fact icon={<MdLocationOn />} title={event.venue} />
                                <Fact icon={<FaUsers />} title={left ? `${left} ${left === 1 ? 'place' : 'places'} left` : 'No places left'}>
                                    <progress
                                        className="progress progress-primary w-full"
                                        value={event.goingCount}
                                        max={event.capacity}
                                        aria-label="Places filled"
                                    />
                                    <p className="text-base-content/70">{event.goingCount} of {event.capacity} going</p>
                                </Fact>

                                <RsvpPanel event={event} />
                                {open && <Button variant="outline" onClick={() => downloadIcs(event)}>Add to calendar</Button>}

                                <div className="divider my-0" />
                                <div className="flex flex-wrap items-center gap-2">
                                    {canManage && open && (
                                        <>
                                            <Button variant="outline" size="sm" onClick={() => setEditing(!editing)}>Edit</Button>
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline btn-error"
                                                onClick={confirmCancel}
                                                disabled={cancel.isPending}
                                            >
                                                Cancel event
                                            </button>
                                        </>
                                    )}
                                    <div className="ml-auto"><ReportButton targetType="event" targetId={event._id} /></div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    <div className="flex flex-col gap-8 min-w-0">
                        {editing && (
                            <div>
                                <SectionHeading title="Edit event" />
                                <EventForm event={event} submitLabel="Save changes" onSubmit={save} onCancel={() => setEditing(false)} />
                            </div>
                        )}

                        {event.coordinates && (
                            <Suspense fallback={<div className="skeleton h-72" />}>
                                <EventMap events={[event]} className="h-72" />
                            </Suspense>
                        )}

                        <div>
                            <SectionHeading title="Who's coming" />
                            <Attendees eventId={event._id} />
                        </div>

                        {role && (
                            <div>
                                <SectionHeading title="Event chat" note="Visible to group members" />
                                <Chat type="event" id={event._id} canModerate={canManage} />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventDetails;
