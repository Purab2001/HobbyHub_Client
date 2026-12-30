import React from 'react';
import { Link } from 'react-router';

const COLUMNS = [
    ['Quick links', [['/', 'Home'], ['/groups', 'All groups'], ['/dashboard/create-groups', 'Create a group'], ['/about', 'About us']]],
    ['Support', [['/help', 'Help center'], ['/guidelines', 'Community guidelines'], ['/privacy', 'Privacy policy'], ['/terms', 'Terms of service']]],
];

const Footer = () => (
    <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content px-6 lg:px-12 py-12">
        <aside className="max-w-xs">
            <p className="text-2xl font-extrabold">HobbyHub</p>
            <p className="opacity-80">Connecting people through shared interests since 2025.</p>
            <p className="opacity-70">© {new Date().getFullYear()} HobbyHub. All rights reserved.</p>
        </aside>
        {COLUMNS.map(([title, links]) => (
            <nav key={title}>
                <h6 className="footer-title opacity-100">{title}</h6>
                {links.map(([to, label]) => (
                    <Link key={to} to={to} className="link link-hover opacity-80">{label}</Link>
                ))}
            </nav>
        ))}
    </footer>
);

export default Footer;
