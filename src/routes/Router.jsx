import React from 'react';
import { createBrowserRouter } from 'react-router';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import ErrorPage from '../pages/ErrorPage';
import PrivateRoute from '../context/PrivateRoute';
import LoadingSpinner from '../ui/LoadingSpinner';

// Each page is downloaded the first time someone opens it. Home is what most
// visitors open first, so it comes with the app.
const page = (load) => async () => ({ Component: (await load()).default });

const infoPage = (name) => async () => {
    const { default: InfoPage } = await import('../pages/InfoPage');
    return { element: <InfoPage page={name} /> };
};

const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <ErrorPage />,
        // Shown while the first page is still downloading.
        HydrateFallback: LoadingSpinner,
        children: [
            { index: true, Component: Home },
            { path: '/groups', lazy: page(() => import('../pages/AllGroups')) },
            { path: '/groups/:id', lazy: page(() => import('../pages/GroupDetails')) },
            { path: '/events', lazy: page(() => import('../pages/Events')) },
            { path: '/events/:id', lazy: page(() => import('../pages/EventDetails')) },
            { path: '/u/:uid', lazy: page(() => import('../pages/Profile')) },
            { path: '/login', lazy: page(() => import('../pages/Login')) },
            { path: '/register', lazy: page(() => import('../pages/Register')) },
            { path: '/forgot-password', lazy: page(() => import('../pages/ForgotPassword')) },
            { path: '/about', lazy: page(() => import('../pages/AboutUs')) },
            { path: '/terms', lazy: infoPage('terms') },
            { path: '/help', lazy: infoPage('help') },
            { path: '/guidelines', lazy: infoPage('guidelines') },
            { path: '/privacy', lazy: infoPage('privacy') },
            { path: '*', element: <ErrorPage /> },
        ],
    },
    {
        path: '/dashboard',
        lazy: async () => {
            const { default: DashboardLayout } = await import('../layouts/DashboardLayout');
            return { element: <PrivateRoute><DashboardLayout /></PrivateRoute> };
        },
        errorElement: <ErrorPage />,
        HydrateFallback: LoadingSpinner,
        children: [
            { index: true, lazy: page(() => import('../pages/Dashboard/DashboardHome')) },
            { path: 'all-groups', lazy: page(() => import('../pages/Dashboard/BrowseGroups')) },
            { path: 'create-groups', lazy: page(() => import('../pages/CreateGroups')) },
            { path: 'my-groups', lazy: page(() => import('../pages/MyGroups')) },
            { path: 'update-profile', lazy: page(() => import('../pages/Dashboard/UpdateProfile')) },
        ],
    },
]);

export default router;
