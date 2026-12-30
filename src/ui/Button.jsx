import React from 'react';

const VARIANTS = { primary: 'btn-primary', outline: 'btn-outline', ghost: 'btn-ghost', link: 'btn-link' };
const SIZES = { xs: 'btn-xs', sm: 'btn-sm', md: '', lg: 'btn-lg' };

const Button = ({
    children,
    type = 'button',
    variant = 'primary',
    size = 'md',
    className = '',
    as: Component = 'button',
    ...props
}) => (
    <Component
        type={Component === 'button' ? type : undefined}
        className={`btn ${VARIANTS[variant] ?? 'btn-primary'} ${SIZES[size] ?? ''} ${className}`}
        {...props}
    >
        {children}
    </Component>
);

export default Button;
