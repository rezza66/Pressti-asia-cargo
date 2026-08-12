import React from 'react';
import {
    Building2,
    Target,
    ShieldCheck,
    Lightbulb,
    Package,
    Briefcase,
    CheckCircle2,
    Users,
    MessageSquare,
    HeartHandshake
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import CTA from '../components/ui/CTA';
import { getWhatsappLink } from '../data/config';

const coreValues = [
    { title: 'Professional', icon: Briefcase, desc: 'Bekerja dengan standar tinggi dan keahlian di bidang logistik.' },
    { title: 'Reliable', icon: ShieldCheck, desc: 'Dapat diandalkan untuk memastikan barang Anda aman sampai tujuan.' },
    { title: 'Transparent', icon: Lightbulb, desc: 'Proses dan biaya yang jelas tanpa ada yang ditutup-tutupi.' },
    { title: 'Responsive', icon: MessageSquare, desc: 'Cepat tanggap dalam melayani dan menjawab kebutuhan Anda.' },
    { title: 'Customer-focused', icon: HeartHandshake, desc: 'Mengutamakan kepuasan dan kesuksesan bisnis pelanggan.' }
];

const missionCards = [
    {
        icon: Target,
        title: 'Our Mission',
        desc: 'Menjadi mitra logistik terpercaya yang mempermudah proses import dan export, serta mendukung pertumbuhan bisnis pelanggan melalui layanan pengiriman yang cepat, aman, dan efisien.',
        borderColor: 'border-primary',
        iconBg: 'bg-primary/10',
        iconColor: 'text-primary',
    },
    {
        icon: ShieldCheck,
        title: 'Our Commitment',
        desc: 'Kami berkomitmen untuk selalu menjaga integritas, memberikan transparansi dalam setiap proses, dan memastikan barang Anda tiba di tujuan dengan kondisi sempurna dan tepat waktu.',
        borderColor: 'border-accent',
        iconBg: 'bg-accent/10',
        iconColor: 'text-accent',
    },
    {
        icon: Users,
        title: 'Our Approach',
        desc: 'Kami menggunakan pendekatan personal untuk setiap klien. Kami mendengarkan kebutuhan Anda, merancang rute dan metode pengiriman terbaik, serta memberikan solusi logistik yang paling sesuai.',
        borderColor: 'border-primary',
        iconBg: 'bg-primary/10',
        iconColor: 'text-primary',
    },
];

const About = () => {
    return (
        <>
            <PageHero
                title="Partner Logistik Internasional Anda"
                subtitle="PT. Pressti Asia Cargo hadir sebagai mitra untuk membantu kebutuhan import, export, dan logistik internasional."
                bgImage="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2070&auto=format&fit=crop"
            />

            {/* COMPANY OVERVIEW */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="lg:w-1/2">
                            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                                <Building2 className="w-8 h-8" />
                            </div>
                            <h2 className="mb-4 md:mb-6">Company Overview</h2>
                            <p className="text-neutral-600 text-base md:text-lg leading-relaxed mb-6">
                                PT. Pressti Asia Cargo adalah perusahaan yang bergerak di bidang logistik internasional, melayani jasa import, export, dan freight forwarding. Kami berdedikasi untuk memberikan solusi pengiriman yang efisien dan aman bagi berbagai kalangan, mulai dari UMKM, perusahaan, distributor, hingga pelanggan personal.
                            </p>
                            <p className="text-neutral-600 text-base md:text-lg leading-relaxed">
                                Dengan pemahaman mendalam tentang regulasi kepabeanan dan jaringan logistik global, kami memastikan setiap proses pengiriman berjalan lancar, sehingga Anda dapat fokus pada pengembangan bisnis Anda.
                            </p>
                        </div>
                        <div className="lg:w-1/2 w-full">
                            <div className="rounded-2xl overflow-hidden shadow-2xl aspect-video bg-neutral-200 relative">
                                <img
                                    src="https://images.unsplash.com/photo-1586528116311-ad8ed7c80a30?q=80&w=2070&auto=format&fit=crop"
                                    alt="Logistics Operations"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* MISSION, COMMITMENT, APPROACH */}
            <section className="py-16 md:py-20 bg-neutral-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                        {missionCards.map((card, idx) => (
                            <div key={idx} className={`bg-white p-6 md:p-8 rounded-2xl shadow-card border-t-4 ${card.borderColor}`}>
                                <div className={`w-12 h-12 md:w-14 md:h-14 ${card.iconBg} rounded-lg flex items-center justify-center ${card.iconColor} mb-4 md:mb-6`}>
                                    <card.icon className="w-6 h-6 md:w-7 md:h-7" />
                                </div>
                                <h3 className="text-xl md:text-2xl mb-3 md:mb-4">{card.title}</h3>
                                <p className="text-neutral-600 leading-relaxed text-sm md:text-base">{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CORE VALUES */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Core Values"
                        subtitle="Nilai-nilai utama yang menjadi landasan kami dalam melayani setiap pelanggan."
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                        {coreValues.map((value, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center p-6 rounded-xl bg-neutral-50 border border-neutral-100 hover:border-accent hover:shadow-md transition-all duration-300">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary mb-4 shadow-sm">
                                    <value.icon className="w-6 h-6" />
                                </div>
                                <h4 className="font-bold text-primary mb-2">{value.title}</h4>
                                <p className="text-sm text-neutral-600">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* OUR SERVICES SUMMARY */}
            <section className="py-16 md:py-20 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-white mb-4 md:mb-6">Our Services</h2>
                            <p className="text-neutral-300 text-base md:text-lg leading-relaxed mb-6 md:mb-8">
                                Kami menyediakan solusi logistik menyeluruh yang dirancang untuk memenuhi berbagai kebutuhan pengiriman internasional Anda.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    'Jasa Import & Export Barang',
                                    'Customs Clearance',
                                    'Air Freight & Sea Freight',
                                    'LCL & FCL Cargo',
                                    'Door to Door Service'
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-accent shrink-0" />
                                        <span className="text-base md:text-lg">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:w-1/2 w-full">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-primary-light p-6 rounded-xl border border-white/10 flex flex-col items-center text-center">
                                    <Package className="w-8 h-8 md:w-10 md:h-10 text-accent mb-3" />
                                    <span className="font-semibold text-sm md:text-base">Logistik Komersial</span>
                                </div>
                                <div className="bg-primary-light p-6 rounded-xl border border-white/10 flex flex-col items-center text-center">
                                    <Users className="w-8 h-8 md:w-10 md:h-10 text-accent mb-3" />
                                    <span className="font-semibold text-sm md:text-base">Logistik Personal</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTA
                title="Siap Memulai Pengiriman Anda?"
                buttonText="Diskusikan Kebutuhan Logistik Anda"
            />
        </>
    );
};

export default About;
