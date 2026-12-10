import PendapatanCard from './pendapatancard';

export default function PendapatanGrid({ sumber, onDetail }) {
    return (
        <section aria-label="Daftar sumber pendapatan" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {sumber.map((s) => <PendapatanCard key={s.id} s={s} onDetail={onDetail} />)}
        </section>
    );
}
