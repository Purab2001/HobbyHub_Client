import React from 'react';
import { Link, useParams } from 'react-router';
import LoadingSpinner from '../ui/LoadingSpinner';
import ErrorMessage from '../ui/ErrorMessage';
import Avatar from '../components/Avatar';
import GroupCard from '../components/groups/GroupCard';
import { useProfile } from '../hooks/useProfile';
import { useAuth } from '../hooks/useAuth';

const Profile = () => {
    const { uid } = useParams();
    const { user } = useAuth();
    const { data: person, isPending, error, refetch } = useProfile(uid);

    if (isPending) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} onRetry={error.status === 404 ? undefined : refetch} />;

    return (
        <section className="bg-base-200 min-h-[calc(100vh-65px)] px-6 py-16">
            <div className="max-w-4xl mx-auto">
                <div className="bg-base-100 rounded-lg shadow-md p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
                    <Avatar name={person.name} photo={person.photo} size="w-24 h-24 text-3xl" />
                    <div className="flex-1">
                        <h1 className="text-2xl font-bold">{person.name}</h1>
                        {person.city && <p className="opacity-70">{person.city}</p>}
                        {person.bio && <p className="mt-3 whitespace-pre-line">{person.bio}</p>}
                        <ul className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
                            {person.interests.map((interest) => (
                                <li key={interest} className="badge">{interest}</li>
                            ))}
                        </ul>
                    </div>
                    {user?.uid === person.uid && (
                        <Link to="/dashboard/update-profile" className="btn btn-sm btn-outline shadow-none">Edit profile</Link>
                    )}
                </div>

                <h2 className="text-xl font-semibold mt-10 mb-4">Groups</h2>
                {person.groups.length === 0 ? (
                    <p className="opacity-70">No groups yet.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {person.groups.map((group) => <GroupCard key={group._id} group={group} />)}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Profile;
