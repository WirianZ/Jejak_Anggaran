import { useEffect, useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { SearchX } from 'lucide-react';
import EmployeeLayout from '../../../components/layout/employeelayout';
import EmptyState from '../../../components/ui/emptystate';
import ToastStack, { useToast } from '../../../components/ui/toast';
import ProyekDetailHeader from '../../../features/dashboard-pegawai/proyek/proyekdetailheader';
import ProyekTabs from '../../../features/dashboard-pegawai/proyek/proyektabs';
import ProyekOverview from '../../../features/dashboard-pegawai/proyek/proyekoverview';
import ProyekBudget from '../../../features/dashboard-pegawai/proyek/proyekbudget';
import ProyekDocumentation from '../../../features/dashboard-pegawai/proyek/proyekdocumentation';
import ProyekHistory from '../../../features/dashboard-pegawai/proyek/proyekhistory';
import AuditSection from '../../../features/dashboard-pegawai/proyek/auditsection';
import AuditDetail from '../../../features/dashboard-pegawai/proyek/auditdetail';
import Drawer from '../../../features/dashboard-pegawai/proyek/drawer';
import ProyekDeleteModal from '../../../features/dashboard-pegawai/proyek/proyekdeletemodal';
import {
    ambilPesan, hapusDokumentasi, hapusProyek, tambahDokumentasi, tanggapiAudit, titipPesan, ubahStatusProyek, useProyekById,
} from '../../../features/dashboard-pegawai/proyek/proyekstore';
import { URL_PROYEK } from '../../../features/dashboard-pegawai/proyek/proyekurl';

const ID_TAB = ['overview', 'anggaran', 'dokumentasi', 'riwayat', 'audit'];
const galatPertama = (errors) => Object.values(errors ?? {})[0] || 'Aksi gagal diproses server.';

// Detail satu proyek. props.id = id proyek; ?tab=audit membuka tab Audit Warga (dipakai tombol "Hasil Audit").
export default function DetailProyek() {
    const { props, url } = usePage();
    const [path, query = ''] = url.split('?');
    const id = props.id ?? path.split('/').filter(Boolean).pop();
    const modeServer = Array.isArray(props.daftarProyek);
    const pegawai = props.pegawai?.nama ?? 'Pegawai';

    const proyek = useProyekById(id);
    const tabAwal = new URLSearchParams(query).get('tab');
    const [tab, setTab] = useState(ID_TAB.includes(tabAwal) ? tabAwal : 'overview');
    const [auditId, setAuditId] = useState(null);
    const [dihapus, setDihapus] = useState(null);
    const [pergi, setPergi] = useState(false);
    const { toasts, tampil, tutup } = useToast();

    useEffect(() => {
        const pesan = ambilPesan();
        if (pesan) tampil(pesan.pesan, pesan.jenis);
        if (props.flash?.sukses) tampil(props.flash.sukses, 'sukses');
        if (props.flash?.galat) tampil(props.flash.galat, 'galat');
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const lapor = (r) => {
        tampil(r.pesan, r.ok ? 'sukses' : 'galat');
        return r;
    };

    const tanganiRespons = (pesanCadangan, onSelesai) => ({
        preserveScroll: true,
        onSuccess: (page) => {
            const flash = page.props?.flash;
            if (flash?.galat) {
                tampil(flash.galat, 'galat');
                onSelesai?.({ ok: false, pesan: flash.galat });
                return;
            }
            const pesan = flash?.sukses || pesanCadangan;
            tampil(pesan, 'sukses');
            onSelesai?.({ ok: true, pesan });
        },
        onError: (errors) => {
            const pesan = galatPertama(errors);
            tampil(pesan, 'galat');
            onSelesai?.({ ok: false, pesan });
        },
    });

    if (pergi) {
        return (
            <EmployeeLayout aktif="proyek-audit" judul="Proyek Fisik & Audit">
                <p role="status" className="py-16 text-center text-sm text-muted">Memuat…</p>
            </EmployeeLayout>
        );
    }

    if (!proyek) {
        return (
            <>
                <Head title="Proyek tidak ditemukan - Proyek Fisik & Audit" />
                <EmployeeLayout aktif="proyek-audit" judul="Proyek Fisik & Audit">
                    <div className="rounded-2xl border border-line bg-white shadow-sm">
                        <EmptyState ikon={SearchX} judul="Proyek tidak ditemukan" deskripsi="Proyek ini mungkin sudah dihapus atau alamatnya salah." aksi={<Link href={URL_PROYEK} className="inline-flex h-10 items-center rounded-xl border border-cta bg-cta px-4 text-sm font-semibold text-white hover:bg-cta-hover">Ke daftar proyek</Link>} />
                    </div>
                </EmployeeLayout>
            </>
        );
    }

    const laporan = proyek.audit.find((a) => a.id === auditId) ?? null;
    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'anggaran', label: 'Anggaran' },
        { id: 'dokumentasi', label: 'Dokumentasi', jumlah: proyek.dokumentasi.length },
        { id: 'riwayat', label: 'Riwayat', jumlah: proyek.riwayat.length },
        { id: 'audit', label: 'Audit Warga', jumlah: proyek.audit.length, perhatian: proyek.audit.some((a) => a.status === 'baru') },
    ];

    const konfirmasiHapus = () => {
        if (!dihapus) return;
        if (!modeServer) {
            const nama = dihapus.nama;
            setPergi(true);
            hapusProyek(dihapus.id);
            titipPesan(`Proyek "${nama}" dihapus.`);
            router.visit(URL_PROYEK);
            return;
        }
        const target = dihapus;
        setDihapus(null);
        setPergi(true);
        router.delete(`${URL_PROYEK}/${target.id}`, {
            onError: () => {
                setPergi(false);
                tampil('Gagal menghapus proyek.', 'galat');
            },
        });
    };

    const ubahStatus = (status) => {
        if (!modeServer) {
            lapor(ubahStatusProyek(proyek.id, status, pegawai));
            return;
        }
        router.patch(
            `${URL_PROYEK}/${proyek.id}/status`,
            { status },
            tanganiRespons('Status proyek diperbarui.'),
        );
    };

    const tambahFoto = (daftar, tgl, onSelesai) => {
        if (!modeServer) {
            const r = lapor(tambahDokumentasi(proyek.id, daftar, tgl, pegawai));
            onSelesai?.(r);
            return r;
        }
        const data = new FormData();
        data.append('tanggal', tgl);
        let idx = 0;
        daftar.forEach((f) => {
            if (f.file) {
                data.append('foto[]', f.file);
                data.append(`keterangan[${idx}]`, f.keterangan ?? '');
                idx += 1;
            }
        });
        router.post(`${URL_PROYEK}/${proyek.id}/dokumentasi`, data, {
            forceFormData: true,
            ...tanganiRespons('Foto dokumentasi ditambahkan.', onSelesai),
        });
        return { ok: true };
    };

    const hapusFoto = (fid) => {
        if (!modeServer) {
            lapor(hapusDokumentasi(proyek.id, fid, pegawai));
            return;
        }
        router.delete(
            `${URL_PROYEK}/${proyek.id}/dokumentasi/${encodeURIComponent(fid)}`,
            tanganiRespons('Foto dokumentasi dihapus.'),
        );
    };

    const kirimTanggapanAudit = (d, onSelesai) => {
        if (!modeServer) {
            const r = lapor(tanggapiAudit(proyek.id, laporan.id, d, pegawai));
            onSelesai?.(r);
            return r;
        }
        router.post(
            `${URL_PROYEK}/${proyek.id}/audit/${laporan.id}/tanggapan`,
            { isi: d.isi.trim(), status_baru: d.statusBaru || null },
            tanganiRespons('Tanggapan terkirim.', onSelesai),
        );
        return { ok: true };
    };

    const simpanRincian = (rincianId, payload, onSelesai) => {
        if (!modeServer) {
            onSelesai?.({ ok: false });
            return;
        }
        const url = rincianId
            ? `${URL_PROYEK}/${proyek.id}/rincian/${encodeURIComponent(rincianId)}`
            : `${URL_PROYEK}/${proyek.id}/rincian`;
        const opsi = tanganiRespons(rincianId ? 'Rincian dana diperbarui.' : 'Rincian dana ditambahkan.', onSelesai);
        if (rincianId) {
            router.put(url, payload, opsi);
        } else {
            router.post(url, payload, opsi);
        }
    };

    const hapusRincian = (rincianId) => {
        if (!modeServer) return;
        router.delete(
            `${URL_PROYEK}/${proyek.id}/rincian/${encodeURIComponent(rincianId)}`,
            tanganiRespons('Rincian dana dihapus.'),
        );
    };

    return (
        <>
            <Head title={`${proyek.nama} - Proyek Fisik & Audit`} />
            <EmployeeLayout aktif="proyek-audit" judul="Proyek Fisik & Audit">
                <ProyekDetailHeader proyek={proyek} onUbahStatus={ubahStatus} onHapus={setDihapus} />
                <ProyekTabs tabs={tabs} aktif={tab} onUbah={setTab} />

                <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0} className="focus:outline-none">
                    {tab === 'overview' && <ProyekOverview proyek={proyek} />}
                    {tab === 'anggaran' && (
                        <ProyekBudget
                            proyek={proyek}
                            onSimpanRincian={modeServer ? simpanRincian : undefined}
                            onHapusRincian={modeServer ? hapusRincian : undefined}
                        />
                    )}
                    {tab === 'dokumentasi' && (
                        <ProyekDocumentation proyek={proyek} onTambah={tambahFoto} onHapus={hapusFoto} />
                    )}
                    {tab === 'riwayat' && <ProyekHistory riwayat={proyek.riwayat} />}
                    {tab === 'audit' && <AuditSection proyek={proyek} onBuka={setAuditId} />}
                </div>

                <Drawer open={!!laporan} onClose={() => setAuditId(null)} judul={laporan?.judul ?? 'Laporan audit'} subjudul={proyek.nama}>
                    {laporan && <AuditDetail laporan={laporan} onTanggapi={kirimTanggapanAudit} />}
                </Drawer>

                <ProyekDeleteModal proyek={dihapus} onBatal={() => setDihapus(null)} onKonfirmasi={konfirmasiHapus} />
                <ToastStack toasts={toasts} onTutup={tutup} />
            </EmployeeLayout>
        </>
    );
}
