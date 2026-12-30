import { createBrowserRouter } from 'react-router';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import ErrorPage from '../pages/ErrorPage';
import AllGroups from '../pages/AllGroups';
import CreateGroups from '../pages/CreateGroups';
import Login from '../pages/Login';
import Register from '../pages/Register';
import GroupDetails from '../pages/GroupDetails';
import MyGroups from '../pages/MyGroups';
import PrivateRoute from '../context/PrivateRoute';
import AboutUs from '../pages/AboutUs';
import Terms from '../pages/Terms';
import Profile from '../pages/Profile';
import Events from '../pages/Events';
import EventDetails from '../pages/EventDetails';
import InfoPage from '../pages/InfoPage';
import DashboardLayout from '../layouts/DashboardLayout';
// Dashboard pages
import DashboardHome from '../pages/Dashboard/DashboardHome';
import UpdateProfile from '../pages/Dashboard/UpdateProfile';
import BrowseGroups from '../pages/Dashboard/BrowseGroups';

const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: '/groups',
                Component: AllGroups,
            },
            {
                path: '/groups/:id',
                Component: GroupDetails,
            },
            {
                path: '/events',
                Component: Events,
            },
            {
                path: '/events/:id',
                Component: EventDetails,
            },
            {
                path: '/u/:uid',
                Component: Profile,
            },
            {
                path: '/login',
                Component: Login,
            },
            {
                path: '/register',
                Component: Register,
            },
            {
                path: '/about',
                Component: AboutUs
            },
            {
                path: '/terms',
                Component: Terms
            },
            {
                path: '/help',
                element: <InfoPage page="help" />
            },
            {
                path: '/guidelines',
                element: <InfoPage page="guidelines" />
            },
            {
                path: '/privacy',
                element: <InfoPage page="privacy" />
            },
            {
                path: '*',
                element: <ErrorPage />
            }
        ],
    },
    {
        path: '/dashboard',
        element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                Component: DashboardHome,
            },
            {
                path: 'all-groups',
                Component: BrowseGroups,
            },
            {
                path: 'create-groups',
                Component: CreateGroups,
            },
            {
                path: 'my-groups',
                Component: MyGroups,
            },
            {
                path: 'update-profile',
                Component: UpdateProfile,
            },
        ]
    }
]);

export default router;