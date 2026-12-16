import { Head, usePage } from '@inertiajs/react';
import EmployeeLayout from '../../components/layout/employeelayout';
import BukuKasSection from '../../features/dashboard-pegawai/bukukas/bukukassection';
import { ANGGARAN, TRANSAKSI_CONTOH } from '../../features/dashboard-pegawai/data/mockbukukas';

// Buku Kas. Data asli dikirim server lewat props.transaksi (dan props.anggaran);
// bentuknya: lihat data/mockbukukas.js. Selama belum ada, data contoh dipakai.
// Pegawai dan notifikasi dibaca EmployeeLayout dari props bersama.
export default function BukuKas() {
    const { props } = usePage();
    const contoh = !Array.isArray(props.transaksi);
    return (
        <>
            <Head title="Buku Kas - Praja Hub" />
            <EmployeeLayout aktif="buku-kas" judul="Buku Kas">
                <BukuKasSection
                    awal={contoh ? TRANSAKSI_CONTOH : props.transaksi}
                    anggaran={props.anggaran ?? ANGGARAN}
                    daftarTahun={props.daftarTahun}
                    namaPegawai={props.pegawai?.nama ?? 'Pegawai'}
                    contoh={contoh}
                />
            </EmployeeLayout>
        </>
    );
}