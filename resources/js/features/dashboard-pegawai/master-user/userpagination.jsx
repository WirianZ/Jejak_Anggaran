import Pagination from '../../../components/ui/pagination';

// Pembungkus kompatibel agar Master User memakai komponen Pagination modern yang seragam.
export default function UserPagination({ halaman, jumlahHalaman, total, ukuran, onHalaman }) {
    return (
        <Pagination
            halaman={halaman}
            jumlahHalaman={jumlahHalaman}
            total={total}
            ukuran={ukuran}
            onHalaman={onHalaman}
            satuan="pengguna"
            standalone
        />
    );
}
