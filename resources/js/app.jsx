import './bootstrap';
import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import { AuthModalProvider } from './components/auth/authmodal';

createInertiaApp({
    resolve: (name) => {
        const pages = import.meta.glob('./pages/**/*.jsx', { eager: true });
        const page = pages[`./pages/${name}.jsx`];

        if (!page) {
            throw new Error(
                `Halaman "${name}" tidak ditemukan. Yang tersedia: ${Object.keys(pages).join(', ')}`
            );
        }

        return page;
    },
    setup({ el, App, props }) {
        createRoot(el).render(
            <AuthModalProvider initialMode={props.initialPage.props.authModal ?? null}>
                <App {...props} />
            </AuthModalProvider>
        );
    },
});