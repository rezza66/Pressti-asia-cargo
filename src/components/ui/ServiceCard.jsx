import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getWhatsappLink, siteConfig } from '../../data/config';

const ServiceCard = ({
    title,
    desc,
    benefit,
    icon: Icon,
    variant = 'compact', // 'compact' | 'detailed'
}) => {
    const waLink = getWhatsappLink(siteConfig.whatsappMessages.service(title));

    if (variant === 'detailed') {
        return (
            <div className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 border border-neutral-200 flex flex-col h-full group">
                <div className="flex items-start gap-6 mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <Icon className="w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-2xl mb-2">{title}</h3>
                        <p className="text-neutral-600 leading-relaxed">{desc}</p>
                    </div>
                </div>

                {benefit && (
                    <div className="mt-auto pt-6 border-t border-neutral-100">
                        <div className="flex items-start gap-3 mb-6">
                            <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                            <p className="text-sm font-medium text-neutral-800">
                                Benefit: <span className="font-normal text-neutral-600">{benefit}</span>
                            </p>
                        </div>
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center w-full py-3 px-4 bg-neutral-50 hover:bg-primary hover:text-white text-primary font-semibold rounded-lg transition-colors duration-300 border border-neutral-200 hover:border-primary"
                        >
                            <svg className="w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" /></svg>
                            Konsultasi via WhatsApp
                        </a>
                    </div>
                )}
            </div>
        );
    }

    // Compact variant (used on Home page)
    return (
        <div className="card group cursor-pointer flex flex-col h-full">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg mb-2">{title}</h3>
            <p className="text-sm text-neutral-600 mb-6 flex-grow">{desc}</p>
            <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent font-semibold text-sm flex items-center group-hover:text-accent-hover transition-colors mt-auto"
            >
                Pelajari Lebih Lanjut <ArrowRight className="w-4 h-4 ml-1" />
            </a>
        </div>
    );
};

export default ServiceCard;
