import React from 'react';
import Button from './Button';

const ErrorMessage = ({ error, onRetry }) => (
    <div role="alert" className="text-center py-16 px-6">
        <p className="mb-4">{error.message}</p>
        {onRetry && <Button variant="outline" onClick={() => onRetry()}>Try Again</Button>}
    </div>
);

export default ErrorMessage;
