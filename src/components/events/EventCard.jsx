import React from 'react';
import { Link } from 'react-router';
import { FaCalendarAlt, FaUsers } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';
import HobbyCard from '../../assets/HobbyCard.jpg';
import { eventDay, eventTime } from '../../lib/eventDates';

const EventCard = ({ event }) => (
    <article className="bg-base-100 rounded-lg shadow-md overflow-hidden flex flex-col">
        <img src={event.imageUrl || HobbyCard} alt="" loading="lazy" className="w-full h-40 object-cover" />
        <div className="p-4 flex flex-col gap-2 flex-1">
            <div className="flex flex-wrap gap-2">
                <span className="badge badge-sm">{event.category}</span>
                {event.status === 'cancelled' && <span className="badge badge-sm badge-error">Cancelled</span>}
                {event.rsvp === 'waitlisted' && <span className="badge badge-sm badge-warning">Waiting list</span>}
            </div>
            <h3 className="font-bold text-lg">
                <Link to={`/events/${event._id}`} className="hover:underline">{event.title}</Link>
            </h3>
            <p className="text-sm opacity-70">{event.groupName}</p>
            <p className="text-sm flex items-start gap-2">
                <FaCalendarAlt className="mt-1 shrink-0" /> <span>{eventDay(event)}<br />{eventTime(event)}</span>
            </p>
            <p className="text-sm flex items-start gap-2">
                <MdLocationOn className="mt-1 shrink-0" />
                <span>{event.venue}{event.distanceKm != null && ` · ${event.distanceKm} km away`}</span>
            </p>
            <p className="text-sm flex items-center gap-2 mt-auto">
                <FaUsers className="shrink-0" /> {event.goingCount} of {event.capacity} going
            </p>
        </div>
    </article>
);

export default EventCard;
