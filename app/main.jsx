import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import Root from './routes/root';
import ErrorPage, { RouterErrorPage } from './components/error/error-page.jsx';
import SplashScreen from '~/components/splash/splash-screen.jsx';
import Home from '~/components/home/home.jsx';
import RequireAuth from '~/components/auth/RequireAuth.jsx';
import { COOKIE_PATH, LEGAL_NOTICE_PATH, PRIVACY_PATH, TERMS_PATH } from '~/utils/routes';
import '@fontsource/outfit/400.css';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import '@fontsource/outfit/800.css';
import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/solid.min.css';
import '@fortawesome/fontawesome-free/css/brands.min.css';
import './styles/app.css';

// Home è nel bundle iniziale, così /home non aspetta un secondo chunk.
// Le altre pagine restano scaricate on-demand.
const Group = lazy(() => import('~/components/group/group.jsx'));
const Invitation = lazy(() => import('~/components/invitation/invitation.jsx'));
const ResetPswForm = lazy(() => import('~/components/resetPassword/resetPsw-form.jsx'));
const VerifyEmail = lazy(() => import('~/components/verify-email/verify-email.jsx'));
const AuthLanding = lazy(() => import('~/components/auth/AuthLanding.jsx'));
const PrivacyPage = lazy(() => import('~/components/legal/privacy-page.jsx'));
const CookiePage = lazy(() => import('~/components/legal/cookie-page.jsx'));
const TermsPage = lazy(() => import('~/components/legal/terms-page.jsx'));
const LegalNoticePage = lazy(() => import('~/components/legal/legal-notice-page.jsx'));

const withSuspense = (element) => (
    <Suspense fallback={null}>
        {element}
    </Suspense>
);

const withAuth = (element) => (
    <RequireAuth>
        {withSuspense(element)}
    </RequireAuth>
);

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        if (import.meta.env.DEV) {
            navigator.serviceWorker.getRegistrations().then((regs) => {
                regs.forEach((reg) => reg.unregister());
            });
            return;
        }
        navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <Root />,
        errorElement: <RouterErrorPage />,
        children: [
            {
                index: true,
                element: <SplashScreen />,
            },
            {
                path: '/welcome',
                element: withSuspense(<AuthLanding />),
            },
            {
                path: '/login',
                element: <Navigate to="/welcome" replace />,
            },
            {
                path: '/signup',
                element: <Navigate to="/welcome?tab=signup" replace />,
            },
            {
                path: '/home',
                element: withAuth(<Home />),
            },
            {
                path: '/forgotPassword',
                element: <Navigate to="/welcome?tab=forgot" replace />,
            },
            {
                path: '/group',
                element: <Navigate to="/home" replace />,
            },
            {
                path: '/group/:groupName',
                element: withAuth(<Group />),
            },
            {
                path: '/invitation',
                element: withSuspense(<Invitation />),
            },
            {
                path: '/resetPassword',
                element: withSuspense(<ResetPswForm />),
            },
            {
                path: '/verify-email',
                element: withSuspense(<VerifyEmail />),
            },
            {
                path: '/profile/payment-links',
                element: <Navigate to="/home?settings=payments" replace />,
            },
            {
                path: PRIVACY_PATH,
                element: withSuspense(<PrivacyPage />),
            },
            {
                path: COOKIE_PATH,
                element: withSuspense(<CookiePage />),
            },
            {
                path: TERMS_PATH,
                element: withSuspense(<TermsPage />),
            },
            {
                path: LEGAL_NOTICE_PATH,
                element: withSuspense(<LegalNoticePage />),
            },
            {
                path: '/errore-token',
                element: <ErrorPage />,
            },
            {
                path: '/error',
                element: <ErrorPage />,
            },
            {
                path: '*',
                element: <ErrorPage />,
            },
        ],
    },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <RouterProvider router={router} />
    </React.StrictMode>
);