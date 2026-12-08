import { BookOpen, Building2, CircleHelp, FileText, HardHat, LayoutDashboard, Mails, MapPinned, MessageSquareWarning, ShieldAlert, Users } from 'lucide-react';

// Menu sidebar pegawai. `grup` = judul kelompok di sidebar (urutan kelompok mengikuti kemunculan pertama).
// `siap: false` = halamannya belum dibuat, tampil nonaktif dengan label "Segera".
// Setelah halaman dan route-nya ada, ubah menjadi `siap: true`.
// Catatan: id 'dashboard' dan 'surat' dipakai oleh prop `aktif` di halaman (EmployeeLayout), jangan diganti.
export const MENU_PEGAWAI = [
    { id: 'dashboard', grup: 'Utama', label: 'Dashboard', href: '/dashboard/pegawai', ikon: LayoutDashboard, siap: true },

    { id: 'surat', grup: 'Pelayanan', label: 'Meja Kerja Surat', href: '/dashboard/pegawai/manajemen-surat', ikon: Mails, siap: true },
    { id: 'pengaduan', grup: 'Pelayanan', label: 'Pengaduan', href: '/dashboard/pegawai/pengaduan', ikon: MessageSquareWarning, siap: false },
    { id: 'aduan-anti-pungli', grup: 'Pelayanan', label: 'Aduan & Anti Pungli', href: '/dashboard/pegawai/aduan-anti-pungli', ikon: ShieldAlert, siap: false },

    { id: 'proyek-audit', grup: 'Pengawasan', label: 'Proyek Fisik & Audit', href: '/dashboard/pegawai/proyek-audit', ikon: HardHat, siap: false },

    { id: 'buku-kas', grup: 'Keuangan', label: 'Buku Kas', href: '/dashboard/pegawai/buku-kas', ikon: BookOpen, siap: false },

    { id: 'master-user', grup: 'Manajemen', label: 'Master User', href: '/dashboard/pegawai/master-user', ikon: Users, siap: false },

    { id: 'master-jenis-surat', grup: 'Konfigurasi', label: 'Master Jenis Surat', href: '/dashboard/pegawai/master-jenis-surat', ikon: FileText, siap: false },
    { id: 'wilayah-dusun', grup: 'Konfigurasi', label: 'Wilayah Dusun', href: '/dashboard/pegawai/wilayah-dusun', ikon: MapPinned, siap: false },
    { id: 'profil-desa', grup: 'Konfigurasi', label: 'Profil Desa', href: '/dashboard/pegawai/profil-desa', ikon: Building2, siap: false },

    { id: 'faq', grup: 'Bantuan', label: 'FAQ', href: '/dashboard/pegawai/faq', ikon: CircleHelp, siap: false },
];

// [{ grup: 'Utama', menu: [...] }, ...] untuk dirender sidebar.
export function kelompokkanMenu(menu = MENU_PEGAWAI) {
    const hasil = [];
    for (const m of menu) {
        const ada = hasil.find((g) => g.grup === m.grup);
        if (ada) ada.menu.push(m);
        else hasil.push({ grup: m.grup, menu: [m] });
    }
    return hasil;
}
