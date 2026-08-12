import React from 'react';
import Button from './Button';
import { getWhatsappLink } from '../../data/config';

const CTA = ({
    title,
    subtitle,
    buttonText = 'Hubungi Kami Sekarang',
    variant = 'accent', // 'accent' | 'primary' | 'light'
    buttonVariant,
}) => {
    const bgStyles = {
        accent: 'bg-accent',
        primary: 'bg-primary',
        light: 'bg-neutral-100',
    };

    const resolvedButtonVariant = buttonVariant || (variant === 'light' ? 'primary' : 'cta-white');
    const titleColor = variant === 'light' ? 'text-primary' : 'text-white';
    const subtitleColor = variant === 'light' ? 'text-neutral-600 text-base sm:text-lg' : (variant === 'primary' ? 'text-neutral-300 text-base sm:text-lg' : 'text-white/90 text-lg sm:text-xl');

    return (
        <section className={`py-16 md:py-24 ${bgStyles[variant]} text-center relative overflow-hidden`}>
            {/* Decorative elements for accent variant */}
            {variant === 'accent' && (
                <>
                    <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>
                </>
            )}

            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className={`${titleColor} mb-4 md:mb-6 text-2xl sm:text-3xl md:text-4xl`}>{title}</h2>
                {subtitle && (
                    <p className={`${subtitleColor} mb-8 md:mb-10`}>{subtitle}</p>
                )}
                <Button
                    href={getWhatsappLink()}
                    variant={resolvedButtonVariant}
                    size="lg"
                    className="w-full sm:w-auto"
                >
                    {buttonText}
                </Button>
            </div>
        </section>
    );
};

export default CTA;
