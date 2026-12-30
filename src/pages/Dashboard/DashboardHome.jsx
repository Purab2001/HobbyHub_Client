import React from 'react';
import { FaPlus, FaLayerGroup, FaUsers } from 'react-icons/fa';
import LoadingSpinner from '../../ui/LoadingSpinner';
import ErrorMessage from '../../ui/ErrorMessage';
import { useMyGroups } from '../../hooks/useGroups';
import { useMyEvents } from '../../hooks/useEvents';
import EventCard from '../../components/events/EventCard';
import { Link } from 'react-router';

const DashboardHome = () => {
    const { data, isPending, error, refetch } = useMyGroups();
    const events = useMyEvents().data?.items || [];

    if (isPending) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} onRetry={refetch} />;

    const owned = data.items.filter((group) => group.role === 'owner');
    const joined = data.items.filter((group) => group.role !== 'owner');
    const peopleInOwned = owned.reduce((sum, group) => sum + group.memberCount, 0);
    // The server sends the most recent first.
    const recentGroups = data.items.slice(0, 5);

    const stats = [
        { title: 'Groups You Own', value: owned.length, icon: <FaPlus /> },
        { title: 'Groups Joined', value: joined.length, icon: <FaLayerGroup /> },
        { title: 'Members in Your Groups', value: peopleInOwned, icon: <FaUsers /> },
    ];

    return (
        <div className="p-6 md:p-10">
            <h1 className="text-2xl font-bold mb-6">Dashboard Home</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {stats.map((stat) => (
                    <div key={stat.title} className="bg-base-100 rounded-lg shadow p-6 flex flex-col items-center">
                        <div className="text-3xl mb-2 text-primary">{stat.icon}</div>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-base opacity-80">{stat.title}</div>
                    </div>
                ))}
            </div>
            <div className="mb-10">
                <h2 className="text-xl font-semibold mb-4">Your Upcoming Events</h2>
                {events.length === 0 ? (
                    <div className="opacity-60">Nothing planned. <Link to="/events" className="link">Find an event</Link></div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                        {events.slice(0, 6).map((event) => <EventCard key={event._id} event={event} />)}
                    </div>
                )}
            </div>
            <div>
                <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
                {recentGroups.length === 0 ? (
                    <div className="opacity-60">No recent activity.</div>
                ) : (
                    <ul className="space-y-3">
                        {recentGroups.map((group) => (
                            <li key={group._id} className="bg-base-100 rounded shadow p-4 flex items-center">
                                <span className="mr-3 text-lg text-primary"><FaPlus /></span>
                                <span>
                                    <span className="font-medium">{group.role === 'owner' ? 'Your group' : 'Joined'}</span> — <Link to={`/groups/${group._id}`} className="link">{group.groupName}</Link>
                                    <span className="ml-2 text-xs opacity-70">
                                        {new Date(group.joinedAt).toLocaleDateString()}
                                    </span>
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default DashboardHome;