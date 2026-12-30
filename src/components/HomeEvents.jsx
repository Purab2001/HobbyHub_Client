import React, { lazy, Suspense, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { FaSearch } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';
import ErrorMessage from '../ui/ErrorMessage';
import Agenda from './events/Agenda';
import { useEvents } from '../hooks/useEvents';
import { useGroups } from '../hooks/useGroups';
import { CATEGORIES } from '../constants/categories';
import { dayFromNow } from '../lib/dates';

const EventMap = lazy(() => import('./events/EventMap'));

const PERIODS = [['', 'Any date'], ['0', 'Today'], ['7', 'Next 7 days'], ['30', 'Next 30 days']];

// What's on: a group search, the next events by day, and the newest groups.
const HomeEvents = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [period, setPeriod] = useState('');
    const events = useEvents({
        category,
        ...(period && { from: dayFromNow(0), to: dayFromNow(Number(period)) }),
        limit: 6,
    });
    const groups = useGroups({ limit: 4 });
    const items = events.data?.items || [];
    const onMap = items.filter((event) => event.coordinates);

    const submit = (e) => {
        e.preventDefault();
        navigate(search.trim() ? `/groups?${new URLSearchParams({ search: search.trim() })}` : '/groups');
    };

    return (
        <section className="px-4 lg:px-12 py-10">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-5">What&apos;s on</h2>

            <div className="flex flex-wrap gap-2 mb-4">
                <form onSubmit={submit} className="flex grow gap-2 min-w-72" role="search">
                    <label className="input input-lg grow">
                        <FaSearch aria-hidden="true" />
                        <input
                            type="search"
                            aria-label="Search groups"
                            placeholder="Search groups"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </label>
                    <button className="btn btn-lg btn-neutral">Search</button>
                </form>
                <select className="select select-lg w-44" aria-label="Date" value={period} onChange={(e) => setPeriod(e.target.value)}>
                    {PERIODS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
                <Link to="/events" state={{ nearMe: true }} className="btn btn-lg">
                    <MdLocationOn aria-hidden="true" /> Near me
                </Link>
            </div>

            <div role="tablist" className="tabs tabs-border flex-nowrap overflow-x-auto mb-4">
                {['', ...CATEGORIES].map((option) => (
                    <button
                        key={option}
                        role="tab"
                        aria-selected={category === option}
                        className={`tab whitespace-nowrap ${category === option ? 'tab-active font-semibold' : 'text-base-content/70'}`}
                        onClick={() => setCategory(option)}
                    >
                        {option || 'All'}
                    </button>
                ))}
            </div>

            <div className="grid lg:grid-cols-[minmax(0,1fr)_20rem] gap-12">
                <div>
                    {events.isPending ? (
                        <div className="flex flex-col gap-4" aria-label="Loading events">
                            {[1, 2, 3].map((n) => <div key={n} className="skeleton h-20" />)}
                        </div>
                    ) : events.error ? (
                        <ErrorMessage error={events.error} onRetry={events.refetch} />
                    ) : items.length === 0 ? (
                        <p className="py-10 text-base-content/70">
                            Nothing planned here yet. <Link to="/groups" className="link">Find a group</Link> and start something.
                        </p>
                    ) : (
                        <>
                            <Agenda events={items} />
                            <Link to="/events" className="btn btn-ghost mt-4">See all events</Link>
                        </>
                    )}
                </div>

                <aside className="flex flex-col gap-8">
                    {onMap.length > 0 && (
                        <Suspense fallback={<div className="skeleton aspect-square" />}>
                            <EventMap events={onMap} className="aspect-square" />
                        </Suspense>
                    )}
                    {groups.data?.items.length > 0 && (
                        <div>
                            <h3 className="border-b-2 border-base-content pb-3 text-sm font-bold">Newest groups</h3>
                            <ul>
                                {groups.data.items.map((group) => (
                                    <li key={group._id} className="border-b border-base-300">
                                        <Link to={`/groups/${group._id}`} className="flex justify-between gap-3 py-4 hover:underline">
                                            <span className="font-semibold">{group.groupName}</span>
                                            <span className="text-base-content/70 text-right">{group.location}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </aside>
            </div>
        </section>
    );
};

export default HomeEvents;
