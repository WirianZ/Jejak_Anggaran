import { router, usePage } from '@inertiajs/react';
import CatalogHeader from './catalogheader';
import CatalogCard from './catalogcard';
import { letterServices } from './catalogdata';
import { CatalogBackdrop } from '../../../components/ui/backdrops';
import Reveal from '../../../components/ui/reveal';

export default function ECatalogSection() {
    const dariServer = usePage().props.layananSurat;
    const layanan = Array.isArray(dariServer) && dariServer.length > 0 ? dariServer : letterServices;

    const handleSubmit = () => {
        router.visit('/dashboard/warga');
    };

    return (
        <section
            id="layanan-surat"
            aria-labelledby="e-catalog-title"
            className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50 py-14 sm:py-16 lg:py-20"
        >
            <CatalogBackdrop />

            <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <Reveal>
                    <CatalogHeader />
                </Reveal>

                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
                    {layanan.map((service, i) => (
                        <Reveal key={service.id} delay={(i % 3) * 80} className="h-full">
                            <CatalogCard {...service} onSubmit={handleSubmit} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
