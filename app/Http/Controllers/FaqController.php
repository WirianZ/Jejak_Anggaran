<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

// Kelola FAQ dari dashboard pegawai. Yang berstatus "tampil" otomatis muncul di landing page
// (route '/', lihat Faq::untukLanding()).
class FaqController extends Controller
{
    private const URL = '/dashboard/pegawai/faq';

    public function index()
    {
        return Inertia::render('pegawai/faq/index', [
            'faq' => Faq::urut()->get()->map(fn (Faq $f) => $this->bentuk($f))->values(),
        ]);
    }

    public function create()
    {
        return Inertia::render('pegawai/faq/form', ['faq' => null, 'urutanBaru' => (int) Faq::max('urutan') + 1]);
    }

    public function edit(int $id)
    {
        $faq = Faq::findOrFail($id);

        return Inertia::render('pegawai/faq/form', ['faq' => $this->bentuk($faq), 'urutanBaru' => $faq->urutan]);
    }

    /** Dipakai untuk tambah (POST /faq) dan ubah (PUT /faq/{id}). */
    public function simpan(Request $request, ?int $id = null)
    {
        $data = $request->validate([
            'pertanyaan' => ['required', 'string', 'max:255'],
            'jawaban' => ['required', 'string', 'max:5000'],
            'tampil' => ['required', 'boolean'],
            'urutan' => ['required', 'integer', 'min:1'],
        ], [
            'pertanyaan.required' => 'Pertanyaan wajib diisi.',
            'pertanyaan.max' => 'Pertanyaan maksimal 255 karakter.',
            'jawaban.required' => 'Jawaban wajib diisi.',
            'jawaban.max' => 'Jawaban maksimal 5000 karakter.',
            'urutan.min' => 'Urutan minimal 1.',
        ]);

        if ($id) {
            Faq::findOrFail($id)->update($data);
            $pesan = 'FAQ berhasil diperbarui.';
        } else {
            Faq::create($data);
            $pesan = 'FAQ berhasil ditambahkan.';
        }

        return redirect(self::URL)->with('sukses', $pesan);
    }

    public function destroy(int $id)
    {
        Faq::findOrFail($id)->delete();

        return redirect(self::URL)->with('sukses', 'FAQ berhasil dihapus.');
    }

    /** Menyimpan hasil seret-urut: ids = daftar id_faq dari atas ke bawah. */
    public function urutan(Request $request)
    {
        $ids = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer'],
        ])['ids'];

        DB::transaction(function () use ($ids) {
            foreach (array_values($ids) as $i => $id) {
                Faq::whereKey($id)->update(['urutan' => $i + 1]);
            }
        });

        return back()->with('sukses', 'Urutan FAQ disimpan.');
    }

    /** Bentuk yang dibaca halaman dashboard (id, bukan id_faq). */
    private function bentuk(Faq $f): array
    {
        return [
            'id' => $f->id_faq,
            'urutan' => $f->urutan,
            'pertanyaan' => $f->pertanyaan,
            'jawaban' => $f->jawaban,
            'tampil' => (bool) $f->tampil,
        ];
    }
}
