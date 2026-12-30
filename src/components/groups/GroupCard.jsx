import React from 'react';
import { Link } from 'react-router';
import HobbyCard from '../../assets/HobbyCard.jpg';

const GroupCard = ({ group }) => (
    <article className="card card-border bg-base-100 w-full h-full">
        <figure className="h-40 bg-base-300">
            <img src={group.imageUrl || HobbyCard} alt="" loading="lazy" className="w-full h-full object-cover" />
        </figure>
        <div className="card-body">
            <div className="flex flex-wrap gap-2">
                <span className="badge badge-soft badge-primary">{group.category}</span>
                <span className="badge badge-ghost">{group.location}</span>
            </div>
            <h3 className="card-title">
                <Link to={`/groups/${group._id}`} className="hover:underline">{group.groupName}</Link>
            </h3>
            <p className="text-base-content/80 line-clamp-2">{group.description}</p>
            <progress
                className="progress progress-primary"
                value={group.memberCount}
                max={group.maxMembers}
                aria-label="Places filled"
            />
            <p className="text-sm text-base-content/70">{group.memberCount} of {group.maxMembers} members</p>
        </div>
    </article>
);

export default GroupCard;
