import { Package, Globe, FileCheck, Truck, Plane, Ship, Boxes, Container, Building2, User, Headset } from 'lucide-react';

export const servicesList = [
    {
        title: 'Jasa Import Barang',
        desc: 'Solusi pengiriman barang dari luar negeri ke Indonesia dengan proses yang transparan dan aman.',
        benefit: 'Terima beres tanpa pusing urus dokumen rumit.',
        icon: Package
    },
    {
        title: 'Jasa Export Barang',
        desc: 'Bawa produk lokal Anda ke pasar global dengan layanan pengiriman internasional yang handal.',
        benefit: 'Jangkau pasar dunia dengan biaya pengiriman kompetitif.',
        icon: Globe
    },
    {
        title: 'Customs Clearance',
        desc: 'Pengurusan dokumen kepabeanan (bea cukai) yang cepat dan sesuai regulasi yang berlaku.',
        benefit: 'Bebas dari risiko barang tertahan di pelabuhan.',
        icon: FileCheck
    },
    {
        title: 'Door to Door Service',
        desc: 'Penjemputan barang dari alamat pengirim hingga diantar langsung ke alamat penerima.',
        benefit: 'Sangat praktis, hemat waktu dan tenaga Anda.',
        icon: Truck
    },
    {
        title: 'Air Freight',
        desc: 'Pengiriman kargo via udara untuk barang yang membutuhkan waktu pengiriman sangat cepat.',
        benefit: 'Barang tiba dalam hitungan hari, cocok untuk barang mendesak.',
        icon: Plane
    },
    {
        title: 'Sea Freight',
        desc: 'Pengiriman kargo via laut yang sangat efisien untuk barang dengan volume dan berat yang besar.',
        benefit: 'Solusi paling hemat untuk pengiriman skala besar.',
        icon: Ship
    },
    {
        title: 'LCL Cargo',
        desc: 'Less than Container Load. Pengiriman barang tanpa harus menyewa satu kontainer penuh.',
        benefit: 'Bayar hanya sesuai dengan volume barang yang Anda kirim.',
        icon: Boxes
    },
    {
        title: 'FCL Cargo',
        desc: 'Full Container Load. Penyewaan satu kontainer penuh khusus untuk barang Anda sendiri.',
        benefit: 'Lebih aman dan tidak tercampur dengan barang milik orang lain.',
        icon: Container
    },
    {
        title: 'Pengiriman Komersial',
        desc: 'Layanan logistik B2B untuk kebutuhan suplai bahan baku, mesin, atau produk jadi perusahaan.',
        benefit: 'Rantai pasok bisnis Anda berjalan lancar tanpa hambatan.',
        icon: Building2
    },
    {
        title: 'Pengiriman Personal',
        desc: 'Layanan pengiriman barang pribadi, pindahan, atau belanjaan dari luar negeri.',
        benefit: 'Aman dan terpercaya untuk barang berharga milik Anda.',
        icon: User
    }
];

export const serviceHighlights = [
    { name: 'Import & Export', icon: Globe },
    { name: 'Air Freight', icon: Plane },
    { name: 'Sea Freight', icon: Ship },
    { name: 'Customs Clearance', icon: FileCheck },
    { name: 'Door to Door', icon: Truck },
    { name: 'LCL & FCL', icon: Package },
];

export const shippingSolutions = [
    { title: 'Air Freight', icon: Plane },
    { title: 'Sea Freight', icon: Ship },
    { title: 'LCL', icon: Boxes },
    { title: 'FCL', icon: Container },
    { title: 'Door to Door', icon: Truck },
];
