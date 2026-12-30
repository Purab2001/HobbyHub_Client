import React from 'react';

// The heading, form column and picture shared by the account pages.
const AuthFrame = ({ title, note, image, children }) => (
    <section className="min-h-[calc(100vh-65px)] grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-4 lg:px-12 py-12">
            <div className="w-full max-w-md mx-auto">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h1>
                <p className="text-base-content/70 mt-2 mb-8">{note}</p>
                {children}
            </div>
        </div>
        <div className="relative max-md:hidden">
            <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
        </div>
    </section>
);

export default AuthFrame;
