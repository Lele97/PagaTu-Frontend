import { useCallback, useEffect, useState } from 'react';
import ModalWrapper from '~/components/shared/modalWrapper.jsx';
import ModalButtons from '~/components/shared/modalButtons.jsx';
import ErrorSuccessMessages from '~/components/shared/errorSuccessMessages.jsx';
import ToggleSwitch from '~/components/shared/ToggleSwitch.jsx';
import TapPillTabs from '~/components/shared/TapPillTabs.jsx';
import { useSettings } from '~/context/SettingsContext.jsx';
import styles from '~/styles/settings.module.css';
import sharedStyles from '~/styles/shared.module.css';
import {
    fetchGroupSettings,
    removeGroupMember,
    updateGroupSettings,
} from '~/utils/apiService';
import { messageFromBody } from '~/utils/api';

const TABS = [
    { id: 'general', label: 'Generale', icon: 'sliders' },
    { id: 'rules', label: 'Regole', icon: 'scale-balanced' },
    { id: 'members', label: 'Membri', icon: 'users' },
];

const validateGroupName = (value) => {
    const trimmed = (value || '').trim();
    if (!trimmed) return 'Il nome del gruppo è obbligatorio';
    if (trimmed.length < 6) return 'Deve contenere almeno 6 caratteri';
    if (trimmed.length > 20) return 'Massimo 20 caratteri consentiti';
    if (!/^\w+$/.test(trimmed)) return 'Solo lettere, numeri e underscore';
    return '';
};

