import React from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import Avatar from '../components/Avatar';
import LoadingSpinner from '../ui/LoadingSpinner';
import ErrorMessage from '../ui/ErrorMessage';
import JoinPanel from '../components/groups/JoinPanel';
import MemberList from '../components/groups/MemberList';
import GroupEvents from '../components/events/GroupEvents';
import Chat from '../components/Chat';
import ReportButton from '../components/ReportButton';
import { useMembers, useMembership } from '../hooks/useMembership';
import { useGroupEvents } from '../hooks/useEvents';
import { agendaDay } from '../lib/eventDates';
import { useRoom } from '../hooks/useRealtime';
import GroupImage from '../components/groups/GroupImage';
import { useGroup } from '../hooks/useGroups';
import { formatDate } from '../lib/dates';
import { useTitle } from '../hooks/useTitle';

// The owner and moderators. The member list puts them first.
const Organisers = ({ group }) => {
    const { data } = useMembers(group._id, 1);
    const people = data?.items.filter((person) => person.role !== 'member') || [];
    return (
        <aside>
            <h2 className="border-b-2 border-base-content pb-3 text-sm font-bold">Organisers</h2>
            <ul>
                {people.map((person) => (
                    <li key={person.uid} className="border-b border-base-300">
                        <Link to={`/u/${person.uid}`} className="flex items-center gap-3 py-3">
                            <Avatar name={person.name} photo={person.photo} />
                            <span className="grow font-semibold">{person.name}</span>
                            <span className="badge badge-ghost">{person.role === 'owner' ? 'Owner' : 'Moderator'}</span>
                        </Link>
                    </li>
                ))}
            </ul>
            {/* Groups made before accounts existed have a name but no member record. */}
            {data && !people.length && <p className="py-3 font-semibold">{group.createdBy}</p>}
        </aside>
    );
};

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
    const upcoming = useGroupEvents(id, 'upcoming').data?.items;
    useTitle(group?.groupName);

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
        <section className="min-h-[calc(100vh-65px)]">
            <GroupImage src={group.imageUrl} className="w-full h-48 md:h-64 object-cover" />

            <div className="max-w-6xl mx-auto px-4 lg:px-12 py-8">
                <div className="flex flex-wrap items-end gap-6">
                    <div className="grow basis-80 min-w-0">
                        <div className="flex flex-wrap gap-2">
                            <span className="badge badge-soft badge-primary">{group.category}</span>
                            {group.location && <span className="badge badge-ghost">{group.location}</span>}
                        </div>
                        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mt-3 break-words">{group.groupName}</h1>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-2">
                        <JoinPanel group={group} />
                        <ReportButton targetType="group" targetId={group._id} />
                    </div>
                </div>

                <div className="stats stats-vertical sm:stats-horizontal border border-base-300 w-full my-6">
                    <div className="stat">
                        <div className="stat-title">Members</div>
                        <div className="stat-value">{group.memberCount}</div>
                        <div className="stat-desc">of {group.maxMembers} places</div>
                    </div>
                    <div className="stat">
                        <div className="stat-title">Upcoming events</div>
                        <div className="stat-value">{upcoming ? upcoming.length : '–'}</div>
                        <div className="stat-desc">
                            {upcoming?.length ? `Next on ${agendaDay(upcoming[0])}` : 'Nothing planned yet'}
                        </div>
                    </div>
                </div>

                <div role="tablist" className="tabs tabs-border tabs-lg flex-nowrap overflow-x-auto mb-6">
                    {tabs.map(([key, label]) => (
                        <button
                            key={key}
                            role="tab"
                            aria-selected={tab === key}
                            className={`tab whitespace-nowrap ${tab === key ? 'tab-active font-semibold' : 'text-base-content/70'}`}
                            onClick={() => setParams(key === 'about' ? {} : { tab: key }, { replace: true })}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                <div className="grid lg:grid-cols-[minmax(0,1fr)_20rem] gap-12">
                    <div role="tabpanel" className="min-w-0">
                        {tab === 'members' && <MemberList groupId={group._id} />}
                        {tab === 'events' && <GroupEvents groupId={group._id} />}
                        {tab === 'discussion' &&
                            (role ? (
                                <Chat type="group" id={group._id} canModerate={role !== 'member'} />
                            ) : (
                                <p className="py-8 text-base-content/70">Join this group to take part in the discussion.</p>
                            ))}
                        {tab === 'about' && (
                            <>
                                <p className="whitespace-pre-line text-lg text-base-content/80 mb-6">{group.description}</p>
                                <p className="text-base-content/70">Started {formatDate(group.startDate)}</p>
                            </>
                        )}
                    </div>

                    <Organisers group={group} />
                </div>
            </div>
            {role && <LiveRoom groupId={group._id} />}
        </section>
    );
};

export default GroupDetails;
