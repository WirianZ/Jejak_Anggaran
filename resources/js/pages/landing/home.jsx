import { Head } from '@inertiajs/react';
import Navbar from '../../components/layout/navbar';
import HeroSection from '../../features/landing/hero/hero';
import InfoStrip from '../../features/landing/hero/infostrip';
import ECatalogSection from '../../features/landing/katalog/catalogsection';
import TransparencySection from '../../features/landing/transparansi/transsection';
import Radarsection from '../../features/landing/radar/radarsection';
import IntegritySection from '../../features/landing/integrity/Integrity';
import FaqSection from '../../features/landing/faq/Faq';
import FooterSection from '../../components/layout/fotter';

export default function Home({ title, faq }) {
    return (
        <>
            <Head title={title} />

            <Navbar />
            <main className="bg-slate-50 text-slate-800 overflow-x-hidden">
                <HeroSection/>
                <InfoStrip />            
                <ECatalogSection />
                <TransparencySection />
                <Radarsection />
                <IntegritySection />
                <FaqSection faq={faq} />
            </main>
            <FooterSection />
        </>
    );
}