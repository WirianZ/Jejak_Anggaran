import { Archive, History, LayoutDashboard, Settings, Users, FileText } from 'lucide-react';

// Menu sidebar pegawai. `siap: false` = halamannya belum dibuat, tampil nonaktif dengan label "Segera".
// Setelah halaman dan route-nya ada, ubah menjadi `siap: true`.
export const MENU_PEGAWAI = [
    { id: 'dashboard', label: 'Dashboard', href: '/dashboard/pegawai', ikon: LayoutDashboard, siap: true },
    { id: 'pegawai', label: 'Manajemen Pegawai', href: '/dashboard/pegawai/manajemen-pegawai', ikon: Users, siap: false },
    { id: 'surat', label: 'Manajemen Surat', href: '/dashboard/pegawai/manajemen-surat', ikon: FileText, siap: false },
    { id: 'arsip', label: 'Arsip Surat', href: '/dashboard/pegawai/arsip-surat', ikon: Archive, siap: false },
    { id: 'aktivitas', label: 'Aktivitas', href: '/dashboard/pegawai/aktivitas', ikon: History, siap: false },
    { id: 'pengaturan', label: 'Pengaturan', href: '/dashboard/pegawai/pengaturan', ikon: Settings, siap: false },
];