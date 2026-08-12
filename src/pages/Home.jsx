import React from 'react';
import {
    Plane,
    Ship,
    Package,
    Truck,
    Users,
    ShieldCheck,
    Clock,
    BadgeDollarSign,
    Headset,
    Globe,
    Building2,
    Store,
    User,
    Anchor,
    FileCheck,
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import ServiceCard from '../components/ui/ServiceCard';
import CTA from '../components/ui/CTA';
import Button from '../components/ui/Button';
import { getWhatsappLink, siteConfig } from '../data/config';
import { serviceHighlights, shippingSolutions } from '../data/services';

const homeServices = [
    { title: 'Jasa Import Barang', desc: 'Layanan import terpercaya dari berbagai negara ke Indonesia.', icon: Package },
    { title: 'Jasa Export Barang', desc: 'Kirim produk Anda ke pasar global dengan mudah dan aman.', icon: Globe },
    { title: 'Customs Clearance', desc: 'Pengurusan dokumen kepabeanan yang cepat dan tanpa hambatan.', icon: FileCheck },
    { title: 'Door to Door Service', desc: 'Layanan terima beres dari alamat asal hingga ke tangan Anda.', icon: Truck },
    { title: 'Air Freight', desc: 'Pengiriman udara super cepat untuk barang mendesak.', icon: Plane },
    { title: 'Sea Freight', desc: 'Solusi pengiriman laut yang efisien untuk kargo skala besar.', icon: Ship },
    { title: 'LCL & FCL Cargo', desc: 'Fleksibilitas pengiriman kargo sesuai volume barang Anda.', icon: Package },
    { title: 'Pengiriman Komersial & Pribadi', desc: 'Melayani pengiriman untuk bisnis maupun kebutuhan personal.', icon: Users },
    { title: 'Konsultasi Import & Export', desc: 'Panduan ahli untuk kelancaran proses logistik Anda.', icon: Headset },
    { title: 'Solusi Logistik Internasional', desc: 'Layanan terintegrasi untuk rantai pasok global Anda.', icon: Globe },
];

const whyChooseUs = [
    { title: 'Cepat & Tepat Waktu', icon: Clock },
    { title: 'Aman & Terpercaya', icon: ShieldCheck },
    { title: 'Tim Profesional', icon: Users },
    { title: 'Harga Kompetitif', icon: BadgeDollarSign },
    { title: 'Jangkauan Internasional', icon: Globe },
    { title: 'Pelayanan Responsif', icon: Headset },
];

const howItWorks = [
    { step: '01', title: 'Konsultasi', desc: 'Hubungi tim kami untuk mendiskusikan kebutuhan logistik Anda.' },
    { step: '02', title: 'Perencanaan', desc: 'Kami merancang rute dan metode pengiriman paling efisien.' },
    { step: '03', title: 'Pengiriman', desc: 'Barang Anda diproses dan dikirim dengan standar keamanan tinggi.' },
    { step: '04', title: 'Sampai Tujuan', desc: 'Barang tiba di lokasi tujuan tepat waktu dan dalam kondisi sempurna.' },
];

const targetCustomers = [
    { title: 'UMKM', icon: Store },
    { title: 'Perusahaan', icon: Building2 },
    { title: 'Distributor', icon: Truck },
    { title: 'Personal', icon: User },
];

const Home = () => {
    return (
        <>
            {/* HERO SECTION */}
            <section className="relative pt-28 pb-16 md:pt-48 md:pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-primary/90 z-10"></div>
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2070&auto=format&fit=crop')" }}
                ></div>

                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-white mb-4 md:mb-6 max-w-4xl mx-auto">
                        Solusi Logistik Internasional untuk Import & Export Anda
                    </h1>
                    <p className="text-neutral-200 text-base sm:text-lg md:text-xl mb-8 md:mb-10 max-w-3xl mx-auto leading-relaxed">
                        PT. Pressti Asia Cargo membantu proses import dan export Anda menjadi lebih mudah, cepat, aman, dan terpercaya.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <Button href={getWhatsappLink()} variant="primary" size="lg" className="w-full sm:w-auto">
                            Hubungi Kami
                        </Button>
                        <a href="#services" className="btn-secondary text-white border-white hover:bg-white hover:text-primary w-full sm:w-auto text-lg px-8 py-4">
                            Konsultasi Sekarang
                        </a>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION SECTION */}
            <section id="about" className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Partner Logistik yang Siap Mendukung Perjalanan Bisnis Anda"
                        subtitle="PT. Pressti Asia Cargo hadir untuk membantu kebutuhan import, export, dan logistik internasional dengan solusi yang praktis dan terpercaya."
                    />

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {serviceHighlights.map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center p-6 rounded-xl bg-neutral-50 border border-neutral-100 hover:border-accent hover:shadow-md transition-all duration-300">
                                <item.icon className="w-10 h-10 text-primary mb-4" />
                                <span className="font-semibold text-primary text-sm">{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SERVICES SECTION */}
            <section id="services" className="py-16 md:py-20 bg-neutral-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Solusi Logistik Lengkap untuk Kebutuhan Anda"
                        subtitle="Layanan komprehensif untuk memastikan barang Anda sampai di tujuan dengan aman dan tepat waktu."
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {homeServices.map((service, idx) => (
                            <ServiceCard key={idx} {...service} variant="compact" />
                        ))}
                    </div>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="mb-4 md:mb-6">Kenapa Memilih PT. Pressti Asia Cargo?</h2>
                            <p className="text-neutral-600 mb-8 text-base md:text-lg">
                                Kami berkomitmen memberikan layanan logistik terbaik yang berfokus pada kecepatan, keamanan, dan kepuasan pelanggan.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-6">
                                {whyChooseUs.map((feature, idx) => (
                                    <div key={idx} className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                                            <feature.icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-primary mb-1">{feature.title}</h4>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:w-1/2 w-full">
                            <div className="rounded-2xl overflow-hidden shadow-2xl aspect-video bg-neutral-200 relative">
                                <img
                                    src="https://images.unsplash.com/photo-1586528116311-ad8ed7c80a30?q=80&w=2070&auto=format&fit=crop"
                                    alt="Logistics Warehouse"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="py-16 md:py-20 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Cara Kerja Kami"
                        subtitle="Proses pengiriman yang transparan dan mudah dipahami."
                        light
                    />

                    <div className="grid md:grid-cols-4 gap-8 relative">
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-primary-light -translate-y-1/2 z-0"></div>

                        {howItWorks.map((item, idx) => (
                            <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                                <div className="w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center text-xl font-bold mb-6 shadow-lg border-4 border-primary">
                                    {item.step}
                                </div>
                                <h3 className="text-white text-xl mb-3">{item.title}</h3>
                                <p className="text-neutral-300 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* IMPORT & EXPORT */}
            <section id="import-export" className="py-16 md:py-20 bg-neutral-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            {
                                title: 'IMPORT',
                                desc: 'Solusi untuk kebutuhan barang dari luar negeri.',
                                img: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop',
                            },
                            {
                                title: 'EXPORT',
                                desc: 'Solusi untuk mengirim produk ke pasar internasional.',
                                img: 'https://images.unsplash.com/photo-1493946740644-2d8a1f1a6aff?q=80&w=2090&auto=format&fit=crop',
                            },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 group">
                                <div className="h-64 overflow-hidden relative">
                                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors z-10"></div>
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                                <div className="p-6 md:p-8 text-center">
                                    <h2 className="mb-4">{item.title}</h2>
                                    <p className="text-neutral-600 mb-6 md:mb-8 text-base md:text-lg">{item.desc}</p>
                                    <Button href={getWhatsappLink(siteConfig.whatsappMessages.service(item.title))} variant="primary" className="w-full sm:w-auto">
                                        Konsultasikan Kebutuhan Anda
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SHIPPING SOLUTIONS */}
            <section className="py-16 md:py-20 bg-primary-light text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Solusi Pengiriman"
                        subtitle="Pilihan metode pengiriman yang disesuaikan dengan kebutuhan Anda."
                        light
                    />
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
                        {shippingSolutions.map((solution, idx) => (
                            <div key={idx} className="flex flex-col items-center p-4 md:p-6 rounded-xl bg-primary border border-primary-light hover:border-accent transition-colors duration-300">
                                <solution.icon className="w-10 h-10 md:w-12 md:h-12 text-accent mb-3 md:mb-4" />
                                <h4 className="font-bold text-white text-center text-sm md:text-base">{solution.title}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TARGET CUSTOMER */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="mb-8 md:mb-12">Siapa yang Kami Layani?</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {targetCustomers.map((target, idx) => (
                            <div key={idx} className="p-6 md:p-8 rounded-xl bg-neutral-50 border border-neutral-100 flex flex-col items-center justify-center">
                                <target.icon className="w-10 h-10 md:w-12 md:h-12 text-primary mb-3 md:mb-4" />
                                <h4 className="font-bold text-base md:text-lg text-primary">{target.title}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <CTA
                title="Siap Mengirim Barang Anda ke Tujuan?"
                subtitle="Konsultasikan kebutuhan import, export, dan logistik internasional Anda bersama PT. Pressti Asia Cargo."
                buttonText="Hubungi Kami Sekarang"
            />
        </>
    );
};

export default Home;
