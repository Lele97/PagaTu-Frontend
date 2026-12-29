import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authStyles from '~/styles/auth.module.css';
import signupStyles from '~/styles/signup.module.css';
import sharedStyles from '~/styles/shared.module.css';
import { messageFromBody } from '~/utils/api';
import { login, loginWithGithub, loginWithDiscord, loginWithSlack, resendVerification as resendVerificationEmail } from '~/utils/apiService';
import { HOME_PATH, invitationPath } from '~/utils/routes';
import { readPendingInvitation } from '~/utils/invitation';
import { callbackUrl, providerLabel } from '~/config/oauth';
import Oauth2LoginButton from '~/components/buttons/Oauth2LoginButton';
import { useFormValidation, required } from '~/utils/useFormValidation';

const describeOauthFailure = (status, body, label) => {
    const message = messageFromBody(body, `Login ${label} non riuscito (HTTP ${status}).`);

    if (body?.error === 'Authentication Service Unavailable') {
        const cause = body.cause ? ` Causa: ${body.cause}` : '';
        return `Gateway: il servizio di autenticazione non ha risposto (fallback del circuit breaker).${cause}`;
    }

    return message;
};

const CODE_EXCHANGE = {
    github: loginWithGithub,
    discord: loginWithDiscord,
    slack: loginWithSlack,
};

// Fuori dal componente: riferimento stabile tra i render
const LOGIN_FIELDS = {
    username: [required],
    password: [required],
};
const LOGIN_INITIAL = { username: '', password: '' };

