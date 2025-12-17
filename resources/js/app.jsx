import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <>
                <App {...props} />
                <Toaster 
                    position="top-right"
                    richColors
                    closeButton
                    toastOptions={{
                        style: {
                            fontFamily: 'DM Sans, Inter, sans-serif',
                        },
                        classNames: {
                            toast: 'shadow-lg',
                            success: 'bg-green-50 border-green-200',
                            error: 'bg-red-50 border-red-200',
                            info: 'bg-blue-50 border-blue-200',
                        },
                    }}
                />
            </>
        );
    },
    progress: {
        color: '#7551FF',
    },
});