const GroupSettingsModal = ({
    groupName,
    isAdmin,
    onInviteMember,
    onDeleteGroup,
    onSettingsSaved,
}) => {
    const { groupSettingsOpen, closeGroupSettings } = useSettings();
    const [activeTab, setActiveTab] = useState('general');
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [fieldErrors, setFieldErrors] = useState({});

    const [settings, setSettings] = useState({
        name: '',
        description: '',
        newGroupName: '',
        maxSkipPerRound: '',
        payForEnabled: true,
        payForAdminOnly: false,
        members: [],
    });

    const loadSettings = useCallback(async () => {
        if (!groupName) return;
        setLoading(true);
        setError('');
        setFieldErrors({});
        try {
            const data = await fetchGroupSettings(groupName);
            setSettings({
                name: data.name || groupName,
                description: data.description || '',
                newGroupName: data.name || groupName,
                maxSkipPerRound: data.maxSkipPerRound ?? '',
                payForEnabled: data.payForEnabled !== false,
                payForAdminOnly: data.payForAdminOnly === true,
                members: data.members || [],
            });
        } catch (err) {
            setError(err.message || 'Errore nel caricamento');
        } finally {
            setLoading(false);
        }
    }, [groupName]);

    useEffect(() => {
        if (groupSettingsOpen && isAdmin) loadSettings();
    }, [groupSettingsOpen, isAdmin, loadSettings]);

    const showSuccess = (msg) => {
        setSuccess(msg);
        setTimeout(() => setSuccess(''), 3000);
    };

    const switchTab = (tabId) => {
        setActiveTab(tabId);
        setError('');
        setSuccess('');
        setFieldErrors({});
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setError('');

        if (activeTab === 'general') {
            const nameErr = validateGroupName(settings.newGroupName);
            if (nameErr) {
                setFieldErrors({ newGroupName: nameErr });
                return;
            }
        }

        if (activeTab === 'rules' && settings.maxSkipPerRound !== '') {
            const parsed = Number(settings.maxSkipPerRound);
            if (!Number.isInteger(parsed) || parsed < 0) {
                setFieldErrors({ maxSkipPerRound: 'Inserisci un numero intero maggiore o uguale a 0' });
                return;
            }
        }

        setFieldErrors({});
        setSaving(true);
        try {
            const body = {
                currentGroupName: groupName,
                description: settings.description.trim(),
                payForEnabled: settings.payForEnabled,
                payForAdminOnly: settings.payForAdminOnly,
            };
            const nextName = settings.newGroupName.trim();
            if (nextName && nextName !== groupName) {
                body.newGroupName = nextName;
            }
            if (settings.maxSkipPerRound !== '') {
                body.maxSkipPerRound = parseInt(settings.maxSkipPerRound, 10);
            } else {
                body.maxSkipPerRound = null;
            }

            const updated = await updateGroupSettings(body);
            showSuccess('Impostazioni salvate');
            onSettingsSaved?.(updated);
            await loadSettings();
        } catch (err) {
            setError(err.message || 'Errore nel salvataggio');
        } finally {
            setSaving(false);
        }
    };

    const removeMember = async (username) => {
        if (!window.confirm(`Rimuovere ${username} dal gruppo?`)) return;
        setSaving(true);
        setError('');
        try {
            const { ok, body } = await removeGroupMember(groupName, username);
            if (!ok) throw new Error(messageFromBody(body));
            showSuccess(`Membro ${username} rimosso`);
            await loadSettings();
        } catch (err) {
            setError(err.message || 'Errore nella rimozione');
        } finally {
            setSaving(false);
        }
    };

    if (!groupSettingsOpen || !isAdmin) return null;

    const renderContent = () => {
        if (loading) return <p className={styles.loading}>Caricamento...</p>;

        switch (activeTab) {
            case 'general':
                return (
                    <form onSubmit={handleSave} noValidate>
                        <div className={styles.modalBody}>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="groupName">Nome gruppo</label>
                                <input
                                    id="groupName"
                                    className={`${sharedStyles.formInput} ${fieldErrors.newGroupName ? sharedStyles.inputError : ''}`}
                                    value={settings.newGroupName}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setSettings((s) => ({ ...s, newGroupName: val }));
                                        if (fieldErrors.newGroupName) {
                                            setFieldErrors((fe) => ({ ...fe, newGroupName: validateGroupName(val) }));
                                        }
                                    }}
                                    onBlur={() => setFieldErrors((fe) => ({ ...fe, newGroupName: validateGroupName(settings.newGroupName) }))}
                                />
                                {fieldErrors.newGroupName && (
                                    <span className={sharedStyles.fieldErrorText}>
                                        <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                                        {fieldErrors.newGroupName}
                                    </span>
                                )}
                            </div>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="description">Descrizione</label>
                                <textarea
                                    id="description"
                                    className={sharedStyles.formInput}
                                    rows={3}
                                    value={settings.description}
                                    placeholder="Descrivi il tuo gruppo caffè..."
                                    onChange={(e) => setSettings((s) => ({ ...s, description: e.target.value }))}
                                />
                            </div>

                            <div className={styles.dangerZone}>
                                <div className={styles.dangerZoneText}>
                                    <strong>Zona pericolosa</strong>
                                    <span>Elimina definitivamente questo gruppo e i suoi turni.</span>
                                </div>
                                <button
                                    type="button"
                                    className={styles.dangerBtn}
                                    onClick={() => {
                                        closeGroupSettings();
                                        onDeleteGroup?.();
                                    }}
                                    disabled={saving}
                                >
                                    <i className="fa-solid fa-trash" aria-hidden="true" />
                                    Elimina gruppo
                                </button>
                            </div>
                        </div>
                        <ErrorSuccessMessages error={error} successMessage={success} />
                        <ModalButtons
                            modalHaveForm
                            isSubmitting={saving}
                            submitText="Salva modifiche"
                            submitLoadingText="Salvataggio..."
                            onCancel={closeGroupSettings}
                            pulse
                        />
                    </form>
                );

            case 'rules':
                return (
                    <form onSubmit={handleSave} noValidate>
                        <div className={styles.modalBody}>
                            <div className={sharedStyles.formGroup}>
                                <label htmlFor="maxSkip">Max skip per giro (vuoto = illimitato)</label>
                                <input
                                    id="maxSkip"
                                    type="number"
                                    min="0"
                                    className={`${sharedStyles.formInput} ${fieldErrors.maxSkipPerRound ? sharedStyles.inputError : ''}`}
                                    value={settings.maxSkipPerRound}
                                    placeholder="Es. 4"
                                    onChange={(e) => {
                                        setSettings((s) => ({ ...s, maxSkipPerRound: e.target.value }));
                                        if (fieldErrors.maxSkipPerRound) {
                                            setFieldErrors((fe) => ({ ...fe, maxSkipPerRound: '' }));
                                        }
                                    }}
                                />
                                {fieldErrors.maxSkipPerRound && (
                                    <span className={sharedStyles.fieldErrorText}>
                                        <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                                        {fieldErrors.maxSkipPerRound}
                                    </span>
                                )}
                            </div>
                            <ToggleSwitch
                                id="payForEnabled"
                                checked={settings.payForEnabled}
                                onChange={(v) => setSettings((s) => ({ ...s, payForEnabled: v }))}
                                label="Abilita 'paga per un amico'"
                            />
                            <ToggleSwitch
                                id="payForAdminOnly"
                                checked={settings.payForAdminOnly}
                                onChange={(v) => setSettings((s) => ({ ...s, payForAdminOnly: v }))}
                                label="Solo admin può usare 'paga per'"
                                disabled={!settings.payForEnabled}
                            />
                        </div>
                        <ErrorSuccessMessages error={error} successMessage={success} />
                        <ModalButtons
                            modalHaveForm
                            isSubmitting={saving}
                            submitText="Salva regole"
                            submitLoadingText="Salvataggio..."
                            onCancel={closeGroupSettings}
                            pulse
                        />
                    </form>
                );

            case 'members':
                return (
                    <>
                        <div className={styles.modalBody}>
                            <button
                                type="button"
                                className={`${sharedStyles.primaryButton} ${sharedStyles.groupButton} ${sharedStyles.pulseConfirm} ${styles.inviteActionBtn}`}
                                onClick={onInviteMember}
                                disabled={saving}
                            >
                                <i className="fa-solid fa-user-plus" /> Invita nuovo membro
                            </button>
                            <div className={styles.memberList}>
                                {settings.members.map((m) => (
                                    <div key={m.username} className={styles.memberRow}>
                                        <div className={styles.memberIdentity}>
                                            <span className={styles.memberName}>{m.username}</span>
                                            {m.isAdmin && <span className={styles.memberBadge}>Admin</span>}
                                        </div>
                                        {!m.isAdmin && (
                                            <button
                                                type="button"
                                                className={styles.closeBtn}
                                                onClick={() => removeMember(m.username)}
                                                disabled={saving}
                                                title="Rimuovi membro"
                                                aria-label={`Rimuovi ${m.username}`}
                                            >
                                                <i className="fa-solid fa-user-xmark" />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <ErrorSuccessMessages error={error} successMessage={success} />
                        <ModalButtons
                            isSubmitting={saving}
                            submitText="Chiudi"
                            onClick={closeGroupSettings}
                            onCancel={closeGroupSettings}
                            hideCancel
                        />
                    </>
                );

            default:
                return null;
        }
    };

    return (
        <ModalWrapper onClose={closeGroupSettings} title="Impostazioni gruppo" wide>
            <div className={styles.tabsWrap}>
                <TapPillTabs
                    tabs={TABS}
                    activeTab={activeTab}
                    onChange={switchTab}
                    ariaLabel="Sezioni gruppo"
                    fullWidth
                />
            </div>
            {renderContent()}
        </ModalWrapper>
    );
};

export default GroupSettingsModal;
