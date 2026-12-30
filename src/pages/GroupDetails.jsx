import React from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { FaCalendarAlt, FaUsers, FaUserCircle } from 'react-icons/fa';
import { BiSolidCategory } from 'react-icons/bi';
import { MdLocationOn } from 'react-icons/md';
import LoadingSpinner from '../ui/LoadingSpinner';
import ErrorMessage from '../ui/ErrorMessage';
import JoinPanel from '../components/groups/JoinPanel';
import MemberList from '../components/groups/MemberList';
import GroupEvents from '../components/events/GroupEvents';
import Chat from '../components/Chat';
import ReportButton from '../components/ReportButton';
import { useMembership } from '../hooks/useMembership';
import { useRoom } from '../hooks/useRealtime';
import HobbyCard from '../assets/HobbyCard.jpg';
import { useGroup } from '../hooks/useGroups';
import { formatDate } from '../lib/dates';

const Fact = ({ icon, label, children }) => (
    <div className="flex items-center gap-4">
        {icon}
        <div>
            <div className="font-medium">{label}</div>
            <div>{children}</div>
        </div>
    </div>
);

// Keeps the page live for members, whichever tab is open.
const LiveRoom = ({ groupId }) => {
    useRoom('group', groupId);
    return null;
};

const GroupDetails = () => {
    const { id } = useParams();
    const [params, setParams] = useSearchParams();
    const { data: group, isPending, error, refetch } = useGroup(id);
    const role = useMembership(id).data?.role;

    if (isPending) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} onRetry={error.status === 404 ? undefined : refetch} />;

    const tabs = [
        ['about', 'About'],
        ['events', 'Events'],
        ['members', `Members (${group.memberCount})`],
        ['discussion', 'Discussion'],
    ];
    const tab = tabs.find(([key]) => key === params.get('tab'))?.[0] || 'about';

    return (
        <section className="bg-base-200 min-h-[calc(100vh-65px)]">
            <div className="container mx-auto px-6 py-16">
                <div className="max-w-4xl mx-auto bg-base-100 rounded-lg overflow-hidden shadow-md">
                    <img src={group.imageUrl || HobbyCard} alt="" className="w-full h-64 object-cover" />

                    <div className="p-6">
                        <h1 className="text-2xl md:text-3xl font-bold mb-3">{group.groupName}</h1>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm opacity-70">
                            <span className="flex items-center gap-2"><BiSolidCategory /> {group.category}</span>
                            <span className="flex items-center gap-2"><MdLocationOn /> {group.location}</span>
                        </div>
                    </div>

                    <div role="tablist" className="tabs tabs-border px-4 border-b border-base-300">
                        {tabs.map(([key, label]) => (
                            <button
                                key={key}
                                role="tab"
                                aria-selected={tab === key}
                                className={`tab ${tab === key ? 'tab-active' : ''}`}
                                onClick={() => setParams(key === 'about' ? {} : { tab: key }, { replace: true })}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    <div role="tabpanel" className="p-6">
                        {tab === 'members' && <MemberList groupId={group._id} />}
                        {tab === 'events' && <GroupEvents groupId={group._id} />}
                        {tab === 'discussion' &&
                            (role ? (
                                <Chat type="group" id={group._id} canModerate={role !== 'member'} />
                            ) : (
                                <p className="text-center py-8 opacity-70">Join this group to take part in the discussion.</p>
                            ))}
                        {tab === 'about' && (
                            <>
                                <p className="whitespace-pre-line text-base-content/80 mb-8">{group.description}</p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <Fact icon={<FaCalendarAlt size={20} />} label="Start date">
                                        {formatDate(group.startDate)}
                                    </Fact>
                                    <Fact icon={<FaUsers size={20} />} label="Members">
                                        {group.memberCount} of {group.maxMembers}
                                    </Fact>
                                    <Fact icon={<FaUserCircle size={20} />} label="Organizer">
                                        {group.ownerUid ? (
                                            <Link to={`/u/${group.ownerUid}`} className="link">{group.createdBy}</Link>
                                        ) : (
                                            group.createdBy
                                        )}
                                    </Fact>
                                </div>
                                <div className="mt-6 text-right">
                                    <ReportButton targetType="group" targetId={group._id} />
                                </div>
                            </>
                        )}
                    </div>

                    {role && <LiveRoom groupId={group._id} />}
                    <div className="border-t border-base-300 p-6 flex justify-center">
                        <JoinPanel group={group} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GroupDetails;
