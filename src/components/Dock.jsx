import React from 'react';
import { Link, NavLink } from 'react-router';
import { FaEllipsisH, FaRegCalendar, FaRegUser, FaUsers } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';
import NotificationBell from './NotificationBell';

const style = ({ isActive }) => (isActive ? 'dock-active text-primary' : '');

const Item = ({ to, icon, label }) => (
    <NavLink to={to} className={style}>
        {icon}
        <span className="dock-label">{label}</span>
    </NavLink>
);

// The bottom bar on phones.
const Dock = () => {
    const { user } = useAuth();
    return (
        <nav className="dock md:hidden z-40" aria-label="Main">
            <Item to="/events" label="Events" icon={<FaRegCalendar className="size-5" aria-hidden="true" />} />
            <Item to="/groups" label="Groups" icon={<FaUsers className="size-5" aria-hidden="true" />} />
            {user ? (
                <NotificationBell dock />
            ) : (
                <Item to="/login" label="Log in" icon={<FaRegUser className="size-5" aria-hidden="true" />} />
            )}
            <div className="dropdown dropdown-top dropdown-end">
                <div tabIndex={0} role="button" className="flex flex-col items-center">
                    <FaEllipsisH className="size-5" aria-hidden="true" />
                    <span className="dock-label">More</span>
                </div>
                <ul tabIndex={0} className="dropdown-content menu bg-base-100 text-base-content border border-base-300 rounded-box w-56 mb-4 shadow-lg">
                    {[
                        ['/', 'Home'],
                        ['/dashboard/create-groups', 'Start a group'],
                        ['/dashboard', 'Dashboard'],
                        ['/about', 'About us'],
                        ['/help', 'Help center'],
                        ['/terms', 'Terms of service'],
                    ].map(([to, label]) => (
                        <li key={to}>
                            <Link to={to} onClick={() => document.activeElement?.blur()}>{label}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Dock;
