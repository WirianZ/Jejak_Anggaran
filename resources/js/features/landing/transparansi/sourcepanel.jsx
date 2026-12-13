import SourceCard from './sourcecard';
import { sources } from './sourcedata';
import { usePage } from '@inertiajs/react';

export default function SourcePanel() {
    const items = usePage().props.transparansi?.sources ?? sources;
    return (
        <div className="flex flex-col gap-4">
            {items.map(({ id, ...source }) => (
                <SourceCard key={id} {...source} />
            ))}
        </div>
    );
}
