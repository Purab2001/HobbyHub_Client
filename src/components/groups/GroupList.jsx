import React from 'react';
import { Link } from 'react-router';
import { formatDate } from '../../lib/dates';

// Groups as rows, for the dashboard. renderActions gives the buttons for one group.
const GroupList = ({ groups, renderActions }) => (
    <ul>
        {groups.map((group) => (
            <li key={group._id} className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-base-300 py-4">
                <div className="grow basis-60 min-w-0">
                    <h3 className="text-lg font-bold break-words">
                        <Link to={`/groups/${group._id}`} className="hover:underline">{group.groupName}</Link>
                    </h3>
                    <p className="text-sm text-base-content/70">
                        {group.category} · {group.location} · Starts {formatDate(group.startDate)}
                    </p>
                </div>
                <p className="text-sm text-base-content/70 tabular-nums">{group.memberCount} of {group.maxMembers} members</p>
                <div className="flex flex-wrap gap-2">{renderActions(group)}</div>
            </li>
        ))}
    </ul>
);

export default GroupList;
