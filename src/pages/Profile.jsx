import React from 'react';
import { Link, useParams } from 'react-router';
import EmptyState from '../ui/EmptyState';
import ErrorMessage from '../ui/ErrorMessage';
import LoadingSpinner from '../ui/LoadingSpinner';
import SectionHeading from '../ui/SectionHeading';
import Avatar from '../components/Avatar';
import GroupCard from '../components/groups/GroupCard';
import { useProfile } from '../hooks/useProfile';
import { useAuth } from '../hooks/useAuth';
import { useTitle } from '../hooks/useTitle';

const Profile = () => {
    const { uid } = useParams();
    const { user } = useAuth();
    const { data: person, isPending, error, refetch } = useProfile(uid);
    useTitle(person?.name);

    if (isPending) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} onRetry={error.status === 404 ? undefined : refetch} />;

    return (
        <section className="min-h-[calc(100vh-65px)] max-w-6xl mx-auto px-4 lg:px-12 py-10">
            <div className="flex flex-wrap items-start gap-6 mb-12">
                <Avatar name={person.name} photo={person.photo} size="w-24 h-24 md:w-32 md:h-32 text-4xl shrink-0" />
                <div className="grow basis-64 min-w-0">
                    <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight break-words">{person.name}</h1>
                    {person.city && <p className="text-lg text-base-content/70 mt-1">{person.city}</p>}
                    {person.bio && <p className="mt-4 max-w-2xl whitespace-pre-line">{person.bio}</p>}
                    {person.interests.length > 0 && (
                        <ul className="flex flex-wrap gap-2 mt-4" aria-label="Interests">
                            {person.interests.map((interest) => (
                                <li key={interest} className="badge badge-soft badge-primary">{interest}</li>
                            ))}
                        </ul>
                    )}
                </div>
                {user?.uid === person.uid && (
                    <Link to="/dashboard/update-profile" className="btn btn-outline">Edit profile</Link>
                )}
            </div>

            <SectionHeading title="Groups" />
            {person.groups.length === 0 ? (
                <EmptyState text="No groups yet." />
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {person.groups.map((group) => <GroupCard key={group._id} group={group} />)}
                </div>
            )}
        </section>
    );
};

export default Profile;
