import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import Button from '../../ui/Button';
import ErrorMessage from '../../ui/ErrorMessage';
import EventCard from './EventCard';
import EventForm from './EventForm';
import { useCreateEvent, useGroupEvents } from '../../hooks/useEvents';
import { useMembership } from '../../hooks/useMembership';

const GroupEvents = ({ groupId }) => {
    const [when, setWhen] = useState('upcoming');
    const [creating, setCreating] = useState(false);
    const { data, isPending, error, refetch } = useGroupEvents(groupId, when);
    const role = useMembership(groupId).data?.role;
    const create = useCreateEvent(groupId);
    const navigate = useNavigate();

    const save = async (values) => {
        const event = await create.mutateAsync(values);
        toast.success('Event created');
        navigate(`/events/${event._id}`);
    };

    if (creating) return <EventForm submitLabel="Create event" onSubmit={save} onCancel={() => setCreating(false)} />;

    return (
        <>
            <div className="flex flex-wrap justify-between gap-3 mb-4">
                <div className="join">
                    {['upcoming', 'past'].map((option) => (
                        <button
                            key={option}
                            className={`btn btn-sm join-item shadow-none capitalize ${when === option ? 'btn-neutral' : ''}`}
                            aria-pressed={when === option}
                            onClick={() => setWhen(option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>
                {(role === 'owner' || role === 'moderator') && (
                    <Button size="sm" onClick={() => setCreating(true)}>New event</Button>
                )}
            </div>
            {isPending ? (
                <p className="text-center py-8">Loading events...</p>
            ) : error ? (
                <ErrorMessage error={error} onRetry={refetch} />
            ) : data.items.length === 0 ? (
                <p className="text-center py-8 opacity-70">No {when} events.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {data.items.map((event) => <EventCard key={event._id} event={event} />)}
                </div>
            )}
        </>
    );
};

export default GroupEvents;
