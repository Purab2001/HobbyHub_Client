import React from 'react';

const SectionHeading = ({ title, note }) => (
    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b-2 border-base-content pb-3 mb-6">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
        {note && <span className="text-base-content/70">{note}</span>}
    </div>
);

export default SectionHeading;
