import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { FaBars, FaMoon, FaSignOutAlt, FaSun } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';
import { useAuth } from '../hooks/useAuth';
import { useSignOut } from '../hooks/useSignOut';
import logo from '/logo.svg';
import Avatar from './Avatar';
import NotificationBell from './NotificationBell';

const LINKS = [
    ['/events', 'Events'],
    ['/groups', 'Groups'],
    ['/dashboard/create-groups', 'Start a group'],
];

// daisyUI dropdowns stay open while focused, so leave focus after a choice.
const closeMenu = () => document.activeElement?.blur();

const navStyle = ({ isActive }) => `font-medium ${isActive ? 'menu-active' : ''}`;

const Navbar = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const { user } = useAuth();
    const signOut = useSignOut();

    return (
        <header className="sticky top-0 z-50 bg-base-100 border-b border-base-300">
            <div className="navbar px-4 lg:px-12">
                <div className="navbar-start gap-2 lg:gap-6">
                    <div className="dropdown lg:hidden">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-square" aria-label="Menu">
                            <FaBars className="size-5" aria-hidden="true" />
                        </div>
                        <ul tabIndex={0} className="dropdown-content menu bg-base-100 border border-base-300 rounded-box w-56 mt-2 shadow-lg">
                            {[['/', 'Home'], ...LINKS, ['/about', 'About us']].map(([to, label]) => (
                                <li key={to}>
                                    <NavLink to={to} end className={navStyle} onClick={closeMenu}>{label}</NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <Link to="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
                        <img src={logo} alt="" className="size-8" />
                        <span className="max-sm:sr-only">HobbyHub</span>
                    </Link>
                    <ul className="menu menu-horizontal gap-1 px-0 max-lg:hidden">
                        {LINKS.map(([to, label]) => (
                            <li key={to}>
                                <NavLink to={to} className={navStyle}>{label}</NavLink>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="navbar-end gap-1 sm:gap-2">
                    <button type="button" className="btn btn-ghost btn-circle" onClick={toggleTheme} aria-label="Toggle theme">
                        {theme === 'light' ? <FaMoon aria-hidden="true" /> : <FaSun aria-hidden="true" />}
                    </button>

                    {user ? (
                        <>
                            <div className="max-md:hidden">
                                <NotificationBell />
                            </div>
                            <Link to="/dashboard" className="btn btn-ghost max-sm:hidden">Dashboard</Link>
                            <div className="dropdown dropdown-end">
                                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle" aria-label="User menu">
                                    <Avatar name={user.displayName || 'U'} photo={user.photoURL} size="w-9 h-9" />
                                </div>
                                <ul tabIndex={0} className="dropdown-content menu bg-base-100 border border-base-300 rounded-box w-56 mt-2 shadow-lg">
                                    <li className="menu-title">
                                        <span className="block text-base-content">{user.displayName || 'User'}</span>
                                        <span className="block truncate font-normal">{user.email}</span>
                                    </li>
                                    <li><Link to="/dashboard" onClick={closeMenu}>Dashboard</Link></li>
                                    <li>
                                        <button type="button" onClick={() => { closeMenu(); signOut(); }}>
                                            <FaSignOutAlt aria-hidden="true" /> Sign out
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-ghost">Log in</Link>
                            <Link to="/register" className="btn btn-primary">Join free</Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
