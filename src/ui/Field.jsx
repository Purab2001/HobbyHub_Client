import React, { useId } from 'react';

const STYLES = { select: 'select w-full', textarea: 'textarea w-full' };

// Labels one form control and shows its error beside it.
const Field = ({ label, name, error, className = '', children }) => {
    const id = useId();
    return (
        <div className={className}>
            <label htmlFor={id} className="block text-sm font-semibold mb-1.5">{label}</label>
            {React.cloneElement(children, {
                id,
                name,
                className: STYLES[children.type] || 'input w-full',
                'aria-invalid': Boolean(error),
                'aria-describedby': error ? `${id}-error` : undefined,
            })}
            {error && <p id={`${id}-error`} className="text-error text-sm mt-1">{error}</p>}
        </div>
    );
};

export default Field;
