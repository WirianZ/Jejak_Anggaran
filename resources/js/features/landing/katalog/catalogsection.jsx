import CatalogHeader from './catalogheader';
import CatalogCard from './catalogcard';
import { letterServices } from './catalogdata';
import { CatalogBackdrop } from '../../../components/ui/backdrops';
import Reveal from '../../../components/ui/reveal';

export default function ECatalogSection() {
    const handleSubmit = (data) => {
        // data = { id, title }
        // TODO: arahkan ke form pengajuan, mis. router.visit(`/surat/ajukan/${data.id}`)
        console.log('Ajukan surat:', data);
    };

    return (
        <section
            id="layanan-surat"
            aria-labelledby="e-catalog-title"
            className="relative -mt-px overflow-hidden bg-gradient-to-b from-surface to-white py-10 sm:py-12 lg:py-10"
        >
            <CatalogBackdrop />

            <div className="relative mx-auto max-w-[1280px] px-5 sm:px-10">
                <Reveal>
                    <CatalogHeader />
                </Reveal>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-7 lg:grid-cols-3 lg:gap-5">
                    {letterServices.map((service, i) => (
                        <Reveal key={service.id} delay={(i % 3) * 80} className="h-full">
                            <CatalogCard {...service} onSubmit={handleSubmit} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}