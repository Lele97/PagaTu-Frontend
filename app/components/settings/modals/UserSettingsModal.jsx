import React, { useCallback, useEffect, useState } from 'react';
import ModalWrapper from '~/components/shared/modalWrapper.jsx';
import ModalButtons from '~/components/shared/modalButtons.jsx';
import ErrorSuccessMessages from '~/components/shared/errorSuccessMessages.jsx';
import ToggleSwitch from '~/components/shared/ToggleSwitch.jsx';
import TapPillTabs from '~/components/shared/TapPillTabs.jsx';
import { useSettings } from '~/context/SettingsContext.jsx';
import { PAYMENT_METHODS } from '~/components/shared/PaymentMethodLinks.jsx';
import styles from '~/styles/settings.module.css';
import sharedStyles from '~/styles/shared.module.css';
import {
    changePassword,
    fetchAuthProfile,
    fetchCoffeeProfile,
    fetchPaymentLinks,
    fetchPreferences,
    updateAuthProfile,
    updateCoffeeProfile,
    updatePaymentLinks,
    updatePreferences,
} from '~/utils/apiService';

const TABS = [
    { id: 'profile', label: 'Profilo', icon: 'user' },
    { id: 'payments', label: 'Pagamenti', icon: 'wallet' },
    { id: 'preferences', label: 'Preferenze', icon: 'bell' },
    { id: 'security', label: 'Sicurezza', icon: 'shield-halved' },
];

const validateUrl = (value) => {
    const trimmed = (value || '').trim();
    if (!trimmed) return '';
    try {
        const url = new URL(trimmed);
        if (url.protocol !== 'http:' && url.protocol !== 'https:') {
            return 'Il link deve iniziare con https:// o http://';
        }
        return '';
    } catch {
        return 'Inserisci un URL valido (es. https://...)';
    }
};

const validatePasswordComplexity = (password) => {
    if (!password) return 'Inserisci la nuova password';
    if (password.length < 8) return 'Almeno 8 caratteri';
    if (!/[a-z]/.test(password)) return 'Almeno una lettera minuscola';
    if (!/[A-Z]/.test(password)) return 'Almeno una lettera maiuscola';
    if (!/[0-9]/.test(password)) return 'Almeno un numero';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return 'Almeno un carattere speciale';
    return '';
};

