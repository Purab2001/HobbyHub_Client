import React from 'react';
import { Link } from 'react-router';
import EmptyState from '../../ui/EmptyState';
import ErrorMessage from '../../ui/ErrorMessage';
import LoadingSpinner from '../../ui/LoadingSpinner';
import PageHeading from '../../ui/PageHeading';
import SectionHeading from '../../ui/SectionHeading';
import Agenda from '../../components/events/Agenda';
import { useAuth } from '../../hooks/useAuth';
import { useMyEvents } from '../../hooks/useEvents';
import { useMyGroups } from '../../hooks/useGroups';
import { useTitle } from '../../hooks/useTitle';

const DashboardHome = () => {
    useTitle('Dashboard');
    const { user } = useAuth();
    const { data, isPending, error, refetch } = useMyGroups();
    const events = useMyEvents();

    if (isPending) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} onRetry={refetch} />;

    const owned = data.items.filter((group) => group.role === 'owner');
    const stats = [
        ['Groups you own', owned.length],
        ['Groups joined', data.items.length - owned.length],
        ['Members in your groups', owned.reduce((sum, group) => sum + group.memberCount, 0)],
    ];
    // The server sends the most recent first.
    const recentGroups = data.items.slice(0, 5);

    return (
        <>
            <PageHeading title={user.displayName ? `Hello, ${user.displayName}` : 'Overview'} note="Your groups and what is coming up." />

            <div className="stats stats-vertical sm:stats-horizontal border border-base-300 w-full mb-12">
                {stats.map(([title, value]) => (
                    <div key={title} className="stat">
                        <div className="stat-title">{title}</div>
                        <div className="stat-value">{value}</div>
                    </div>
                ))}
            </div>

            <section className="mb-12">
                <SectionHeading title="Your upcoming events" />
                {events.isPending ? (
                    <p className="text-base-content/70">Loading events...</p>
                ) : events.error ? (
                    <ErrorMessage error={events.error} onRetry={events.refetch} />
                ) : events.data.items.length === 0 ? (
                    <EmptyState text="Nothing planned yet.">
                        <Link to="/events" className="btn btn-outline">Find an event</Link>
                    </EmptyState>
                ) : (
                    <Agenda events={events.data.items.slice(0, 6)} />
                )}
            </section>

            <section>
                <SectionHeading title="Recent activity" />
                {recentGroups.length === 0 ? (
                    <EmptyState text="You haven't joined any groups yet.">
                        <Link to="/groups" className="btn btn-outline">Find a group</Link>
                    </EmptyState>
                ) : (
                    <ul>
                        {recentGroups.map((group) => (
                            <li key={group._id} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-base-300 py-3">
                                <span>
                                    {group.role === 'owner' ? 'You own ' : 'You joined '}
                                    <Link to={`/groups/${group._id}`} className="font-semibold hover:underline">{group.groupName}</Link>
                                </span>
                                <span className="text-sm text-base-content/70">{new Date(group.joinedAt).toLocaleDateString()}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </>
    );
};

export default DashboardHome;