const LoginForm = ({ onSwitchToForgot }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [showResend, setShowResend] = useState(false);
    const [resendEmail, setResendEmail] = useState('');
    const [resendStatus, setResendStatus] = useState('');
    const oauthCallbackHandled = useRef(false);
    // Snapshot al primo render: AuthLanding non deve poter togliere code/error
    // dalla query prima che parta lo scambio con il backend.
    const oauthCallback = useRef(null);
    if (oauthCallback.current === null) {
        const params = new URLSearchParams(window.location.search);
        oauthCallback.current = {
            code: params.get('code'),
            error: params.get('error'),
            errorDescription: params.get('error_description'),
            provider: sessionStorage.getItem('oauth_provider'),
        };
    }
    const navigate = useNavigate();

    const { values, errors, touched, handleChange, handleBlur, validateAll } =
        useFormValidation(LOGIN_FIELDS, LOGIN_INITIAL);

    const handleLoginSuccess = (userData, authToken) => {
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('user', JSON.stringify(userData));

        const pending = readPendingInvitation();
        if (!pending) {
            navigate(HOME_PATH);
            return;
        }

        if (userData.username === pending.username) {
            navigate(invitationPath(pending));
            return;
        }

        localStorage.removeItem('pendingInvitation');
        navigate(HOME_PATH);
    };

    // Callback OAuth: /welcome?code=... oppure ?error=...
    // Il ref evita il doppio scambio del code con StrictMode.
    useEffect(() => {
        const { code, error: oauthError, errorDescription: oauthErrorDescription, provider } = oauthCallback.current;

        if (oauthCallbackHandled.current) return;

        if (!provider || !CODE_EXCHANGE[provider]) {
            if (code || oauthError) {
                window.history.replaceState(null, '', window.location.pathname);
                setError('Provider OAuth mancante o non riconosciuto. Riprova il login.');
            }
            return;
        }

        oauthCallbackHandled.current = true;
        sessionStorage.removeItem('oauth_provider');
        window.history.replaceState(null, '', window.location.pathname);

        const label = providerLabel(provider);

        if (oauthError) {
            setError(oauthErrorDescription || `Login con ${label} non completato.`);
            return;
        }

        if (!code) {
            setError('Codice OAuth mancante.');
            return;
        }

        const redirectUri = callbackUrl();
        setIsLoading(true);

        CODE_EXCHANGE[provider](code, redirectUri)
            .then(({ ok, status, body }) => {
                if (!ok) {
                    console.error(`[${provider} OAuth] risposta non ok`, { status, body });
                    throw new Error(describeOauthFailure(status, body, label));
                }

                const { token: authToken, username, email } = body;
                handleLoginSuccess({ username, email }, authToken);
            })
            .catch((err) => {
                setError(err.message || `Errore durante il login con ${label}.`);
            })
            .finally(() => {
                setIsLoading(false);
            });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Utente già autenticato: redirect
    useEffect(() => {
        const authToken = localStorage.getItem('authToken');
        if (!authToken) return;

        const pending = readPendingInvitation();
        navigate(pending ? invitationPath(pending) : HOME_PATH);
    }, [navigate]);

    // Nasconde l'errore dopo 3 secondi
    useEffect(() => {
        if (!error) return;
        const timer = setTimeout(() => setError(''), 8000);
        return () => clearTimeout(timer);
    }, [error]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Sincrona: valida tutto e marca i campi come touched
        if (!validateAll()) return;

        setIsLoading(true);
        try {
            const { ok, body } = await login(values);

            if (!ok) {
                const errorMsg = messageFromBody(body, 'Login non riuscito. Controlla le credenziali.');
                if (errorMsg.toLowerCase().includes('verifica')) {
                    setShowResend(true);
                }
                throw new Error(errorMsg);
            }

            const { token, username, email } = body;
            setShowResend(false);
            handleLoginSuccess({ username, email }, token);
        } catch (err) {
            setError(err.message || 'Si è verificato un errore durante il login');
        } finally {
            setIsLoading(false);
        }
    };

    const handleResendVerification = async () => {
        if (!resendEmail.trim()) {
            setResendStatus('Inserisci la tua email');
            return;
        }
        try {
            const { ok, body } = await resendVerificationEmail(resendEmail.trim());
            const text = messageFromBody(body, ok ? 'Email inviata!' : 'Invio non riuscito');
            setResendStatus(ok ? (text || 'Email inviata!') : text);
        } catch {
            setResendStatus('Errore di connessione');
        }
    };

    const fieldClass = (name) =>
        touched[name] && errors[name]
            ? `${signupStyles.inputField} ${sharedStyles.inputError}`
            : signupStyles.inputField;

    return (
        <div>
            <form onSubmit={handleSubmit} noValidate>
                <div className={signupStyles.inputGroup}>
                    <label htmlFor="username" className={signupStyles.label}>Username*</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        placeholder="Il tuo username"
                        value={values.username}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isLoading}
                        className={fieldClass('username')}
                    />
                    {touched.username && errors.username && (
                        <span className={sharedStyles.fieldErrorText}>
                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                            {errors.username}
                        </span>
                    )}
                </div>

                <div className={signupStyles.inputGroup}>
                    <div className={authStyles.passwordHeader}>
                        <label htmlFor="password" className={signupStyles.label}>Password*</label>
                        {onSwitchToForgot && (
                            <button
                                type="button"
                                className={signupStyles.forgotLink}
                                onClick={onSwitchToForgot}
                            >
                                Password dimenticata?
                            </button>
                        )}
                    </div>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="••••••••"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isLoading}
                        className={fieldClass('password')}
                    />
                    {touched.password && errors.password && (
                        <span className={sharedStyles.fieldErrorText}>
                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                            {errors.password}
                        </span>
                    )}
                </div>

                {error && (
                    <div className={sharedStyles.centralizedError}>{error}</div>
                )}

                {showResend && (
                    <div className={authStyles.resendBox}>
                        <p>Non hai ricevuto l'email di verifica?</p>
                        <input
                            type="email"
                            className={signupStyles.inputField}
                            placeholder="La tua email"
                            value={resendEmail}
                            onChange={(e) => setResendEmail(e.target.value)}
                        />
                        <button type="button" className={authStyles.secondaryButton} onClick={handleResendVerification}>
                            Reinvia verifica
                        </button>
                        {resendStatus && <p className={authStyles.resendStatus}>{resendStatus}</p>}
                    </div>
                )}

                <button
                    type="submit"
                    className={`${signupStyles.submitButton} ${sharedStyles.pulseConfirm}`}
                    disabled={isLoading}
                >
                    {isLoading ? 'Accesso...' : 'Accedi'}
                </button>
            </form>

            <Oauth2LoginButton onLoginSuccess={handleLoginSuccess} />
        </div>
    );
};

export default LoginForm;