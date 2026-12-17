import { useState } from 'react';
import signupStyles from '~/styles/signup.module.css';
import sharedStyles from '~/styles/shared.module.css';
import { forgotPassword } from '~/utils/apiService';
import { email, required, useFormValidation } from '~/utils/useFormValidation';

const FORGOT_FIELDS = {
    email: [required, email],
};

const FORGOT_INITIAL = { email: '' };

const ForgotPswForm = ({ onSwitchToLogin }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    const { values, errors, touched, handleChange, handleBlur, validateAll } =
        useFormValidation(FORGOT_FIELDS, FORGOT_INITIAL);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!validateAll()) return;

        setIsLoading(true);
        try {
            const { ok, body } = await forgotPassword(values.email.trim());

            if (!ok) {
                setError(body?.message || 'Errore durante l’invio dell’email');
                return;
            }

            setSuccess('Email di reset inviata! Controlla la tua casella di posta.');
        } catch {
            setError('Errore di connessione. Riprova più tardi.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className={signupStyles.authPanelHeader}>
                <h2 className={signupStyles.title}>Hai dimenticato la password?</h2>
                <p className={signupStyles.authSubtitle}>
                    Inserisci l&apos;email con cui ti sei registrato: ti invieremo il link per reimpostare la password.
                </p>
            </div>
            <form onSubmit={handleSubmit} noValidate>
                <div className={signupStyles.inputGroup}>
                    <label htmlFor="forgot-email" className={signupStyles.label}>Email*</label>
                    <input
                        type="email"
                        id="forgot-email"
                        name="email"
                        className={`${signupStyles.inputField} ${touched.email && errors.email ? sharedStyles.inputError : ''}`}
                        placeholder="inserisci@email.com"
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

                {error && <div className={sharedStyles.centralizedError}>{error}</div>}
                {success && <div className={signupStyles.successMessage}>{success}</div>}

                <button
                    type="submit"
                    className={`${signupStyles.submitButton} ${sharedStyles.pulseConfirm}`}
                    disabled={isLoading}
                >
                    {isLoading ? 'Invio in corso...' : 'Invia link di reset'}
                </button>

                {onSwitchToLogin && (
                    <div className={signupStyles.loginLink}>
                        Hai già un account?{' '}
                        <button type="button" onClick={onSwitchToLogin}>
                            Torna al login
                        </button>
                    </div>
                )}
            </form>
        </>
    );
};

export default ForgotPswForm;
