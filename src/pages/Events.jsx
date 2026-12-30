import React, { lazy, Suspense, useState } from 'react';
import { useSearchParams } from 'react-router';
import { toast } from 'react-toastify';
import LoadingSpinner from '../ui/LoadingSpinner';
import ErrorMessage from '../ui/ErrorMessage';
import Button from '../ui/Button';
import EventCard from '../components/events/EventCard';
import Pagination from '../components/groups/Pagination';
import { useEvents } from '../hooks/useEvents';
import { CATEGORIES } from '../constants/categories';

const EventMap = lazy(() => import('../components/events/EventMap'));

const Events = () => {
    const [params, setParams] = useSearchParams();
    // The visitor's position stays in memory only, never in the address bar.
    const [near, setNear] = useState(null);
    const [radius, setRadius] = useState(25);
    const [locating, setLocating] = useState(false);

    const filters = {
        category: params.get('category') || '',
        from: params.get('from') || '',
        to: params.get('to') || '',
        page: Number(params.get('page')) || 1,
    };
    const view = params.get('view') === 'map' ? 'map' : 'list';
    const { data, isPending, error, refetch } = useEvents({
        ...filters,
        ...(near && { ...near, radius }),
        ...(view === 'map' && { limit: 50 }),
    });

    const set = (changes) => {
        const next = new URLSearchParams(params);
        Object.entries({ page: '', ...changes }).forEach(([key, value]) =>
            value ? next.set(key, value) : next.delete(key),
        );
        setParams(next, { replace: true });
    };

    const findMe = () => {
        if (!navigator.geolocation) return toast.error("Your browser can't share a location");
        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                // About 1 km of precision is enough to find nearby events.
                setNear({ lat: coords.latitude.toFixed(2), lng: coords.longitude.toFixed(2) });
                setLocating(false);
                set({});
            },
            () => {
                setLocating(false);
                toast.error("We couldn't get your location");
            },
            { timeout: 10000 },
        );
    };

    return (
        <section className="bg-base-200 min-h-[calc(100vh-65px)]">
            <div className="container mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-6">Upcoming events</h1>

                <div className="flex flex-wrap items-end gap-3 mb-8">
                    <label className="text-sm">
                        Category
                        <select className="select block" value={filters.category} onChange={(e) => set({ category: e.target.value })}>
                            <option value="">All categories</option>
                            {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
                        </select>
                    </label>
                    <label className="text-sm">
                        From
                        <input type="date" className="input block" value={filters.from} onChange={(e) => set({ from: e.target.value })} />
                    </label>
                    <label className="text-sm">
                        To
                        <input type="date" className="input block" value={filters.to} onChange={(e) => set({ to: e.target.value })} />
                    </label>
                    {near ? (
                        <>
                            <label className="text-sm">
                                Within
                                <select className="select block" value={radius} onChange={(e) => setRadius(Number(e.target.value))}>
                                    {[5, 10, 25, 50, 100].map((km) => <option key={km} value={km}>{km} km</option>)}
                                </select>
                            </label>
                            <Button variant="outline" onClick={() => setNear(null)}>Anywhere</Button>
                        </>
                    ) : (
                        <Button variant="outline" onClick={findMe} disabled={locating}>
                            {locating ? 'Locating...' : 'Near me'}
                        </Button>
                    )}
                    <div className="join ml-auto">
                        {['list', 'map'].map((option) => (
                            <button
                                key={option}
                                className={`btn join-item shadow-none capitalize ${view === option ? 'btn-neutral' : ''}`}
                                aria-pressed={view === option}
                                onClick={() => set({ view: option === 'map' ? 'map' : '' })}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>

                {isPending ? (
                    <LoadingSpinner />
                ) : error ? (
                    <ErrorMessage error={error} onRetry={refetch} />
                ) : data.items.length === 0 ? (
                    <p className="text-center py-16 opacity-70">No upcoming events match these filters.</p>
                ) : view === 'map' ? (
                    <Suspense fallback={<LoadingSpinner />}>
                        <EventMap events={data.items} className="h-[32rem]" />
                    </Suspense>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {data.items.map((event) => <EventCard key={event._id} event={event} />)}
                        </div>
                        <Pagination page={data.page} totalPages={data.totalPages} onChange={(page) => set({ page: String(page) })} />
                    </>
                )}
            </div>
        </section>
    );
};

export default Events;
