import React from 'react';
import { Link } from 'react-router';
import { agendaDay, clockTime, groupByDay } from '../../lib/eventDates';

const spots = (event) => {
    const left = event.capacity - event.goingCount;
    if (left <= 0) return 'Full';
    if (left <= 3) return `${left} ${left === 1 ? 'spot' : 'spots'} left`;
    return `${event.goingCount} going`;
};

const action = (event) => {
    if (event.status === 'cancelled' || event.rsvp || new Date(event.endsAt) <= new Date()) return 'View';
    return event.goingCount >= event.capacity ? 'Join waitlist' : 'RSVP';
};

// Events listed under the day they happen. Pass showGroup={false} on a group's own page.
const Agenda = ({ events, showGroup = true }) =>
    groupByDay(events).map(([day, items]) => (
        <section key={day}>
            <h3 className="border-b-2 border-base-content py-3 text-sm font-bold">{agendaDay(items[0])}</h3>
            <ul>
                {items.map((event) => (
                    <li key={event._id} className="flex items-center gap-3 sm:gap-5 border-b border-base-300 py-4">
                        <div className="w-12 sm:w-16 shrink-0 sm:text-xl font-bold tabular-nums">{clockTime(event)}</div>
                        <div className="min-w-0 flex-1">
                            <h4 className="font-bold sm:text-lg">
                                <Link to={`/events/${event._id}`} className="hover:underline">{event.title}</Link>
                            </h4>
                            <p className="text-sm text-base-content/70">
                                {showGroup && `${event.groupName} · `}{event.venue}
                                {event.distanceKm != null && ` · ${event.distanceKm} km away`}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-1 empty:hidden">
                                {event.status === 'cancelled' && <span className="badge badge-sm badge-error">Cancelled</span>}
                                {event.rsvp === 'going' && <span className="badge badge-sm badge-soft badge-primary">Going</span>}
                                {event.rsvp === 'waitlisted' && <span className="badge badge-sm badge-warning">Waiting list</span>}
                            </div>
                            <p className="text-sm text-base-content/70 sm:hidden">{spots(event)}</p>
                        </div>
                        <span className="text-sm text-base-content/70 max-sm:hidden">{spots(event)}</span>
                        <Link
                            to={`/events/${event._id}`}
                            className="btn btn-outline btn-primary"
                            aria-label={`${action(event)}: ${event.title}`}
                        >
                            {action(event)}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    ));

export default Agenda;
