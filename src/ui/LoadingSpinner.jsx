import React from 'react';

const LoadingSpinner = () => (
    <div className="min-h-[50vh] flex items-center justify-center" role="status" aria-label="Loading">
        <span className="loading loading-spinner loading-lg text-primary" />
    </div>
);

export default LoadingSpinner;
