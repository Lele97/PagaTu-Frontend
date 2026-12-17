import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from '~/styles/signup.module.css';
import sharedStyles from '~/styles/shared.module.css';
import ToggleSwitch from '~/components/shared/ToggleSwitch.jsx';
import { register } from '~/utils/apiService';
import DatePickerModal from './modal/datePickerModal';
import { PRIVACY_PATH, TERMS_PATH } from '~/utils/routes';
import {
    alphaNumUnderscore,
    email,
    hasNumber,
    hasSpecialChar,
    hasUppercase,
    maxLength,
    minLength,
    required,
    useFormValidation,
} from '~/utils/useFormValidation';

const SIGNUP_FIELDS = {
    username: [required, minLength(6), maxLength(20), alphaNumUnderscore],
    email: [required, email],
    password: [required, minLength(8), hasUppercase, hasNumber, hasSpecialChar],
    dateOfBirth: [required],
    firstName: [required],
    lastName: [required],
};

const SIGNUP_INITIAL = {
    username: '',
    email: '',
    password: '',
    dateOfBirth: '',
    firstName: '',
    lastName: '',
};

const SignupForm = ({ onSwitchToLogin }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [showDatePickerModal, setShowDatePickerModal] = useState(false);

    const { values, errors, touched, handleChange, handleBlur, setFieldValue, validateAll } =
        useFormValidation(SIGNUP_FIELDS, SIGNUP_INITIAL);

    useEffect(() => {
        if (!error) return undefined;
        const timer = setTimeout(() => setError(''), 4000);
        return () => clearTimeout(timer);
    }, [error]);

    const handleDateSelect = (date) => {
        setFieldValue('dateOfBirth', date, true);
        setShowDatePickerModal(false);
    };

    const formatDate = (dateString) => {
        if (!dateString) {
            return (
                <div className={styles.PlaceholderDiv}>
                    <p className={styles.PlaceholderText}>GG/Mese/AAAA</p>
                    <i className="fa-solid fa-calendar" aria-hidden="true" />
                </div>
            );
        }
        const date = new Date(dateString);
        return date.toLocaleDateString('it-IT', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
        });
    };

    const fieldClass = (name, extra = '') =>
        `${styles.inputField} ${extra} ${touched[name] && errors[name] ? sharedStyles.inputError : ''}`.trim();

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        if (!validateAll()) {
            return;
        }

        if (!acceptedTerms) {
            setError("Per registrarti devi accettare le Condizioni d'uso e l'Informativa privacy");
            return;
        }

        setIsLoading(true);

        const registration = {
            username: values.username.trim(),
            password: values.password,
            email: values.email.trim(),
            dateOfBirth: values.dateOfBirth,
            firstName: values.firstName.trim(),
            lastName: values.lastName.trim(),
        };

        try {
            const { ok, status, body: data } = await register(registration);

            if (!ok) {
                if (status === 405) {
                    setError('Errore di connessione al server.');
                } else if (status === 409) {
                    switch (data?.message) {
                        case 'Email already exists':
                            setError("Un'utenza con questa email è già presente nel sistema.");
                            break;
                        case 'Username already exists':
                            setError("Un'utenza con questo username è già presente nel sistema.");
                            break;
                        default:
                            setError('Registrazione fallita.');
                    }
                } else {
                    setError(data?.message || 'Registrazione fallita.');
                }
                return;
            }

            setSuccessMessage("Registrazione completata! Controlla la tua email per verificare l'account prima di accedere.");

            setTimeout(() => {
                onSwitchToLogin?.();
            }, 4000);
        } catch (err) {
            setError('Errore di registrazione. ' + err.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div className={styles.inputGrid}>
                <div className={styles.inputGroup}>
                    <label htmlFor="signup-username" className={styles.label}>Username*</label>
                    <input
                        type="text"
                        id="signup-username"
                        name="username"
                        placeholder="Es. mario_rossi"
                        className={fieldClass('username')}
                        value={values.username}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                    />
                    {touched.username && errors.username && (
                        <span className={sharedStyles.fieldErrorText}>
                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                            {errors.username}
                        </span>
                    )}
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="signup-email" className={styles.label}>Email*</label>
                    <input
                        type="email"
                        id="signup-email"
                        name="email"
                        placeholder="nome@esempio.it"
                        className={fieldClass('email')}
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                    />
                    {touched.email && errors.email && (
                        <span className={sharedStyles.fieldErrorText}>
                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                            {errors.email}
                        </span>
                    )}
                </div>
            </div>

            <div className={styles.inputGrid}>
                <div className={styles.inputGroup}>
                    <label htmlFor="signup-password" className={styles.label}>Password*</label>
                    <input
                        type="password"
                        id="signup-password"
                        name="password"
                        placeholder="Almeno 8 caratteri"
                        className={fieldClass('password')}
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
                    <label htmlFor="dateOfBirth" className={styles.label}>Data di nascita*</label>
                    <button
                        type="button"
                        id="dateOfBirth"
                        className={fieldClass('dateOfBirth', styles.buttonInputField)}
                        onClick={() => setShowDatePickerModal((prev) => !prev)}
                    >
                        {formatDate(values.dateOfBirth)}
                    </button>
                    {touched.dateOfBirth && errors.dateOfBirth && (
                        <span className={sharedStyles.fieldErrorText}>
                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                            {errors.dateOfBirth}
                        </span>
                    )}
                </div>
            </div>

            {showDatePickerModal && (
                <DatePickerModal
                    initialDate={values.dateOfBirth}
                    onConfirm={handleDateSelect}
                    onClose={() => setShowDatePickerModal(false)}
                />
            )}

            <div className={styles.inputGrid}>
                <div className={styles.inputGroup}>
                    <label htmlFor="firstName" className={styles.label}>Nome*</label>
                    <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        placeholder="Mario"
                        className={fieldClass('firstName')}
                        value={values.firstName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                    />
                    {touched.firstName && errors.firstName && (
                        <span className={sharedStyles.fieldErrorText}>
                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                            {errors.firstName}
                        </span>
                    )}
                </div>

                <div className={styles.inputGroup}>
                    <label htmlFor="lastName" className={styles.label}>Cognome*</label>
                    <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        placeholder="Rossi"
                        className={fieldClass('lastName')}
                        value={values.lastName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                    />
                    {touched.lastName && errors.lastName && (
                        <span className={sharedStyles.fieldErrorText}>
                            <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                            {errors.lastName}
                        </span>
                    )}
                </div>
            </div>

            <div className={styles.legalConsent}>
                <ToggleSwitch
                    id="acceptTerms"
                    checked={acceptedTerms}
                    onChange={setAcceptedTerms}
                />
                <label htmlFor="acceptTerms" className={styles.legalConsentText}>
                    Ho letto e accetto le <Link to={TERMS_PATH}>Condizioni d&apos;uso</Link> e l&apos;<Link to={PRIVACY_PATH}>Informativa privacy</Link>.
                </label>
            </div>

            {error && <div className={sharedStyles.centralizedError}>{error}</div>}
            {successMessage && <div className={styles.successMessage}>{successMessage}</div>}

            <button
                type="submit"
                className={`${styles.submitButton} ${sharedStyles.pulseConfirm}`}
                disabled={isLoading || !acceptedTerms}
            >
                {isLoading ? 'Registrazione in corso...' : 'Registrati'}
            </button>
        </form>
    );
};

export default SignupForm;
