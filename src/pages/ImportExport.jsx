import React from 'react';
import {
    Package,
    Globe,
    FileCheck,
    Truck,
    Plane,
    Ship,
    Boxes,
    Container,
    CheckCircle2,
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import FAQAccordion from '../components/ui/FAQAccordion';
import CTA from '../components/ui/CTA';
import { importExportFaqData } from '../data/faq';

const coreServices = [
    {
        icon: Package,
        title: 'Import Service',
        desc: 'Solusi lengkap untuk mendatangkan barang dari luar negeri ke Indonesia. Kami memastikan proses import berjalan lancar, aman, dan sesuai dengan regulasi yang berlaku di Indonesia.',
    },
    {
        icon: Globe,
        title: 'Export Service',
        desc: 'Bawa produk Anda ke pasar internasional dengan mudah. Kami membantu mendistribusikan barang Anda ke berbagai negara tujuan dengan jaringan logistik global yang handal.',
    },
    {
        icon: FileCheck,
        title: 'Customs Clearance',
        desc: 'Pengurusan dokumen kepabeanan seringkali menjadi kendala utama. Tim ahli kami siap menangani seluruh proses bea cukai agar barang Anda tidak tertahan dan proses pengiriman tepat waktu.',
    },
    {
        icon: Truck,
        title: 'Door to Door Service',
        desc: 'Layanan terima beres. Kami menjemput barang dari lokasi pengirim di negara asal dan mengantarkannya langsung ke depan pintu Anda. Sangat praktis dan menghemat waktu Anda.',
    },
];

const airFreightFeatures = [
    'Pengiriman melalui udara',
    'Lebih cepat sampai ke tujuan',
    'Cocok untuk kebutuhan tertentu (barang mendesak atau bernilai tinggi)',
];

const seaFreightFeatures = [
    'Pengiriman melalui kapal laut',
    'Cocok untuk cargo melalui laut',
    'Kapasitas besar untuk pengiriman skala masif',
];

const ImportExport = () => {
    return (
        <>
            <PageHero
                title="Import & Export Tanpa Ribet"
                subtitle="Fokus pada bisnis Anda, biarkan kami yang mengurus kerumitan logistik internasional, dokumen kepabeanan, dan pengiriman barang Anda."
                bgImage="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop"
            />

            {/* CORE SERVICES */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                        {coreServices.map((service, idx) => (
                            <div key={idx} className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                                    <service.icon className="w-7 h-7 sm:w-8 sm:h-8" />
                                </div>
                                <div>
                                    <h3 className="text-xl sm:text-2xl mb-2 sm:mb-3">{service.title}</h3>
                                    <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">{service.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* AIR FREIGHT VS SEA FREIGHT */}
            <section className="py-16 md:py-20 bg-neutral-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Pilih Jalur Pengiriman Anda"
                        subtitle="Kami menyediakan opsi pengiriman udara dan laut yang dapat disesuaikan dengan prioritas dan kebutuhan kargo Anda."
                    />

                    <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
                        {/* Air Freight */}
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-card border-t-4 border-accent">
                            <div className="flex items-center gap-4 mb-4 md:mb-6">
                                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                    <Plane className="w-6 h-6 md:w-8 md:h-8" />
                                </div>
                                <h3 className="text-xl md:text-2xl">Air Freight</h3>
                            </div>
                            <ul className="space-y-3 md:space-y-4">
                                {airFreightFeatures.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-accent shrink-0" />
                                        <span className="text-neutral-700 text-sm md:text-base">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Sea Freight */}
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-card border-t-4 border-primary">
                            <div className="flex items-center gap-4 mb-4 md:mb-6">
                                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                    <Ship className="w-6 h-6 md:w-8 md:h-8" />
                                </div>
                                <h3 className="text-xl md:text-2xl">Sea Freight</h3>
                            </div>
                            <ul className="space-y-3 md:space-y-4">
                                {seaFreightFeatures.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-primary shrink-0" />
                                        <span className="text-neutral-700 text-sm md:text-base">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* LCL VS FCL */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading
                        title="Memahami LCL & FCL"
                        subtitle="Istilah umum dalam pengiriman laut (Sea Freight) yang perlu Anda ketahui."
                    />

                    <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
                        <div className="bg-neutral-50 p-6 md:p-8 rounded-2xl border border-neutral-200">
                            <div className="flex items-center gap-4 mb-4">
                                <Boxes className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                                <h3 className="text-xl md:text-2xl text-primary">LCL (Less than Container Load)</h3>
                            </div>
                            <p className="text-neutral-600 mb-4 md:mb-6 font-medium text-sm md:text-base">"Berbagi Kontainer"</p>
                            <p className="text-neutral-600 leading-relaxed text-sm md:text-base">
                                Barang Anda akan digabungkan dengan barang milik orang lain dalam satu kontainer. Anda hanya membayar ruang sesuai dengan seberapa besar barang Anda. Sangat cocok jika barang Anda tidak cukup banyak untuk memenuhi satu kontainer penuh.
                            </p>
                        </div>

                        <div className="bg-neutral-50 p-6 md:p-8 rounded-2xl border border-neutral-200">
                            <div className="flex items-center gap-4 mb-4">
                                <Container className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                                <h3 className="text-xl md:text-2xl text-primary">FCL (Full Container Load)</h3>
                            </div>
                            <p className="text-neutral-600 mb-4 md:mb-6 font-medium text-sm md:text-base">"Sewa Satu Kontainer Penuh"</p>
                            <p className="text-neutral-600 leading-relaxed text-sm md:text-base">
                                Anda menyewa seluruh ruang dalam satu kontainer khusus untuk barang Anda sendiri, tanpa dicampur dengan barang orang lain. Cocok untuk pengiriman skala besar dan memberikan keamanan ekstra karena kontainer disegel khusus untuk Anda.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 md:py-20 bg-neutral-100">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SectionHeading title="Pertanyaan yang Sering Diajukan" />
                    <FAQAccordion items={importExportFaqData} variant="simple" />
                </div>
            </section>

            <CTA
                title="Belum tahu layanan yang tepat?"
                subtitle="Hubungi tim PT. Pressti Asia Cargo untuk konsultasi."
                buttonText="Konsultasi Sekarang"
                variant="primary"
                buttonVariant="primary"
            />
        </>
    );
};

export default ImportExport;
