import React from 'react';
import { Link } from 'react-router';
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { eventDay } from '../../lib/eventDates';

// Shows the events whose address could be found. Loaded only when a map is shown.
const EventMap = ({ events, className = 'h-96' }) => {
    const placed = events.filter((event) => event.coordinates);
    if (!placed.length) return <p className="text-center py-8 opacity-70">None of these events can be placed on a map.</p>;

    const points = placed.map(({ coordinates: [lng, lat] }) => [lat, lng]);
    const view = points.length === 1 ? { center: points[0], zoom: 14 } : { bounds: points, boundsOptions: { padding: [40, 40] } };

    return (
        <MapContainer {...view} key={points.join()} scrollWheelZoom={false} className={`w-full rounded-lg z-0 ${className}`}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {placed.map((event, index) => (
                <CircleMarker key={event._id} center={points[index]} radius={10}>
                    <Popup>
                        <Link to={`/events/${event._id}`}>{event.title}</Link>
                        <br />
                        {eventDay(event)}
                    </Popup>
                </CircleMarker>
            ))}
        </MapContainer>
    );
};

export default EventMap;