const UserSettingsModal = () => {
    const { userSettingsOpen, userSettingsTab, closeUserSettings } = useSettings();

    const [activeTab, setActiveTab] = useState('profile');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    const [authProfile, setAuthProfile] = useState({ firstName: '', lastName: '', email: '', username: '' });
    const [coffeeProfile, setCoffeeProfile] = useState({ name: '', lastname: '', avatarKey: 'default' });
    const [satispayLink, setSatispayLink] = useState('');
    const [revolutLink, setRevolutLink] = useState('');
    const [paypalLink, setPaypalLink] = useState('');
    const [postepayLink, setPostepayLink] = useState('');
    const [emailTurnReminders, setEmailTurnReminders] = useState(true);
    const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

    useEffect(() => {
        if (userSettingsOpen) setActiveTab(userSettingsTab);
    }, [userSettingsOpen, userSettingsTab]);

    const loadData = useCallback(async () => {
        setLoading(true);
        setError('');
        setFieldErrors({});
        try {
            const [auth, coffee, prefs, links] = await Promise.all([
                fetchAuthProfile(),
                fetchCoffeeProfile(),
                fetchPreferences(),
                fetchPaymentLinks(),
            ]);
            setAuthProfile({
                firstName: auth?.firstName || '',
                lastName: auth?.lastName || '',
                email: auth?.email || '',
                username: auth?.username || '',
            });
            setCoffeeProfile({
                name: coffee?.name || '',
                lastname: coffee?.lastname || '',
                avatarKey: coffee?.avatarKey || 'default',
            });
            setEmailTurnReminders(prefs?.emailTurnReminders !== false);
            setSatispayLink(links?.satispayLink || '');
            setRevolutLink(links?.revolutLink || '');
            setPaypalLink(links?.paypalLink || '');
            setPostepayLink(links?.postepayLink || '');
        } catch (err) {
            setError(err.message || 'Errore nel caricamento');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (userSettingsOpen) loadData();
    }, [userSettingsOpen, loadData]);

    const showSuccess = (msg) => {
        setSuccess(msg);
        setTimeout(() => setSuccess(''), 1000);
    };

    const switchTab = (tabId) => {
        setActiveTab(tabId);
        setError('');
        setSuccess('');
        setFieldErrors({});
    };

    const saveProfile = async (e) => {
        e.preventDefault();
        setError('');
        const firstErr = !(coffeeProfile.name || authProfile.firstName).trim() ? 'Il nome è obbligatorio' : '';
        const lastErr = !(coffeeProfile.lastname || authProfile.lastName).trim() ? 'Il cognome è obbligatorio' : '';
        if (firstErr || lastErr) {
            setFieldErrors({ firstName: firstErr, lastName: lastErr });
            return;
        }
        setFieldErrors({});
        setSaving(true);
        try {
            await Promise.all([
                updateAuthProfile({
                    firstName: authProfile.firstName.trim(),
                    lastName: authProfile.lastName.trim(),
                }),
                updateCoffeeProfile({
                    name: coffeeProfile.name.trim(),
                    lastname: coffeeProfile.lastname.trim(),
                }),
            ]);
            showSuccess('Profilo aggiornato');
        } catch (err) {
            setError(err.message || 'Errore nel salvataggio');
        } finally {
            setSaving(false);
        }
    };

    const savePayments = async (e) => {
        e.preventDefault();
        setError('');
        const satErr = validateUrl(satispayLink);
        const revErr = validateUrl(revolutLink);
        const payErr = validateUrl(paypalLink);
        const postErr = validateUrl(postepayLink);
        if (satErr || revErr || payErr || postErr) {
            setFieldErrors({
                satispayLink: satErr,
                revolutLink: revErr,
                paypalLink: payErr,
                postepayLink: postErr,
            });
            return;
        }
        setFieldErrors({});
        setSaving(true);
        try {
            const data = await updatePaymentLinks({
                satispayLink: satispayLink.trim(),
                revolutLink: revolutLink.trim(),
                paypalLink: paypalLink.trim(),
                postepayLink: postepayLink.trim(),
            });
            setSatispayLink(data?.satispayLink || '');
            setRevolutLink(data?.revolutLink || '');
            setPaypalLink(data?.paypalLink || '');
            setPostepayLink(data?.postepayLink || '');
            showSuccess('Link aggiornati');
        } catch (err) {
            setError(err.message || 'Errore nel salvataggio');
        } finally {
            setSaving(false);
        }
    };

    const savePreferences = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            await updatePreferences({ emailTurnReminders });
            showSuccess('Preferenze aggiornate');
        } catch (err) {
            setError(err.message || 'Errore nel salvataggio');
        } finally {
            setSaving(false);
        }
    };

    const savePassword = async (e) => {
        e.preventDefault();
        setError('');
        const curErr = !passwordForm.currentPassword ? 'Inserisci la password attuale' : '';
        const newErr = validatePasswordComplexity(passwordForm.newPassword);
        const confErr = !passwordForm.confirmPassword
            ? 'Conferma la nuova password'
            : passwordForm.newPassword !== passwordForm.confirmPassword
                ? 'Le password non coincidono'
                : '';

        if (curErr || newErr || confErr) {
            setFieldErrors({ currentPassword: curErr, newPassword: newErr, confirmPassword: confErr });
            return;
        }

        setFieldErrors({});
        setSaving(true);
        try {
            await changePassword({
                currentPassword: passwordForm.currentPassword,
                newPassword: passwordForm.newPassword,
            });
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
            showSuccess('Password aggiornata');
        } catch (err) {
            setError(err.message || 'Errore nel cambio password');
        } finally {
            setSaving(false);
        }
    };

    const renderFieldError = (msg) => msg && (
        <span className={sharedStyles.fieldErrorText}>
            <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
            {msg}
        </span>
    );

    const renderContent = () => {
        if (loading) return <p className={styles.loading}>Caricamento...</p>;

        switch (activeTab) {
            case 'profile':
                return (
                    <form onSubmit={saveProfile} noValidate>
                        <div className={styles.modalBody}>
                            <p className={styles.sectionHint}>
                                Aggiorna i tuoi dati personali. L&apos;username non è modificabile.
                            </p>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="profileUsername">Username</label>
                                <input id="profileUsername" className={sharedStyles.formInput} value={authProfile.username} disabled />
                            </div>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="profileEmail">Email</label>
                                <input id="profileEmail" className={sharedStyles.formInput} value={authProfile.email} disabled />
                            </div>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="firstName">Nome</label>
                                <input
                                    id="firstName"
                                    className={`${sharedStyles.formInput} ${fieldErrors.firstName ? sharedStyles.inputError : ''}`}
                                    value={coffeeProfile.name || authProfile.firstName}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setCoffeeProfile((p) => ({ ...p, name: val }));
                                        setAuthProfile((p) => ({ ...p, firstName: val }));
                                        if (fieldErrors.firstName) {
                                            setFieldErrors((fe) => ({ ...fe, firstName: val.trim() ? '' : 'Il nome è obbligatorio' }));
                                        }
                                    }}
                                />
                                {renderFieldError(fieldErrors.firstName)}
                            </div>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="lastName">Cognome</label>
                                <input
                                    id="lastName"
                                    className={`${sharedStyles.formInput} ${fieldErrors.lastName ? sharedStyles.inputError : ''}`}
                                    value={coffeeProfile.lastname || authProfile.lastName}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setCoffeeProfile((p) => ({ ...p, lastname: val }));
                                        setAuthProfile((p) => ({ ...p, lastName: val }));
                                        if (fieldErrors.lastName) {
                                            setFieldErrors((fe) => ({ ...fe, lastName: val.trim() ? '' : 'Il cognome è obbligatorio' }));
                                        }
                                    }}
                                />
                                {renderFieldError(fieldErrors.lastName)}
                            </div>
                        </div>
                        <ErrorSuccessMessages error={error} successMessage={success} />
                        <ModalButtons
                            modalHaveForm
                            isSubmitting={saving}
                            submitText="Salva profilo"
                            submitLoadingText="Salvataggio..."
                            onCancel={closeUserSettings}
                            pulse
                        />
                    </form>
                );

            case 'payments':
                return (
                    <form onSubmit={savePayments} noValidate>
                        <div className={styles.modalBody}>
                            <p className={styles.sectionHint}>
                                Aggiungi i tuoi link Satispay, Revolut, PayPal o PostePay. I membri del gruppo li vedranno nel bilancio per rimborsarti.
                            </p>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="satispay"><span><PAYMENT_METHODS[0].Logo /> Link Satispay</span></label>
                                <input
                                    id="satispay"
                                    type="url"
                                    className={`${sharedStyles.formInput} ${fieldErrors.satispayLink ? sharedStyles.inputError : ''}`}
                                    value={satispayLink}
                                    onChange={(e) => {
                                        setSatispayLink(e.target.value);
                                        if (fieldErrors.satispayLink) {
                                            setFieldErrors((fe) => ({ ...fe, satispayLink: validateUrl(e.target.value) }));
                                        }
                                    }}
                                    onBlur={() => setFieldErrors((fe) => ({ ...fe, satispayLink: validateUrl(satispayLink) }))}
                                    placeholder="https://www.satispay.com/..."
                                />
                                {renderFieldError(fieldErrors.satispayLink)}
                            </div>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="revolut"><span><PAYMENT_METHODS[1].Logo /> Link Revolut</span></label>
                                <input
                                    id="revolut"
                                    type="url"
                                    className={`${sharedStyles.formInput} ${fieldErrors.revolutLink ? sharedStyles.inputError : ''}`}
                                    value={revolutLink}
                                    onChange={(e) => {
                                        setRevolutLink(e.target.value);
                                        if (fieldErrors.revolutLink) {
                                            setFieldErrors((fe) => ({ ...fe, revolutLink: validateUrl(e.target.value) }));
                                        }
                                    }}
                                    onBlur={() => setFieldErrors((fe) => ({ ...fe, revolutLink: validateUrl(revolutLink) }))}
                                    placeholder="https://revolut.me/..."
                                />
                                {renderFieldError(fieldErrors.revolutLink)}
                            </div>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="paypal"><span><PAYMENT_METHODS[2].Logo /> Link PayPal</span></label>
                                <input
                                    id="paypal"
                                    type="url"
                                    className={`${sharedStyles.formInput} ${fieldErrors.paypalLink ? sharedStyles.inputError : ''}`}
                                    value={paypalLink}
                                    onChange={(e) => {
                                        setPaypalLink(e.target.value);
                                        if (fieldErrors.paypalLink) {
                                            setFieldErrors((fe) => ({ ...fe, paypalLink: validateUrl(e.target.value) }));
                                        }
                                    }}
                                    onBlur={() => setFieldErrors((fe) => ({ ...fe, paypalLink: validateUrl(paypalLink) }))}
                                    placeholder="https://paypal.me/..."
                                />
                                {renderFieldError(fieldErrors.paypalLink)}
                            </div>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="postepay"><span><PAYMENT_METHODS[3].Logo /> Link PostePay</span></label>
                                <input
                                    id="postepay"
                                    type="url"
                                    className={`${sharedStyles.formInput} ${fieldErrors.postepayLink ? sharedStyles.inputError : ''}`}
                                    value={postepayLink}
                                    onChange={(e) => {
                                        setPostepayLink(e.target.value);
                                        if (fieldErrors.postepayLink) {
                                            setFieldErrors((fe) => ({ ...fe, postepayLink: validateUrl(e.target.value) }));
                                        }
                                    }}
                                    onBlur={() => setFieldErrors((fe) => ({ ...fe, postepayLink: validateUrl(postepayLink) }))}
                                    placeholder="https://..."
                                />
                                {renderFieldError(fieldErrors.postepayLink)}
                            </div>
                        </div>
                        <ErrorSuccessMessages error={error} successMessage={success} />
                        <ModalButtons
                            modalHaveForm
                            isSubmitting={saving}
                            submitText="Salva link"
                            submitLoadingText="Salvataggio..."
                            onCancel={closeUserSettings}
                            pulse
                        />
                    </form>
                );

            case 'preferences':
                return (
                    <form onSubmit={savePreferences}>
                        <div className={styles.modalBody}>
                            <p className={styles.sectionHint}>Gestisci le notifiche e le preferenze dell&apos;app.</p>
                            <ToggleSwitch
                                id="emailTurnReminders"
                                checked={emailTurnReminders}
                                onChange={setEmailTurnReminders}
                                label="Ricevi promemoria email quando è il tuo turno"
                            />
                        </div>
                        <ErrorSuccessMessages error={error} successMessage={success} />
                        <ModalButtons
                            modalHaveForm
                            isSubmitting={saving}
                            submitText="Salva preferenze"
                            submitLoadingText="Salvataggio..."
                            onCancel={closeUserSettings}
                            pulse
                        />
                    </form>
                );

            case 'security':
                return (
                    <form onSubmit={savePassword} noValidate>
                        <div className={styles.modalBody}>
                            <p className={styles.sectionHint}>
                                Usa almeno 8 caratteri con maiuscola, minuscola, numero e simbolo.
                            </p>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="currentPassword">Password attuale</label>
                                <input
                                    id="currentPassword"
                                    type="password"
                                    className={`${sharedStyles.formInput} ${fieldErrors.currentPassword ? sharedStyles.inputError : ''}`}
                                    value={passwordForm.currentPassword}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setPasswordForm((p) => ({ ...p, currentPassword: val }));
                                        if (fieldErrors.currentPassword) {
                                            setFieldErrors((fe) => ({ ...fe, currentPassword: val ? '' : 'Inserisci la password attuale' }));
                                        }
                                    }}
                                    required
                                />
                                {renderFieldError(fieldErrors.currentPassword)}
                            </div>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="newPassword">Nuova password</label>
                                <input
                                    id="newPassword"
                                    type="password"
                                    className={`${sharedStyles.formInput} ${fieldErrors.newPassword ? sharedStyles.inputError : ''}`}
                                    value={passwordForm.newPassword}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setPasswordForm((p) => ({ ...p, newPassword: val }));
                                        if (fieldErrors.newPassword) {
                                            setFieldErrors((fe) => ({ ...fe, newPassword: validatePasswordComplexity(val) }));
                                        }
                                    }}
                                    onBlur={() => setFieldErrors((fe) => ({ ...fe, newPassword: validatePasswordComplexity(passwordForm.newPassword) }))}
                                    required
                                />
                                {renderFieldError(fieldErrors.newPassword)}
                            </div>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="confirmPassword">Conferma password</label>
                                <input
                                    id="confirmPassword"
                                    type="password"
                                    className={`${sharedStyles.formInput} ${fieldErrors.confirmPassword ? sharedStyles.inputError : ''}`}
                                    value={passwordForm.confirmPassword}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setPasswordForm((p) => ({ ...p, confirmPassword: val }));
                                        if (fieldErrors.confirmPassword) {
                                            setFieldErrors((fe) => ({
                                                ...fe,
                                                confirmPassword: val === passwordForm.newPassword ? '' : 'Le password non coincidono',
                                            }));
                                        }
                                    }}
                                    required
                                />
                                {renderFieldError(fieldErrors.confirmPassword)}
                            </div>
                        </div>
                        <ErrorSuccessMessages error={error} successMessage={success} />
                        <ModalButtons
                            modalHaveForm
                            isSubmitting={saving}
                            submitText="Cambia password"
                            submitLoadingText="Salvataggio..."
                            onCancel={closeUserSettings}
                            pulse
                        />
                    </form>
                );

            default:
                return null;
        }
    };

    if (!userSettingsOpen) return null;

    return (
        <ModalWrapper onClose={closeUserSettings} title="Impostazioni" wide>
            <div className={styles.tabsWrap}>
                <TapPillTabs
                    tabs={TABS}
                    activeTab={activeTab}
                    onChange={switchTab}
                    ariaLabel="Sezioni impostazioni"
                    fullWidth
                />
            </div>
            {renderContent()}
        </ModalWrapper>
    );
};

export default UserSettingsModal;
