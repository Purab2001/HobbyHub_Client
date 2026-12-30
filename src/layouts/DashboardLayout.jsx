import React from 'react';
import { NavLink, Outlet } from 'react-router';
import { FaHome, FaLayerGroup, FaPlus, FaSearch, FaUserEdit } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Dock from '../components/Dock';
import ScrollToTop from '../ui/ScrollToTop';

const LINKS = [
    ['/dashboard', 'Overview', <FaHome aria-hidden="true" />],
    ['/dashboard/my-groups', 'My groups', <FaLayerGroup aria-hidden="true" />],
    ['/dashboard/all-groups', 'Browse groups', <FaSearch aria-hidden="true" />],
    ['/dashboard/create-groups', 'Start a group', <FaPlus aria-hidden="true" />],
    ['/dashboard/update-profile', 'Edit profile', <FaUserEdit aria-hidden="true" />],
];

const DashboardLayout = () => (
    // The bottom padding keeps the footer clear of the phone dock.
    <div className="max-md:pb-16">
        <ScrollToTop />
        <Navbar />
        <div className="min-h-[calc(100vh-65px)] max-w-7xl mx-auto px-4 lg:px-12 py-6 lg:py-10 grid lg:grid-cols-[14rem_minmax(0,1fr)] gap-x-12 gap-y-6 content-start">
            <nav aria-label="Dashboard">
                <ul className="menu menu-horizontal lg:menu-vertical gap-1 p-0 lg:w-full lg:sticky lg:top-24">
                    {LINKS.map(([to, label, icon]) => (
                        <li key={to}>
                            <NavLink
                                to={to}
                                end
                                className={({ isActive }) => `whitespace-nowrap ${isActive ? 'menu-active font-semibold' : ''}`}
                            >
                                {icon} {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <main className="min-w-0">
                <Outlet />
            </main>
        </div>
        <Footer />
        <Dock />
    </div>
);

export default DashboardLayout;
