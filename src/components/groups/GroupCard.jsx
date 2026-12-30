import React from 'react';
import { Link } from 'react-router';
import { FaUsers } from 'react-icons/fa';
import HobbyCard from '../../assets/HobbyCard.jpg';

const GroupCard = ({ group }) => (
    <article className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow w-full h-full">
        <figure className="h-48 bg-base-300">
            <img src={group.imageUrl || HobbyCard} alt="" loading="lazy" className="w-full h-full object-cover" />
        </figure>
        <div className="card-body">
            <span className="bg-base-300 text-xs px-2 py-1 rounded self-start">{group.category}</span>
            <h3 className="card-title">{group.groupName}</h3>
            <p className="opacity-80 text-sm flex-1 line-clamp-3">{group.description}</p>
            <div className="flex justify-between items-center mt-2">
                <span className="flex items-center gap-2 text-sm text-base-content/70">
                    <FaUsers size={16} /> {group.memberCount} of {group.maxMembers} members
                </span>
                <Link
                    to={`/groups/${group._id}`}
                    aria-label={`View ${group.groupName}`}
                    className="btn btn-sm btn-outline shadow-none"
                >
                    View Group
                </Link>
            </div>
        </div>
    </article>
);

export default GroupCard;
