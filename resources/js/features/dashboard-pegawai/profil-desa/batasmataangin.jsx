import { kolomProfil } from './baris';

const Arah = ({ arah, label, data, setData, edit, kelas }) => (
    <div className={`rounded-xl border border-line bg-surface px-3 py-2 text-center ${kelas}`}>
        <p className="text-[11px] font-semibold text-muted">{label}</p>
        {edit
            ? <input aria-label={`Batas ${label}`} className={`${kolomProfil} mt-1 !h-8 text-center`} value={data.batas[arah]} onChange={(e) => setData('batas', { ...data.batas, [arah]: e.target.value })} />
            : <p className="text-sm font-bold text-navy">{data.batas[arah] || '-'}</p>}
    </div>
);

export default function BatasMataAngin(props) {
    return (
        <div className="mx-auto grid max-w-xl grid-cols-3 items-center gap-3">
            <Arah arah="utara" label="Utara" kelas="col-start-2" {...props} />
            <Arah arah="barat" label="Barat" kelas="col-start-1 row-start-2" {...props} />
            <div className="col-start-2 row-start-2 grid h-full min-h-16 place-items-center rounded-xl bg-navy px-2 text-center text-sm font-bold text-white">{props.data.nama}</div>
            <Arah arah="timur" label="Timur" kelas="col-start-3 row-start-2" {...props} />
            <Arah arah="selatan" label="Selatan" kelas="col-start-2 row-start-3" {...props} />
        </div>
    );
}