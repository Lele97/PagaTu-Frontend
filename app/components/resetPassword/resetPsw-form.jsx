import { useEffect, useState } from 'react';
import styles from '~/styles/resetPsw.module.css';
import sharedStyles from '~/styles/shared.module.css';
import CoffeePatternIcons from '~/components/shared/CoffeePatternIcons.jsx';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { resetPassword, validateResetToken } from '~/utils/apiService';
import {
    hasNumber,
    hasSpecialChar,
    hasUppercase,
    minLength,
    required,
    useFormValidation,
} from '~/utils/useFormValidation';

const RESET_FIELDS = {
    password: [required, minLength(6), hasUppercase, hasNumber, hasSpecialChar],
    repetpassword: [required],
};

const RESET_INITIAL = { password: '', repetpassword: '' };

const ResetPswForm = () => {
    const [error, setError] = useState(null);
    const [token, setToken] = useState(null);
    const [success, setSuccess] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [mismatchError, setMismatchError] = useState('');
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const checkTokenExpired = async () => {
            const keyToken = searchParams.get('key');
            setToken(keyToken);

            if (!keyToken) {
                navigate('/errore-token', {
                    replace: true,
                    state: { errorMessage: 'Token mancante' },
                });
                return;
            }

            try {
                const { ok, status, body: data } = await validateResetToken(keyToken);

                if (!ok) {
                    if (status === 401) {
                        navigate('/errore-token', {
                            replace: true,
                            state: { errorMessage: 'Token invalido o scaduto' },
                        });
                        return;
                    }

                    if (status === 503) {
                        navigate('/errore-token', {
                            replace: true,
                            state: { errorMessage: 'Errore di connessione al server.' },
                        });
                        return;
                    }
                }

                if (data == null || typeof data !== 'object') {
                    navigate('/errore-token', {
                        replace: true,
                        state: { errorMessage: 'Risposta non valida dal server' },
                    });
                    return;
                }

                if (!data?.valid) {
                    navigate('/errore-token', {
                        replace: true,
                        state: { errorMessage: 'Token non valido' },
                    });
                    return;
                }

                localStorage.setItem('email', data.email);
            } catch {
                navigate('/errore-token', {
                    replace: true,
                    state: { errorMessage: 'Errore di connessione al server' },
                });
            }
        };

        checkTokenExpired();
    }, [searchParams, navigate]);

    useEffect(() => {
        if (!success) return undefined;
        const timer = setTimeout(() => setSuccess(null), 3000);
        return () => clearTimeout(timer);
    }, [success]);

    useEffect(() => {
        if (!error) return undefined;
        const timer = setTimeout(() => setError(null), 4000);
        return () => clearTimeout(timer);
    }, [error]);

    const { values, errors, touched, handleChange, handleBlur, validateAll } =
        useFormValidation(RESET_FIELDS, RESET_INITIAL);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setMismatchError('');

        if (!validateAll()) return;

        if (values.password !== values.repetpassword) {
            setMismatchError('Le password non corrispondono');
            return;
        }

        setIsLoading(true);
        const userEmail = localStorage.getItem('email');

        try {
            const { ok } = await resetPassword(token, { email: userEmail, password: values.password });

            if (!ok) {
                setError('Errore durante il reset della password. Riprova più tardi.');
                return;
            }

            localStorage.removeItem('email');
            setSuccess('Password resettata con successo');
            setTimeout(() => navigate('/welcome'), 2000);
        } catch (err) {
            setError('Errore durante il reset della password: ' + err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const repeatErr = mismatchError || (touched.repetpassword ? errors.repetpassword : '');

    return (
        <div className={styles.resetPswPage}>
            <CoffeePatternIcons />
            <div className={styles.container}>
                <div className={styles['header-container']}>
                    <img src="/pagaTu.svg" alt="Logo" className={styles.logo} />
                    <div className={styles.appTitle}>
                        <h1 className={styles.appTitlecolor}>P</h1>
                        <h1 className={styles.appTitlecolor2}>a</h1>
                        <h1 className={styles.appTitlecolor}>g</h1>
                        <h1 className={styles.appTitlecolor2}>a</h1>
                        <br />
                        <h1 className={styles.appTitlecolor}>T</h1>
                        <h1 className={styles.appTitlecolor2}>u</h1>
                    </div>
                </div>

                <div className={styles.resetPswForm}>
                    <h2 className={styles.title}>Reimposta la password</h2>

                    <div className={styles.rules}>
                        <p className={styles.rule_p}>La nuova password deve:</p>
                        <ul className={styles.rule_ul}>
                            <li>essere di almeno 6 caratteri</li>
                            <li>contenere almeno una lettera minuscola</li>
                            <li>contenere almeno una lettera maiuscola</li>
                            <li>contenere almeno un numero</li>
                            <li>contenere almeno un carattere speciale</li>
                        </ul>
                    </div>

                    <form onSubmit={handleSubmit} className={styles.form} noValidate>
                        <div className={styles.inputGroup}>
                            <label htmlFor="password" className={styles.label}>Nuova password*</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                className={`${styles.inputField} ${touched.password && errors.password ? sharedStyles.inputError : ''}`}
                                placeholder="Inserisci la tua nuova password"
                                value={values.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                required
                            />
                            {touched.password && errors.password && (
                                <span className={sharedStyles.fieldErrorText}>
                                    <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                                    {errors.password}
                                </span>
                            )}
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="repetpassword" className={styles.label}>Conferma password*</label>
                            <input
                                type="password"
                                id="repetpassword"
                                name="repetpassword"
                                className={`${styles.inputField} ${repeatErr ? sharedStyles.inputError : ''}`}
                                placeholder="Reinserisci la tua nuova password"
                                value={values.repetpassword}
                                onChange={(e) => {
                                    handleChange(e);
                                    if (mismatchError) setMismatchError('');
                                }}
                                onBlur={handleBlur}
                                required
                            />
                            {repeatErr && (
                                <span className={sharedStyles.fieldErrorText}>
                                    <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                                    {repeatErr}
                                </span>
                            )}
                        </div>

                        {error && <div className={sharedStyles.centralizedError}>{error}</div>}
                        {success && <div className={styles.successMessage}>{success}</div>}

                        <button
                            type="submit"
                            className={`${styles.submitButton} ${sharedStyles.pulseConfirm}`}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Reset in corso...' : 'Salva nuova password'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPswForm;
