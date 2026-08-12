import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { getWhatsappLink } from '../../data/config';
import Button from './Button';

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        service: 'Import',
        origin: '',
        destination: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const text = `Halo PT. Pressti Asia Cargo, saya ingin request quote dengan detail berikut:
Nama: ${formData.name}
Perusahaan: ${formData.company}
Email: ${formData.email}
No HP/WA: ${formData.phone}
Layanan: ${formData.service}
Asal: ${formData.origin}
Tujuan: ${formData.destination}
Pesan: ${formData.message}`;

        window.open(getWhatsappLink(text), '_blank');
    };

    const inputClasses = 'w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none';

    return (
        <div className="bg-white p-8 rounded-2xl shadow-card border border-neutral-200">
            <h3 className="text-2xl mb-6">Request a Quote</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">Nama Lengkap *</label>
                        <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className={inputClasses} placeholder="John Doe" />
                    </div>
                    <div>
                        <label htmlFor="company" className="block text-sm font-medium text-neutral-700 mb-2">Nama Perusahaan</label>
                        <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className={inputClasses} placeholder="PT. Maju Mundur" />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">Email *</label>
                        <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className={inputClasses} placeholder="john@example.com" />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">Phone / WhatsApp *</label>
                        <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} className={inputClasses} placeholder="081234567890" />
                    </div>
                </div>

                <div>
                    <label htmlFor="service" className="block text-sm font-medium text-neutral-700 mb-2">Layanan yang Dibutuhkan *</label>
                    <select id="service" name="service" required value={formData.service} onChange={handleChange} className={`${inputClasses} bg-white`}>
                        <option value="Import">Import Service</option>
                        <option value="Export">Export Service</option>
                        <option value="Customs Clearance">Customs Clearance</option>
                        <option value="Air Freight">Air Freight</option>
                        <option value="Sea Freight">Sea Freight</option>
                        <option value="Door to Door">Door to Door</option>
                    </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="origin" className="block text-sm font-medium text-neutral-700 mb-2">Negara/Kota Asal *</label>
                        <input type="text" id="origin" name="origin" required value={formData.origin} onChange={handleChange} className={inputClasses} placeholder="Guangzhou, China" />
                    </div>
                    <div>
                        <label htmlFor="destination" className="block text-sm font-medium text-neutral-700 mb-2">Negara/Kota Tujuan *</label>
                        <input type="text" id="destination" name="destination" required value={formData.destination} onChange={handleChange} className={inputClasses} placeholder="Jakarta, Indonesia" />
                    </div>
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">Detail Barang / Pesan Tambahan *</label>
                    <textarea id="message" name="message" required value={formData.message} onChange={handleChange} rows="4" className={`${inputClasses} resize-none`} placeholder="Jelaskan jenis barang, dimensi, berat, dll..."></textarea>
                </div>

                <Button type="submit" variant="primary" size="lg" fullWidth icon={Send}>
                    Request a Quote
                </Button>
            </form>
        </div>
    );
};

export default ContactForm;
