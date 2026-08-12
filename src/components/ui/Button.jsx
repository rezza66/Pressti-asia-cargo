import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({
    children,
    variant = 'primary', // 'primary' | 'secondary' | 'outline-white' | 'cta-white'
    href,
    to,
    onClick,
    className = '',
    fullWidth = false,
    size = 'md', // 'sm' | 'md' | 'lg'
    icon: Icon,
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium rounded-md transition-colors duration-300';

    const variants = {
        primary: 'border border-transparent text-white bg-accent hover:bg-accent-hover shadow-sm',
        secondary: 'border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-white',
        'outline-white': 'border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary',
        'cta-white': 'border-2 border-white text-accent bg-white hover:bg-transparent hover:text-white shadow-lg font-bold',
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`.trim();

    const content = (
        <>
            {Icon && <Icon className={`w-5 h-5 ${children ? 'mr-2' : ''}`} />}
            {children}
        </>
    );

    // External link
    if (href) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
                {content}
            </a>
        );
    }

    // Internal link
    if (to) {
        return (
            <Link to={to} className={classes} {...props}>
                {content}
            </Link>
        );
    }

    // Button
    return (
        <button onClick={onClick} className={classes} {...props}>
            {content}
        </button>
    );
};

export default Button;
