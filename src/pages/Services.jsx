import React from 'react';
import {
    ArrowRight,
    PhoneCall,
    Map,
    FileText,
    Send,
    Home as HomeIcon,
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import ServiceCard from '../components/ui/ServiceCard';
import CTA from '../components/ui/CTA';
import { servicesList } from '../data/services';

const flowSteps = [
    { title: 'Consultation', desc: 'Diskusi kebutuhan pengiriman', icon: PhoneCall },
    { title: 'Planning', desc: 'Penentuan rute & biaya', icon: Map },
    { title: 'Documentation', desc: 'Pengurusan izin & dokumen', icon: FileText },
    { title: 'Shipping', desc: 'Proses pengiriman barang', icon: Send },
    { title: 'Delivery', desc: 'Barang tiba di tujuan', icon: HomeIcon },
];

const Services = () => {
    return (
        <>
            <PageHero
                title="Solusi Logistik untuk Setiap Kebutuhan Pengiriman"
                subtitle="Berbagai layanan import, export, freight forwarding, dan logistik internasional dalam satu partner terpercaya."
                bgImage="https://images.unsplash.com/photo-1586528116311-ad8ed7c80a30?q=80&w=2070&auto=format&fit=crop"
            />

            {/* DETAILED SERVICES */}
            <section className="py-16 md:py-20 bg-neutral-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                        {servicesList.map((service, idx) => (
                            <ServiceCard key={idx} {...service} variant="detailed" />
                        ))}
                    </div>
                </div>
            </section>

            {/* HOW WE HELP FLOW */}
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Bagaimana Kami Membantu?"
                        subtitle="Proses kerja yang sistematis untuk memastikan barang Anda terkirim dengan aman dan efisien."
                    />

                    <div className="relative">
                        <div className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-neutral-100 z-0"></div>

                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
                            {flowSteps.map((step, idx) => (
                                <div key={idx} className="flex flex-col items-center text-center relative group">
                                    <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full border-4 border-neutral-100 flex items-center justify-center mb-4 md:mb-6 group-hover:border-accent group-hover:scale-110 transition-all duration-300 shadow-sm">
                                        <step.icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                                    </div>
                                    <h4 className="font-bold text-base md:text-lg text-primary mb-2">{step.title}</h4>
                                    <p className="text-sm text-neutral-600">{step.desc}</p>

                                    {idx < flowSteps.length - 1 && (
                                        <div className="lg:hidden mt-6 text-neutral-300">
                                            <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <CTA
                title="Butuh Solusi Logistik Kustom?"
                buttonText="Konsultasi Sekarang"
            />
        </>
    );
};

export default Services;
