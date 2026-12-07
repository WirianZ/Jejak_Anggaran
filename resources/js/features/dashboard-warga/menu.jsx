import { FileSearch, FileText, Home, LifeBuoy, Settings } from 'lucide-react';

// Jam layanan desa. Ganti dengan jam sebenarnya.
export const JAM_LAYANAN = 'XX:XX - XX:XX WIB';

// Menu sidebar warga. `id` dicocokkan dengan prop `halaman` pada DashboardNavbar untuk menandai menu yang aktif.
// `siap: false` = halamannya belum dibuat, tampil nonaktif dengan label "Segera".
// Menu baru tinggal ditambahkan di sini.
export const MENU_WARGA = [
    { id: 'dashboard', label: 'Beranda', href: '/dashboard', ikon: Home, siap: true },
    { id: 'surat', label: 'Surat Saya', href: '/dashboard#dokumen-surat', ikon: FileText, siap: true },
    { id: 'lacak', label: 'Lacak Permohonan', href: '/#lacak-berkas', ikon: FileSearch, siap: true },
    { id: 'bantuan', label: 'Bantuan', href: '/#faq', ikon: LifeBuoy, siap: true },
    // Sementara mengarah ke halaman profil (informasi pribadi, keamanan, preferensi). Ganti bila halaman pengaturan terpisah sudah ada.
    { id: 'profil', label: 'Pengaturan', href: '/profile', ikon: Settings, siap: true },
];
