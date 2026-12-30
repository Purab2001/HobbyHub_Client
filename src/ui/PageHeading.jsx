import React from 'react';

const PageHeading = ({ title, note, children }) => (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h1>
            {note && <p className="text-base-content/70 mt-2">{note}</p>}
        </div>
        {children}
    </div>
);

export default PageHeading;
