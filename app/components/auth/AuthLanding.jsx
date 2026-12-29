import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import LoginForm from '~/components/login/login-form.jsx';
import SignupForm from '~/components/signup/signup-form.jsx';
import ForgotPswForm from '~/components/resetPassword/forgotPsw-form.jsx';
import TapPillTabs from '~/components/shared/TapPillTabs.jsx';
import CoffeePatternIcons from '~/components/shared/CoffeePatternIcons.jsx';
import styles from '~/styles/signup.module.css';

const AUTH_TABS = new Set(['login', 'signup', 'forgot']);
const tabFromSearch = (value) => (AUTH_TABS.has(value) ? value : 'login');

const LANDING_TABS = [
    { id: 'login', label: 'Accedi', icon: 'right-to-bracket' },
    { id: 'signup', label: 'Registrati', icon: 'user-plus' },
];

const TITLE_LETTERS = [
    { char: 'P', tone: 'dark' },
    { char: 'a', tone: 'light' },
    { char: 'g', tone: 'dark' },
    { char: 'a', tone: 'light' },
    { char: 'T', tone: 'dark' },
    { char: 'u', tone: 'light' },
];

const AuthLanding = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const fromSplash = Boolean(location.state?.fromSplash);
    const [searchParams, setSearchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState(() => tabFromSearch(searchParams.get('tab')));
    const oauthCallbackPending = Boolean(searchParams.get('code') || searchParams.get('error'));

    useEffect(() => {
        const authToken = localStorage.getItem('authToken');
        // Durante il ritorno da Slack/GitHub/Discord il code deve restare in query:
        // un token residuo non deve saltare lo scambio OAuth.
        if (authToken && !oauthCallbackPending) {
            navigate('/home', { replace: true });
        }
    }, [navigate, oauthCallbackPending]);

    useEffect(() => {
        if (oauthCallbackPending) return;
        setSearchParams(activeTab === 'login' ? {} : { tab: activeTab }, { replace: true });
    }, [activeTab, oauthCallbackPending, setSearchParams]);

    const switchTab = (tab) => setActiveTab(tab);

    return (
        <div className={`${styles.container} ${fromSplash ? styles.pageEnterFromSplash : ''}`}>
            <CoffeePatternIcons />

            <div className={styles.pageBrand} role="img" aria-label="PagaTu">
                <img src="/pagaTu.svg" alt="" className={styles.brandLogo} />
                <svg
                    className={styles.brandArcSvg}
                    viewBox="0 0 200 200"
                    aria-hidden="true"
                    focusable="false"
                >
                    <defs>
                        <path id="pagatuArcLanding" d="M 10 88 A 90 90 0 0 0 190 88" fill="none" />
                    </defs>
                    <text className={styles.brandArcText}>
                        <textPath href="#pagatuArcLanding" startOffset="50%" textAnchor="middle">
                            {TITLE_LETTERS.map(({ char, tone }, i) => (
                                <tspan
                                    key={`${char}-${i}`}
                                    className={tone === 'dark' ? styles.brandLetterDark : styles.brandLetterLight}
                                >
                                    {char}
                                </tspan>
                            ))}
                        </textPath>
                    </text>
                </svg>
            </div>

            <main className={styles.heroSection}>
                <div className={styles.heroOverlay} />
                <div className={styles.heroContent}>
                    <div className={styles.heroText}>
                        <h1 className={styles.heroTitle}>Il caffè di oggi non si dimentica più.</h1>
                        <p className={styles.heroSubtitle}>
                            PagaTu organizza gruppi, turni e pagamenti della colazione in modo semplice,
                            leggero e divertente.
                        </p>
                    </div>

                    <div className={styles.authPanel}>
                        {activeTab !== 'forgot' && (
                            <div className={styles.authTabsWrap}>
                                <TapPillTabs
                                    tabs={LANDING_TABS}
                                    activeTab={activeTab}
                                    onChange={switchTab}
                                    ariaLabel="Accesso o registrazione"
                                    fullWidth
                                />
                            </div>
                        )}

                        {activeTab === 'login' && (
                            <LoginForm onSwitchToForgot={() => switchTab('forgot')} />
                        )}
                        {activeTab === 'signup' && (
                            <SignupForm onSwitchToLogin={() => switchTab('login')} />
                        )}
                        {activeTab === 'forgot' && (
                            <ForgotPswForm onSwitchToLogin={() => switchTab('login')} />
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AuthLanding;
