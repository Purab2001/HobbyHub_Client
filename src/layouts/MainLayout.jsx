import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../ui/ScrollToTop';
 
const MainLayout = () => {
    return (
        <div>
            <ScrollToTop />
            <Navbar />
            <Outlet></Outlet>
            <Footer />
        </div>
    );
};
 
export default MainLayout;