import AlokasiCard from './alokasicard';

export default function AlokasiGrid({ sektor, onDetail }) {
    const tertinggi = sektor.reduce((a, s) => (s.persen > a.persen ? s : a), sektor[0]);
    return (
        <section aria-label="Alokasi per sektor" className="grid gap-4 md:grid-cols-2">
            {sektor.map((s) => <AlokasiCard key={s.id} s={s} tertinggi={s.id === tertinggi.id && s.persen > 0} onDetail={onDetail} />)}
        </section>
    );
}
