import React from 'react';
import { Link } from 'react-router';
import { useAuth } from '../hooks/useAuth';

const JoinNow = () => {
    const { user } = useAuth();

    return (
        <section className="bg-primary text-primary-content px-4 lg:px-12 py-14 flex flex-wrap items-center justify-between gap-6">
            <div>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Ready to find your hobby community?</h2>
                <p className="text-lg mt-2">Discover new interests and make lasting connections.</p>
            </div>
            <div className="flex flex-wrap gap-3">
                <Link to={user ? '/groups' : '/register'} className="btn btn-lg bg-base-100 border-base-100 text-primary">
                    {user ? 'Explore groups' : 'Join now'}
                </Link>
                <Link to="/about" className="btn btn-lg btn-outline">Learn more</Link>
            </div>
        </section>
    );
};

export default JoinNow;
