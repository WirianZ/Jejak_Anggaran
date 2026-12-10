import AuditStats from './auditstats';
import AuditList from './auditlist';

// Isi tab "Audit Warga": ringkasan + daftar. Detail laporan dibuka halaman lewat <Drawer>.
export default function AuditSection({ proyek, onBuka }) {
    return (
        <div className="space-y-5">
            <AuditStats audit={proyek.audit} />
            <AuditList audit={proyek.audit} onBuka={onBuka} />
        </div>
    );
}
