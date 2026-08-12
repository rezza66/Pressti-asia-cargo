import React from 'react';
import { Ship, Plane, Package, ArrowRight } from 'lucide-react';

const DesignSystemPreview = () => {
    return (
        <div className="min-h-screen bg-neutral-100 p-8 md:p-16">
            <div className="max-w-5xl mx-auto space-y-16">

                {/* Header */}
                <div className="border-b border-neutral-300 pb-8">
                    <h1 className="text-primary mb-2">Design System Preview</h1>
                    <p className="text-neutral-800">PT. PRESSTI ASIA CARGO - Visual Language & Components</p>
                </div>

                {/* Colors */}
                <section>
                    <h2 className="mb-6">Colors</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="space-y-2">
                            <div className="h-24 rounded-xl bg-primary shadow-sm"></div>
                            <p className="font-medium">Primary (Navy)</p>
                            <p className="text-sm text-neutral-800">#0A192F</p>
                        </div>
                        <div className="space-y-2">
                            <div className="h-24 rounded-xl bg-accent shadow-sm"></div>
                            <p className="font-medium">Accent (Gold/Orange)</p>
                            <p className="text-sm text-neutral-800">#F59E0B</p>
                        </div>
                        <div className="space-y-2">
                            <div className="h-24 rounded-xl bg-neutral-100 border border-neutral-200 shadow-sm"></div>
                            <p className="font-medium">Neutral (Light Gray)</p>
                            <p className="text-sm text-neutral-800">#F3F4F6</p>
                        </div>
                        <div className="space-y-2">
                            <div className="h-24 rounded-xl bg-white border border-neutral-200 shadow-sm"></div>
                            <p className="font-medium">Secondary (White)</p>
                            <p className="text-sm text-neutral-800">#FFFFFF</p>
                        </div>
                    </div>
                </section>

                {/* Typography */}
                <section>
                    <h2 className="mb-6">Typography (Inter)</h2>
                    <div className="space-y-6 bg-white p-8 rounded-xl shadow-card">
                        <div>
                            <h1 className="mb-2">Heading 1 - Hero Title</h1>
                            <p className="text-sm text-neutral-800">4xl to 6xl, Bold, Primary Color</p>
                        </div>
                        <div>
                            <h2 className="mb-2">Heading 2 - Section Title</h2>
                            <p className="text-sm text-neutral-800">3xl to 4xl, Bold, Primary Color</p>
                        </div>
                        <div>
                            <h3 className="mb-2">Heading 3 - Card Title</h3>
                            <p className="text-sm text-neutral-800">xl to 2xl, Bold, Primary Color</p>
                        </div>
                        <div>
                            <p className="mb-2">Body Text - This is how a normal paragraph looks. It is designed to be highly readable with a comfortable line height and a neutral dark gray color that is easier on the eyes than pure black.</p>
                            <p className="text-sm text-neutral-800">Base to lg, Normal, Neutral 800</p>
                        </div>
                    </div>
                </section>

                {/* Buttons */}
                <section>
                    <h2 className="mb-6">Buttons & CTAs</h2>
                    <div className="flex flex-wrap gap-4 bg-white p-8 rounded-xl shadow-card">
                        <button className="btn-primary">
                            Konsultasi via WhatsApp
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button className="btn-secondary">
                            Lihat Layanan Kami
                        </button>
                    </div>
                </section>

                {/* Cards & Icons */}
                <section>
                    <h2 className="mb-6">Cards & UI Elements</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="card group cursor-pointer">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <Ship className="w-6 h-6" />
                            </div>
                            <h3 className="mb-3">Sea Freight</h3>
                            <p className="text-sm">Solusi pengiriman jalur laut yang efisien untuk kargo skala besar (FCL & LCL).</p>
                        </div>
                        <div className="card group cursor-pointer">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <Plane className="w-6 h-6" />
                            </div>
                            <h3 className="mb-3">Air Freight</h3>
                            <p className="text-sm">Pengiriman udara super cepat untuk barang mendesak dan bernilai tinggi.</p>
                        </div>
                        <div className="card group cursor-pointer">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <Package className="w-6 h-6" />
                            </div>
                            <h3 className="mb-3">Customs Clearance</h3>
                            <p className="text-sm">Pengurusan dokumen kepabeanan yang cepat, aman, dan tanpa hambatan.</p>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default DesignSystemPreview;
