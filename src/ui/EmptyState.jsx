import React from 'react';

const EmptyState = ({ text, children }) => (
    <div className="border border-dashed border-base-300 rounded-box px-6 py-12 text-center">
        <p className="text-base-content/70">{text}</p>
        {children && <div className="mt-4">{children}</div>}
    </div>
);

export default EmptyState;
