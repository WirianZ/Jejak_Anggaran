import SectorCard from './sectorcard';
import { sectors } from './sectordata';
import { usePage } from '@inertiajs/react';

export default function SectorPanel() {
    const items = usePage().props.transparansi?.sectors ?? sectors;
    return (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {items.map(({ id, ...sector }) => (
                <SectorCard key={id} {...sector} />
            ))}
        </div>
    );
}
