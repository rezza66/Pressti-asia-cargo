import React from 'react';
import { MessageCircle } from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import FAQAccordion from '../components/ui/FAQAccordion';
import Button from '../components/ui/Button';
import { getWhatsappLink } from '../data/config';
import { faqData } from '../data/faq';

const Faq = () => {
    return (
        <>
            <PageHero
                title="Frequently Asked Questions"
                subtitle="Temukan jawaban atas pertanyaan umum seputar layanan logistik, import, dan export PT. Pressti Asia Cargo."
                bgImage="https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=2070&auto=format&fit=crop"
            />

            {/* FAQ ACCORDION */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FAQAccordion items={faqData} variant="styled" />
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 md:py-24 bg-neutral-100 text-center">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-6 md:mb-8">
                        <MessageCircle className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                    <h2 className="text-primary mb-4 md:mb-6 text-2xl sm:text-3xl md:text-4xl">Masih memiliki pertanyaan?</h2>
                    <p className="text-neutral-600 text-base sm:text-lg mb-8 md:mb-10">
                        Hubungi tim kami melalui WhatsApp untuk mendapatkan informasi lebih lanjut atau penawaran harga.
                    </p>
                    <Button href={getWhatsappLink()} variant="primary" size="lg" className="w-full sm:w-auto">
                        Hubungi via WhatsApp
                    </Button>
                </div>
            </section>
        </>
    );
};

export default Faq;
