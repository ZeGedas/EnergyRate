import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';

import App from './App.jsx';
import AuthProvider from './context/AuthProvider';

import './styles/global.css';
import './styles/components.css';
import './styles/layout.css';
import './styles/pages.css';
import './styles/home.css';
import './styles/forms.css';
import './styles/auth.css';
import './styles/catalog.css';
import './styles/modal.css';
import './styles/drinks.css';
import './styles/reviews.css';
import './styles/images.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>

                <App />

                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 4000,
                        style: {
                            background: '#1b1d22',
                            color: '#f4f4f5',
                            border: '1px solid #292d35'
                        }
                    }}
                />

            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
);