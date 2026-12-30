import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Dock from '../components/Dock';
import ScrollToTop from '../ui/ScrollToTop';

const MainLayout = () => {
    return (
        // The bottom padding keeps the footer clear of the phone dock.
        <div className="max-md:pb-16">
            <ScrollToTop />
            <Navbar />
            <main>
                <Outlet />
            </main>
            <Footer />
            <Dock />
        </div>
    );
};

export default MainLayout;
