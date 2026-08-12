import React from 'react';

const SectionHeading = ({
    title,
    subtitle,
    centered = true,
    light = false, // For dark background sections
    className = '',
}) => {
    return (
        <div className={`${centered ? 'text-center' : ''} mb-16 ${className}`}>
            <h2 className={`mb-4 ${light ? 'text-white' : ''}`}>{title}</h2>
            {subtitle && (
                <p className={`max-w-2xl ${centered ? 'mx-auto' : ''} ${light ? 'text-neutral-300' : 'text-neutral-600'}`}>
                    {subtitle}
                </p>
            )}
        </div>
    );
};

export default SectionHeading;
