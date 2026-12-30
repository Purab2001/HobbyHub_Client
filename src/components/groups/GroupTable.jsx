import React from 'react';
import { formatDate } from '../../lib/dates';

const GroupTable = ({ groups, renderActions }) => (
    <div className="overflow-x-auto bg-base-100 rounded-lg shadow-sm">
        <table className="w-full table-auto border-collapse">
            <thead>
                <tr className="bg-base-200 text-left">
                    {['Group name', 'Category', 'Location', 'Members', 'Start date', 'Actions'].map((title) => (
                        <th key={title} scope="col" className="px-4 py-3 font-medium whitespace-nowrap">{title}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {groups.map((group) => (
                    <tr key={group._id} className="border-t border-base-200 hover:bg-base-200/50">
                        <td className="px-4 py-3">{group.groupName}</td>
                        <td className="px-4 py-3">{group.category}</td>
                        <td className="px-4 py-3">{group.location}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{group.memberCount} of {group.maxMembers}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{formatDate(group.startDate)}</td>
                        <td className="px-4 py-3">{renderActions(group)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export default GroupTable;
