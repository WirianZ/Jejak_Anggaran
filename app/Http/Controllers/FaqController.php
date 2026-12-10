<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

// Sementara memakai data contoh. Ganti semua() dengan query model saat tabel FAQ siap.
class FaqController extends Controller
{
    private const URL = '/dashboard/pegawai/faq';

    public function index()
    {
        return Inertia::render('pegawai/faq/index', ['faq' => self::semua()]);
    }

    public function create()
    {
        return Inertia::render('pegawai/faq/form', ['faq' => null, 'urutanBaru' => count(self::semua()) + 1]);
    }

    public function edit(int $id)
    {
        $faq = collect(self::semua())->firstWhere('id', $id) ?? abort(404);

        return Inertia::render('pegawai/faq/form', ['faq' => $faq, 'urutanBaru' => $faq['urutan']]);
    }

    public function simpan(Request $request)
    {
        return redirect(self::URL)->with('sukses', 'Tampilan contoh: data belum disimpan ke database.');
    }

    public function destroy(int $id)
    {
        return redirect(self::URL)->with('sukses', 'Tampilan contoh: data belum dihapus dari database.');
    }

    private static function semua(): array
    {
        $baris = [
            ['Apa itu Jejak Anggaran?', 'Jejak Anggaran membantu warga memahami bagaimana anggaran desa direncanakan dan digunakan.', true],
            ['Di mana saya bisa melihat anggaran desa?', 'Ringkasan pendapatan, belanja, dan pembiayaan tersedia pada halaman anggaran desa.', true],
            ['Apa perbedaan anggaran dan realisasi?', 'Anggaran adalah rencana alokasi dana. Realisasi menunjukkan pendapatan dan belanja yang sudah terjadi.', true],
            ['Apa yang dimaksud dengan APB Desa?', 'APB Desa adalah Anggaran Pendapatan dan Belanja Desa, yaitu rencana keuangan tahunan desa.', true],
            ['Apa yang dimaksud dengan Dana Desa?', 'Dana Desa adalah dana dari APBN yang dialokasikan bagi desa untuk mendukung pembangunan dan pemberdayaan masyarakat.', false],
        ];

        return array_map(fn ($b, $i) => ['id' => $i + 1, 'urutan' => $i + 1, 'pertanyaan' => $b[0], 'jawaban' => $b[1], 'tampil' => $b[2]], $baris, array_keys($baris));
    }
}