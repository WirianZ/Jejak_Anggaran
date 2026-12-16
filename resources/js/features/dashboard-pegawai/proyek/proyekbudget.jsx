import { useState } from 'react';
import { Pencil, Plus, ReceiptText, Trash2, TriangleAlert } from 'lucide-react';
import Dialog from '../../../components/ui/dialog';
import DatePicker from '../../../components/ui/datepicker';
import Select2 from '../../../components/ui/select2';
import EmptyState from '../../../components/ui/emptystate';
import { aksiEdit, aksiHapus } from '../../../components/ui/aksi';
import FormKolom, { kelasInput, tombolSekunder, tombolUtama } from '../pengaduan/formkolom';
import { KATEGORI_BELANJA } from './proyekdata';
import { angkaDari, hariIni, persen, ribuan, rupiah, tanggalIndo } from './proyekformat';

function Angka({ label, nilai, warna = 'text-slate-900' }) {
    return (
        <div className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5 sm:p-4">
            <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</dt>
            <dd className={`mt-1 text-base font-extrabold tracking-tight tabular-nums sm:text-lg ${warna}`}>{nilai}</dd>
        </div>
    );
}

const KOSONG = { id: null, tanggal: hariIni(), uraian: '', kategori: '', jumlah: '' };

// Tab Anggaran: ringkasan, grafik batang, serta tabel rincian penggunaan dana (CRUD bila callback disediakan).
export default function ProyekBudget({ proyek: p, onSimpanRincian, onHapusRincian }) {
    const [form, setForm] = useState(null);
    const [hapusTarget, setHapusTarget] = useState(null);
    const [galat, setGalat] = useState({});
    const [memproses, setMemproses] = useState(false);

    const bisaEdit = typeof onSimpanRincian === 'function';
    const sisa = Math.max(0, p.anggaran - p.terpakai);
    const pakai = persen(p.terpakai, p.anggaran);
    const tercatat = p.rincian.reduce((a, r) => a + r.jumlah, 0);
    const belumDirinci = p.terpakai - tercatat;

    const perKategori = Object.entries(
        p.rincian.reduce((acc, r) => ({ ...acc, [r.kategori]: (acc[r.kategori] ?? 0) + r.jumlah }), {}),
    ).sort((a, b) => b[1] - a[1]);
    const terbesar = perKategori[0]?.[1] ?? 1;

    const janggal = pakai - p.progres >= 15 && p.status !== 'selesai';

    const bukaTambah = () => { setGalat({}); setForm(KOSONG); };
    const bukaEdit = (r) => {
        setGalat({});
        setForm({ id: r.id, tanggal: r.tanggal, uraian: r.uraian, kategori: r.kategori, jumlah: ribuan(r.jumlah) });
    };

    const kirim = (e) => {
        e.preventDefault();
        const jumlah = angkaDari(form.jumlah);
        const g = {};
        if (!form.tanggal) g.tanggal = 'Tanggal wajib diisi.';
        if (form.uraian.trim().length < 3) g.uraian = 'Uraian minimal 3 karakter.';
        if (!form.kategori) g.kategori = 'Pilih kategori belanja.';
        if (jumlah <= 0) g.jumlah = 'Nominal harus lebih dari Rp 0.';
        setGalat(g);
        if (Object.keys(g).length > 0) return;

        setMemproses(true);
        onSimpanRincian(
            form.id,
            { tanggal: form.tanggal, uraian: form.uraian.trim(), kategori: form.kategori, jumlah },
            (r) => {
                setMemproses(false);
                if (r?.ok) setForm(null);
            },
        );
    };

    return (
        <div className="space-y-4 sm:space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                <dl className="grid gap-3 sm:grid-cols-3">
                    <Angka label="Total anggaran" nilai={rupiah(p.anggaran)} />
                    <Angka label="Dana digunakan" nilai={rupiah(p.terpakai)} warna="text-blue-600" />
                    <Angka label="Sisa anggaran" nilai={rupiah(sisa)} warna="text-emerald-600" />
                </dl>

                <div className="mt-4 space-y-1.5 sm:mt-5">
                    <div className="flex items-center justify-between text-xs sm:text-[13px]">
                        <span className="font-semibold text-slate-700">Penggunaan anggaran</span>
                        <span className="font-bold text-slate-900 tabular-nums">{pakai}%</span>
                    </div>
                    <div role="img" aria-label={`Terpakai ${pakai} persen, sisa ${100 - pakai} persen`} className="flex h-3 overflow-hidden rounded-full bg-emerald-100">
                        <div className="h-full bg-blue-600 transition-[width] duration-500" style={{ width: `${pakai}%` }} />
                    </div>
                    <div className="flex items-center gap-4 text-[11px] text-slate-500">
                        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-blue-600" aria-hidden="true" />Terpakai</span>
                        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />Sisa</span>
                    </div>
                </div>

                {janggal && (
                    <p role="note" className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-amber-800">
                        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                        Serapan anggaran ({pakai}%) lebih tinggi dari progres fisik ({p.progres}%). Pastikan bukti pekerjaan sesuai dengan dana yang digunakan.
                    </p>
                )}
            </section>

            <div className="grid gap-4 sm:gap-5 xl:grid-cols-3">
                <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 xl:col-span-1">
                    <h2 className="text-sm font-bold tracking-tight text-slate-900">Belanja per kategori</h2>
                    {perKategori.length === 0 ? (
                        <p className="mt-3 text-xs text-slate-500">Belum ada rincian untuk digrafikkan.</p>
                    ) : (
                        <ul className="mt-4 space-y-3">
                            {perKategori.map(([nama, jumlah]) => (
                                <li key={nama}>
                                    <div className="flex items-center justify-between gap-2 text-xs">
                                        <span className="font-semibold text-slate-800">{nama}</span>
                                        <span className="text-slate-500 tabular-nums">{persen(jumlah, tercatat)}%</span>
                                    </div>
                                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100" role="img" aria-label={`${nama}: ${rupiah(jumlah)}`}>
                                        <div className="h-full rounded-full bg-blue-600" style={{ width: `${(jumlah / terbesar) * 100}%` }} />
                                    </div>
                                    <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">{rupiah(jumlah)}</p>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3.5 sm:px-5">
                        <h2 className="text-sm font-bold tracking-tight text-slate-900">Rincian penggunaan dana</h2>
                        {bisaEdit && (
                            <button
                                type="button"
                                onClick={bukaTambah}
                                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
                            >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                Tambah Rincian
                            </button>
                        )}
                    </div>
                    {p.rincian.length === 0 ? (
                        <EmptyState ikon={ReceiptText} judul="Belum ada rincian" deskripsi="Rincian penggunaan dana akan tampil di sini setelah dicatat." />
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[34rem] text-left text-xs">
                                <caption className="sr-only">Rincian penggunaan dana proyek</caption>
                                <thead>
                                    <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-500">
                                        <th scope="col" className="px-4 py-2.5 font-semibold sm:px-5">Tanggal</th>
                                        <th scope="col" className="px-3 py-2.5 font-semibold">Uraian</th>
                                        <th scope="col" className="px-3 py-2.5 font-semibold">Kategori</th>
                                        <th scope="col" className="px-4 py-2.5 text-right font-semibold sm:px-5">Jumlah</th>
                                        {bisaEdit && <th scope="col" className="px-4 py-2.5 text-right font-semibold">Aksi</th>}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {p.rincian.map((r) => (
                                        <tr key={r.id} className="hover:bg-slate-50/50">
                                            <td className="whitespace-nowrap px-4 py-2.5 text-slate-600 sm:px-5">{tanggalIndo(r.tanggal)}</td>
                                            <td className="px-3 py-2.5 font-semibold text-slate-900">{r.uraian}</td>
                                            <td className="px-3 py-2.5"><span className="rounded-full border border-blue-200/80 bg-blue-50 px-2 py-0.5 text-[10.5px] font-semibold text-blue-700">{r.kategori}</span></td>
                                            <td className="whitespace-nowrap px-4 py-2.5 text-right font-bold text-slate-900 tabular-nums sm:px-5">{rupiah(r.jumlah)}</td>
                                            {bisaEdit && (
                                                <td className="whitespace-nowrap px-4 py-2.5 text-right">
                                                    <div className="inline-flex items-center justify-end gap-1.5">
                                                        <button type="button" onClick={() => bukaEdit(r)} aria-label={`Edit ${r.uraian}`} title="Edit rincian" className={aksiEdit}>
                                                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                                        </button>
                                                        <button type="button" onClick={() => setHapusTarget(r)} aria-label={`Hapus ${r.uraian}`} title="Hapus rincian" className={aksiHapus}>
                                                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                                        </button>
                                                    </div>
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                                <tfoot>
                                    <tr className="border-t border-slate-100 bg-slate-50/70">
                                        <th scope="row" colSpan={3} className="px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-500 sm:px-5">Total tercatat</th>
                                        <td className="whitespace-nowrap px-4 py-2.5 text-right font-extrabold text-slate-900 tabular-nums sm:px-5">{rupiah(tercatat)}</td>
                                        {bisaEdit && <td />}
                                    </tr>
                                    {belumDirinci !== 0 && (
                                        <tr className="bg-slate-50/70">
                                            <th scope="row" colSpan={3} className="px-4 pb-2.5 text-right text-[11px] font-semibold uppercase tracking-wider text-slate-500 sm:px-5">{belumDirinci > 0 ? 'Belum dirinci' : 'Rincian melebihi dana digunakan'}</th>
                                            <td className={`whitespace-nowrap px-4 pb-2.5 text-right font-bold tabular-nums sm:px-5 ${belumDirinci > 0 ? 'text-amber-700' : 'text-rose-600'}`}>{rupiah(Math.abs(belumDirinci))}</td>
                                            {bisaEdit && <td />}
                                        </tr>
                                    )}
                                </tfoot>
                            </table>
                        </div>
                    )}
                </section>
            </div>

            <Dialog open={!!form} onClose={() => setForm(null)} judul={form?.id ? 'Edit rincian dana' : 'Tambah rincian dana'} lebar="max-w-md">
                {form && (
                    <form onSubmit={kirim} noValidate className="space-y-4">
                        <FormKolom id="rincian-tanggal" label="Tanggal" galat={galat.tanggal}>
                            <DatePicker id="rincian-tanggal" value={form.tanggal} onChange={(v) => setForm((x) => ({ ...x, tanggal: v }))} label="Tanggal belanja" placeholder="Pilih tanggal" className="[&>button]:bg-white" />
                        </FormKolom>
                        <FormKolom id="rincian-uraian" label="Uraian belanja" galat={galat.uraian}>
                            <input id="rincian-uraian" type="text" maxLength={160} value={form.uraian} onChange={(e) => setForm((x) => ({ ...x, uraian: e.target.value }))} placeholder="Contoh: Pembelian semen dan pasir" className={`${kelasInput(galat.uraian)} h-10`} />
                        </FormKolom>
                        <FormKolom id="rincian-kategori" label="Kategori belanja" galat={galat.kategori}>
                            <Select2 id="rincian-kategori" value={form.kategori} onChange={(v) => setForm((x) => ({ ...x, kategori: v }))} options={KATEGORI_BELANJA} placeholder="Pilih kategori" error={Boolean(galat.kategori)} triggerClassName="bg-white" />
                        </FormKolom>
                        <FormKolom id="rincian-jumlah" label="Jumlah (Rp)" galat={galat.jumlah}>
                            <input id="rincian-jumlah" inputMode="numeric" value={form.jumlah} onChange={(e) => setForm((x) => ({ ...x, jumlah: ribuan(e.target.value) }))} placeholder="0" className={`${kelasInput(galat.jumlah)} h-10`} />
                        </FormKolom>
                        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
                            <button type="button" onClick={() => setForm(null)} disabled={memproses} className={tombolSekunder}>Batal</button>
                            <button type="submit" disabled={memproses} className={tombolUtama}>{memproses ? 'Menyimpan…' : 'Simpan'}</button>
                        </div>
                    </form>
                )}
            </Dialog>

            <Dialog open={!!hapusTarget} onClose={() => setHapusTarget(null)} judul="Hapus rincian dana?" lebar="max-w-md">
                {hapusTarget && (
                    <>
                        <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                            Hapus rincian <strong className="text-slate-900">{hapusTarget.uraian}</strong> sebesar <strong className="text-slate-900">{rupiah(hapusTarget.jumlah)}</strong>?
                        </p>
                        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                            <button type="button" onClick={() => setHapusTarget(null)} className={tombolSekunder}>Batal</button>
                            <button
                                type="button"
                                onClick={() => {
                                    const target = hapusTarget;
                                    setHapusTarget(null);
                                    onHapusRincian?.(target.id);
                                }}
                                className="inline-flex h-10 items-center justify-center rounded-xl bg-rose-600 px-4 text-xs font-semibold text-white hover:bg-rose-700"
                            >
                                Hapus rincian
                            </button>
                        </div>
                    </>
                )}
            </Dialog>
        </div>
    );
}
