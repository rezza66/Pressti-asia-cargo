import React from 'react';

const PageHero = ({
    title,
    subtitle,
    bgImage,
}) => {
    return (
        <section className="relative pt-28 pb-16 md:pt-48 md:pb-32 overflow-hidden bg-primary">
            {bgImage && (
                <div
                    className="absolute inset-0 z-0 opacity-20 bg-cover bg-center mix-blend-overlay"
                    style={{ backgroundImage: `url('${bgImage}')` }}
                ></div>
            )}
            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-white mb-4 md:mb-6 max-w-4xl mx-auto">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-neutral-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                        {subtitle}
                    </p>
                )}
            </div>
        </section>
    );
};

export default PageHero;
