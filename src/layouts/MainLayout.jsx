import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingWhatsApp from '../components/shared/FloatingWhatsApp';

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main>{children}</main>
            <Footer />
            <FloatingWhatsApp />
        </div>
    );
};

export default MainLayout;
