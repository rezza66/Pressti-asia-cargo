import React, { useState, useEffect } from 'react';
import { Menu, X, Ship } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { getWhatsappLink } from '../../data/config';
import { navLinks } from '../../data/navigation';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-md py-4 md:py-5'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-9 h-9 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center text-white shrink-0">
                            <Ship className="w-5 h-5 md:w-6 md:h-6" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-primary text-base md:text-lg leading-tight">PRESSTI ASIA</span>
                            <span className="text-accent text-[10px] md:text-xs font-bold tracking-widest">CARGO</span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={`font-medium transition-colors relative ${isActive ? 'text-accent' : 'text-neutral-800 hover:text-accent'}`}
                                >
                                    {link.name}
                                    {isActive && (
                                        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent rounded-full"></span>
                                    )}
                                </Link>
                            );
                        })}
                        <a href={getWhatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary py-2 px-5">
                            Hubungi Kami
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-primary focus:outline-none p-1">
                            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-neutral-100 absolute w-full left-0 shadow-lg">
                    <div className="px-4 pt-2 pb-6 space-y-1 max-h-[80vh] overflow-y-auto">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.href;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.href}
                                    className={`block px-3 py-3 text-base font-medium rounded-md ${isActive ? 'text-accent bg-orange-50' : 'text-neutral-800 hover:text-accent hover:bg-neutral-50'}`}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                        <div className="pt-4 px-3">
                            <a href={getWhatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center">
                                Hubungi Kami
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
