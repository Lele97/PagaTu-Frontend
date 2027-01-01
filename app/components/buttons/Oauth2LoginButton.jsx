import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from '~/styles/signup.module.css';
import { messageFromBody } from '~/utils/api';
import { loginWithGoogle } from '~/utils/apiService';
import { ENABLED_OAUTH_PROVIDERS, buildAuthorizeUrl, providerCssSuffix } from '~/config/oauth';
import { PRIVACY_PATH, TERMS_PATH } from '~/utils/routes';
import { PROVIDER_ICONS } from './OAuthIcons';

const GIS_SRC = 'https://accounts.google.com/gsi/client';

let gisLoader;

/**
 * Scarica Google Identity Services una sola volta, e solo dopo un click
 * esplicito su "Accedi con Google". Prima di quel gesto la pagina non
 * contatta accounts.google.com.
 */
const loadGisScript = () => {
    if (window.google?.accounts?.id) return Promise.resolve();
    if (!gisLoader) {
        gisLoader = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = GIS_SRC;
            script.async = true;
            script.onload = () => resolve();
            script.onerror = () => {
                gisLoader = undefined;
                reject(new Error('Google non è raggiungibile. Riprova.'));
            };
            document.body.appendChild(script);
        });
    }
    return gisLoader;
};

/**
 * Avvia il flusso di autorizzazione e lascia la SPA: il backend scambia il code
 * al ritorno su /welcome. Il provider viene ricordato in sessionStorage perche'
 * il reload distrugga lo stato React.
 */
const startOAuthRedirect = (provider) => {
    sessionStorage.setItem('oauth_provider', provider.id);
    window.location.assign(buildAuthorizeUrl(provider));
};

/**
 * Pulsanti di login social (GitHub, Google, Discord, Slack).
 *
 * I provider usano due flussi diversi:
 *  - Google: credential ID restituito dalla libreria GIS, senza redirect.
 *  - GitHub, Discord, Slack: authorization code. Il browser viene reindirizzato
 *    al provider e torna su /welcome?code=...; lo scambio del code e' fatto dal
 *    backend ed e' gestito da LoginForm, perche' richiede un reload della SPA.
 *
 * Provider, scope e URL sono definiti in ~/config/oauth.
 */
const Oauth2LoginButton = ({ onLoginSuccess, withDivider = true }) => {
    const googleRef = useRef(null);
    const [error, setError] = useState('');
    const [googlePhase, setGooglePhase] = useState('idle');

    const providers = ENABLED_OAUTH_PROVIDERS;
    const googleProvider = providers.find((p) => p.id === 'google');

    /**
     * Scambia il token del provider con il JWT PagaTu tramite il backend.
     * @param {function} send La funzione da chiamare per inviare il token al backend.
     * @param {string} token Il token del provider.
     * @param {string} providerLabel Il nome del provider.
     */
    const completeOAuthLogin = async (send, token, providerLabel) => {
        const { ok, body } = await send(token);
        if (!ok) {
            throw new Error(messageFromBody(body, `Login ${providerLabel} fallito`));
        }
        const { username, email } = body;
        onLoginSuccess({ username, email });
    };

    const handleGoogleCredential = async (credential) => {
        setError('');
        try {
            await completeOAuthLogin(loginWithGoogle, credential, 'Google');
        } catch (err) {
            setError(err.message || 'Login Google fallito');
        }
    };

    const onGoogleCredentialRef = useRef(handleGoogleCredential);
    onGoogleCredentialRef.current = handleGoogleCredential;

    const activateGoogle = async () => {
        if (googlePhase !== 'idle') return;
        setError('');
        setGooglePhase('loading');
        try {
            await loadGisScript();
            setGooglePhase('ready');
        } catch (err) {
            setGooglePhase('idle');
            setError(err.message || 'Google non è raggiungibile. Riprova.');
        }
    };

    useEffect(() => {
        if (googlePhase !== 'ready' || !googleProvider?.clientId || !googleRef.current) return undefined;
        if (!window.google?.accounts?.id) return undefined;

        const container = googleRef.current;
        container.replaceChildren();
        window.google.accounts.id.initialize({
            client_id: googleProvider.clientId,
            callback: ({ credential }) => onGoogleCredentialRef.current(credential),
        });
        const width = Math.max(240, Math.min(container.parentElement?.clientWidth || 320, 400));
        window.google.accounts.id.renderButton(container, {
            theme: 'outline',
            size: 'large',
            width,
        });

        return undefined;
    }, [googlePhase, googleProvider?.clientId]);

    if (providers.length === 0) return null;

    return (
        <div className={styles.oauthSigninContainer}>
            {withDivider && (
                <div className={styles.oauthDivider}>
                    <span>oppure</span>
                </div>
            )}

            {providers.map((provider) => {
                const Icon = PROVIDER_ICONS[provider.id];
                if (!Icon) return null;

                // Google usa l'overlay ufficiale di GIS, gli altri un semplice click.
                if (provider.sdk === 'gis') {
                    const googleLabel = googlePhase === 'loading'
                        ? 'Connessione a Google...'
                        : googlePhase === 'ready'
                            ? 'Continua con Google'
                            : `Accedi con ${provider.label}`;
                    return (
                        <div key={provider.id} className={styles.oauthGoogleWrap}>
                            <button
                                type="button"
                                className={`${styles.oauthSigninBtn} ${styles.oauthBtnGoogle}`}
                                aria-label={googleLabel}
                                onClick={activateGoogle}
                                disabled={googlePhase === 'loading'}
                            >
                                <span className={styles.oauthIconWrap}>
                                    <Icon />
                                </span>
                                <span>{googleLabel}</span>
                            </button>
                            {googlePhase === 'ready' && (
                                <div
                                    ref={googleRef}
                                    className={styles.oauthGoogleOverlay}
                                />
                            )}
                        </div>
                    );
                }

                return (
                    <button
                        key={provider.id}
                        type="button"
                        className={`${styles.oauthSigninBtn} ${styles[`oauthBtn${providerCssSuffix(provider.id)}`] || ''}`}
                        onClick={() => startOAuthRedirect(provider)}
                        aria-label={`Accedi con ${provider.label}`}
                    >
                        <span className={styles.oauthIconWrap}>
                            <Icon />
                        </span>
                        <span>Accedi con {provider.label}</span>
                    </button>
                );
            })}

            {error && <div className={styles.oauthError}>{error}</div>}
            <p className={styles.oauthLegal}>
                Continuando con un provider accetti le <Link to={TERMS_PATH}>Condizioni d&apos;uso</Link> e l&apos;<Link to={PRIVACY_PATH}>Informativa privacy</Link>.
            </p>
        </div>
    );
};

export default Oauth2LoginButton;