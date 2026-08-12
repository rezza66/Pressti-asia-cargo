export const siteConfig = {
    companyName: "PT. PRESSTI ASIA CARGO",
    tagline: "Mitra Logistik Internasional yang Cepat, Aman, dan Terpercaya.",
    contact: {
        address: "Jl. Raya Lenteng Agung Kav. 22 No. 20\nJakarta Selatan 12610\nIndonesia",
        whatsapp1: "6281111119699",
        whatsapp1Display: "0811-1111-9699",
        whatsapp2: "6285355285421",
        whatsapp2Display: "0853-5528-5421",
        email: "Hermanpressticargo82@gmail.com"
    },
    whatsappMessages: {
        general: "Halo PT. Pressti Asia Cargo, saya ingin berkonsultasi mengenai kebutuhan import/export.",
        service: (serviceName) => `Halo PT. Pressti Asia Cargo, saya ingin konsultasi mengenai layanan ${serviceName}.`
    }
};

export const getWhatsappLink = (message = siteConfig.whatsappMessages.general, number = siteConfig.contact.whatsapp1) => {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};
