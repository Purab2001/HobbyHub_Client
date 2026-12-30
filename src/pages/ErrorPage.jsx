import React from 'react';
import { Link, useRouteError } from 'react-router';
import { useTitle } from '../hooks/useTitle';

// Shown for unknown addresses, and by the router when a page crashes.
const ErrorPage = () => {
    const error = useRouteError();
    const missing = !error || error.status === 404;
    useTitle(missing ? 'Page not found' : 'Something went wrong');

    return (
        <section className="min-h-[calc(100vh-65px)] bg-base-100 flex flex-col justify-center px-4 lg:px-12 py-16">
            <div className="max-w-3xl w-full mx-auto">
                <p className="text-8xl md:text-9xl font-extrabold tracking-tighter text-primary">{missing ? '404' : 'Error'}</p>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight border-t-2 border-base-content pt-6 mt-6">
                    {missing ? "We can't find that page" : 'Something went wrong'}
                </h1>
                <p className="text-lg text-base-content/70 mt-3">
                    {missing
                        ? 'The link may be old, or the address may have a typo.'
                        : 'This page stopped working. Reload it, or go back to the home page.'}
                </p>
                <div className="flex flex-wrap gap-3 mt-8">
                    <Link to="/" className="btn btn-primary">Go to home</Link>
                    <Link to="/events" className="btn btn-outline">Browse events</Link>
                </div>
            </div>
        </section>
    );
};

export default ErrorPage;
