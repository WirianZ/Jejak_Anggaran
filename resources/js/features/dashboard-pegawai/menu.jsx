import { BookOpen, Building2, CircleHelp, FileText, HardHat, LayoutDashboard, Mails, MapPinned, MessageSquareWarning, Users } from 'lucide-react';

// Menu sidebar pegawai. `grup` = judul kelompok di sidebar (urutan kelompok mengikuti kemunculan pertama).
// `siap: false` = halamannya belum dibuat, tampil nonaktif dengan label "Segera".
// Setelah halaman dan route-nya ada, ubah menjadi `siap: true`.
// Catatan: id 'dashboard' dan 'surat' dipakai oleh prop `aktif` di halaman (EmployeeLayout), jangan diganti.
export const MENU_PEGAWAI = [
    { id: 'dashboard', grup: 'Ringkasan', label: 'Dashboard', href: '/dashboard/pegawai', ikon: LayoutDashboard, siap: true },

    { id: 'surat', grup: 'Pelayanan & Aduan', label: 'Meja Kerja Surat', href: '/dashboard/pegawai/manajemen-surat', ikon: Mails, siap: true },
    { id: 'pengaduan', grup: 'Pelayanan & Aduan', label: 'Pengaduan', href: '/dashboard/pegawai/pengaduan', ikon: MessageSquareWarning, siap: true },

    { id: 'proyek-audit', grup: 'Pembangunan & Keuangan', label: 'Proyek Fisik & Audit', href: '/dashboard/pegawai/proyek-audit', ikon: HardHat, siap: true },
    { id: 'buku-kas', grup: 'Pembangunan & Keuangan', label: 'Buku Kas', href: '/dashboard/pegawai/buku-kas', ikon: BookOpen, siap: true },

    { id: 'master-user', grup: 'Data Master & Profil', label: 'Master User', href: '/dashboard/pegawai/master-user', ikon: Users, siap: true },
    { id: 'master-jenis-surat', grup: 'Data Master & Profil', label: 'Master Jenis Surat', href: '/dashboard/pegawai/master-jenis-surat', ikon: FileText, siap: true },
    { id: 'wilayah-dusun', grup: 'Data Master & Profil', label: 'Wilayah Dusun', href: '/dashboard/pegawai/wilayah-dusun', ikon: MapPinned, siap: true },
    { id: 'profil-desa', grup: 'Data Master & Profil', label: 'Profil Desa', href: '/dashboard/pegawai/profil-desa', ikon: Building2, siap: true },
    { id: 'faq', grup: 'Data Master & Profil', label: 'FAQ', href: '/dashboard/pegawai/faq', ikon: CircleHelp, siap: true },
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
