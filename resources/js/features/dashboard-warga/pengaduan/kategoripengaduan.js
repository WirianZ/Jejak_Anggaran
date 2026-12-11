import { HardHat, Users, ShieldAlert, Leaf, HeartHandshake, MessageSquare } from 'lucide-react';

// Kategori pengaduan warga. `pungli: true` memunculkan kolom tambahan khusus laporan pungli.
// TODO(backend): samakan nilai `id`/`nama` dengan kategori di tabel pengaduan (daftar pegawai: lihat KATEGORI_PENGADUAN).
export const KATEGORI = [
    { id: 'infrastruktur', nama: 'Infrastruktur', contoh: 'Jalan, jembatan, saluran', ikon: HardHat },
    { id: 'pelayanan', nama: 'Pelayanan Publik', contoh: 'Layanan kantor desa', ikon: Users },
    { id: 'pungli', nama: 'Pungutan Liar (Pungli)', contoh: 'Pungutan di luar aturan', ikon: ShieldAlert, pungli: true },
    { id: 'lingkungan', nama: 'Lingkungan', contoh: 'Sampah, limbah, banjir', ikon: Leaf },
    { id: 'bansos', nama: 'Bantuan Sosial', contoh: 'Penyaluran bantuan', ikon: HeartHandshake },
    { id: 'lainnya', nama: 'Lainnya', contoh: 'Hal di luar kategori', ikon: MessageSquare },
];
