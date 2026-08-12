import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import ContactForm from '../components/ui/ContactForm';
import { siteConfig, getWhatsappLink } from '../data/config';

const contactInfo = [
    {
        icon: MapPin,
        title: 'Alamat Kantor',
        content: (
            <p className="text-neutral-600 whitespace-pre-line leading-relaxed text-sm sm:text-base">
                {siteConfig.contact.address}
            </p>
        ),
    },
    {
        icon: Phone,
        title: 'WhatsApp / Telepon',
        content: (
            <div className="flex flex-col gap-1">
                <a href={getWhatsappLink(siteConfig.whatsappMessages.general, siteConfig.contact.whatsapp1)} className="text-neutral-600 hover:text-accent transition-colors text-sm sm:text-base">
                    {siteConfig.contact.whatsapp1Display}
                </a>
                <a href={getWhatsappLink(siteConfig.whatsappMessages.general, siteConfig.contact.whatsapp2)} className="text-neutral-600 hover:text-accent transition-colors text-sm sm:text-base">
                    {siteConfig.contact.whatsapp2Display}
                </a>
            </div>
        ),
    },
    {
        icon: Mail,
        title: 'Email',
        content: (
            <a href={`mailto:${siteConfig.contact.email}`} className="text-neutral-600 hover:text-accent transition-colors text-sm sm:text-base break-all">
                {siteConfig.contact.email}
            </a>
        ),
    },
];

const Contact = () => {
    return (
        <>
            <PageHero
                title="Siap Mengirim Barang Anda?"
                subtitle="Konsultasikan kebutuhan import, export, dan logistik internasional Anda bersama PT. Pressti Asia Cargo."
                bgImage="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop"
            />

            {/* CONTACT INFO & FORM */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

                        {/* Contact Information */}
                        <div className="lg:w-1/3">
                            <h2 className="mb-6 md:mb-8">Informasi Kontak</h2>
                            <p className="text-neutral-600 mb-8 md:mb-10 leading-relaxed text-base md:text-lg">
                                Tim kami siap membantu Anda memberikan solusi logistik terbaik. Hubungi kami melalui kontak di bawah ini atau isi form untuk mendapatkan penawaran harga.
                            </p>

                            <div className="space-y-6 md:space-y-8">
                                {contactInfo.map((info, idx) => (
                                    <div key={idx} className="flex items-start gap-4">
                                        <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                                            <info.icon className="w-5 h-5 md:w-6 md:h-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-primary mb-1 md:mb-2">{info.title}</h4>
                                            {info.content}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:w-2/3">
                            <ContactForm />
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
};

export default Contact;
