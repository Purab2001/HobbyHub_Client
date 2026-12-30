import React from 'react';
import { Link } from 'react-router';
import ErrorMessage from '../ui/ErrorMessage';
import SectionHeading from '../ui/SectionHeading';
import GroupCard from './groups/GroupCard';
import { useGroups } from '../hooks/useGroups';

const FeaturedGroups = () => {
    const { data, isPending, error, refetch } = useGroups({ limit: 6 });

    return (
        <section className="bg-base-200 px-4 lg:px-12 py-14">
            <SectionHeading title="Featured hobby groups" note="The newest groups on HobbyHub" />
            {isPending ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="Loading groups">
                    {[1, 2, 3].map((n) => <div key={n} className="skeleton h-80" />)}
                </div>
            ) : error ? (
                <ErrorMessage error={error} onRetry={refetch} />
            ) : data.items.length === 0 ? (
                <p className="py-10 text-center text-base-content/70">No groups yet.</p>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {data.items.map((group) => <GroupCard key={group._id} group={group} />)}
                </div>
            )}
            <div className="text-center mt-8">
                <Link to="/groups" className="btn btn-outline btn-primary">View all groups</Link>
            </div>
        </section>
    );
};

export default FeaturedGroups;
