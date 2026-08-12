import React from 'react';
import { Ship, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig, getWhatsappLink } from '../../data/config';
import { navLinks } from '../../data/navigation';

const footerServices = [
    { name: 'Air Freight', href: '/services' },
    { name: 'Sea Freight', href: '/services' },
    { name: 'Customs Clearance', href: '/services' },
    { name: 'Door to Door', href: '/services' },
    { name: 'LCL & FCL', href: '/import-export' },
];

const Footer = () => {
    const { contact } = siteConfig;

    return (
        <footer className="bg-primary text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">

                    {/* Company Info */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2 mb-4 md:mb-6">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-primary">
                                <Ship className="w-6 h-6" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-bold text-white text-lg leading-tight">PRESSTI ASIA</span>
                                <span className="text-accent text-xs font-bold tracking-widest">CARGO</span>
                            </div>
                        </Link>
                        <p className="text-neutral-300 text-sm leading-relaxed">
                            "{siteConfig.tagline}"
                        </p>
                        <p className="text-neutral-300 text-sm leading-relaxed">
                            Import Mudah • Export Lancar • Bisnis Semakin Berkembang!
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 md:mb-6 text-white">Navigation</h4>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.href} className="text-neutral-400 hover:text-accent transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 md:mb-6 text-white">Services</h4>
                        <ul className="space-y-3">
                            {footerServices.map((service) => (
                                <li key={service.name}>
                                    <Link to={service.href} className="text-neutral-400 hover:text-accent transition-colors text-sm">
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-bold mb-4 md:mb-6 text-white">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                <span className="text-neutral-400 text-sm whitespace-pre-line">{contact.address}</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-accent shrink-0 mt-1" />
                                <div className="flex flex-col gap-1">
                                    <a href={getWhatsappLink(siteConfig.whatsappMessages.general, contact.whatsapp1)} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-accent transition-colors text-sm">
                                        {contact.whatsapp1Display}
                                    </a>
                                    <a href={getWhatsappLink(siteConfig.whatsappMessages.general, contact.whatsapp2)} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-accent transition-colors text-sm">
                                        {contact.whatsapp2Display}
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-accent shrink-0" />
                                <a href={`mailto:${contact.email}`} className="text-neutral-400 hover:text-accent transition-colors text-sm break-all">
                                    {contact.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-primary-light pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-neutral-500 text-sm text-center md:text-left">
                        © {new Date().getFullYear()} {siteConfig.companyName}. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
