import React, { useState } from 'react';
import ModalWrapper from '~/components/shared/modalWrapper.jsx';
import InfoBox from '~/components/shared/infoBox.jsx';
import ModalButtons from '~/components/shared/modalButtons.jsx';
import ErrorSuccessMessages from '~/components/shared/errorSuccessMessages.jsx';
import sharedStyles from '~/styles/shared.module.css';

const PAYMENT_INFO_ITEMS = [
    'Il tuo stato verrà marcato come "pagato" per questo turno',
    'Il pagamento verrà registrato con importo, descrizione e data corrente',
    'Verrà automaticamente selezionato il prossimo pagatore del gruppo',
    'Il pagamento apparirà nella classifica del gruppo',
];

const validateAmount = (val) => {
    if (val === '' || val == null) return "Inserisci l'importo del pagamento";
    const num = Number(val);
    if (!Number.isFinite(num) || num <= 0) return "L'importo deve essere maggiore di 0";
    return '';
};

const validateDesc = (val) => {
    if (!val || !val.trim()) return 'Inserisci una descrizione';
    if (val.trim().length < 2) return 'La descrizione è troppo breve';
    return '';
};

const RegisterPaymentModal = React.memo(({
    submitPayment,
    importo,
    descrizione,
    error,
    successMessage,
    isSubmitting,
    closeRegisterPaymentModal,
    handleInputChangeImporto,
    handleInputChangeDescrizione,
}) => {
    const [touched, setTouched] = useState({ importo: false, descrizione: false });
    const [fieldErrors, setFieldErrors] = useState({ importo: '', descrizione: '' });

    const onImportoChange = (e) => {
        const val = e.target.value;
        handleInputChangeImporto(e);
        if (touched.importo) {
            setFieldErrors((prev) => ({ ...prev, importo: validateAmount(val) }));
        }
    };

    const onDescrizioneChange = (e) => {
        const val = e.target.value;
        handleInputChangeDescrizione(e);
        if (touched.descrizione) {
            setFieldErrors((prev) => ({ ...prev, descrizione: validateDesc(val) }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const impErr = validateAmount(importo);
        const descErr = validateDesc(descrizione);
        setTouched({ importo: true, descrizione: true });
        setFieldErrors({ importo: impErr, descrizione: descErr });
        if (impErr || descErr) return;
        submitPayment(e);
    };

    return (
        <ModalWrapper onClose={closeRegisterPaymentModal} title="Registra un pagamento">
            <InfoBox title="Cosa succede quando registri un pagamento:" items={PAYMENT_INFO_ITEMS} />

            <form onSubmit={handleSubmit} noValidate>
                <div className={sharedStyles.formStack}>
                    <div className={sharedStyles.formGroup}>
                        <label htmlFor="importo">Importo (€)*</label>
                        <input
                            type="number"
                            id="importo"
                            value={importo}
                            onChange={onImportoChange}
                            onBlur={() => {
                                setTouched((p) => ({ ...p, importo: true }));
                                setFieldErrors((p) => ({ ...p, importo: validateAmount(importo) }));
                            }}
                            required
                            className={`${sharedStyles.formInput} ${touched.importo && fieldErrors.importo ? sharedStyles.inputError : ''}`}
                            placeholder="Es. 4.50"
                            step="0.01"
                            min="0.01"
                            autoFocus
                        />
                        {touched.importo && fieldErrors.importo && (
                            <span className={sharedStyles.fieldErrorText}>
                                <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                                {fieldErrors.importo}
                            </span>
                        )}
                    </div>

                    <div className={sharedStyles.formGroup}>
                        <label htmlFor="descrizione">Descrizione*</label>
                        <input
                            type="text"
                            id="descrizione"
                            value={descrizione}
                            onChange={onDescrizioneChange}
                            onBlur={() => {
                                setTouched((p) => ({ ...p, descrizione: true }));
                                setFieldErrors((p) => ({ ...p, descrizione: validateDesc(descrizione) }));
                            }}
                            required
                            className={`${sharedStyles.formInput} ${touched.descrizione && fieldErrors.descrizione ? sharedStyles.inputError : ''}`}
                            placeholder="Es. 4 caffè e 2 brioche"
                        />
                        {touched.descrizione && fieldErrors.descrizione && (
                            <span className={sharedStyles.fieldErrorText}>
                                <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                                {fieldErrors.descrizione}
                            </span>
                        )}
                    </div>
                </div>

                <ErrorSuccessMessages error={error} successMessage={successMessage} />

                <ModalButtons
                    onCancel={closeRegisterPaymentModal}
                    isSubmitting={isSubmitting}
                    submitText="Registra Pagamento"
                    submitLoadingText="Registrazione in corso..."
                    modalHaveForm
                    pulse
                />
            </form>
        </ModalWrapper>
    );
});

RegisterPaymentModal.displayName = 'RegisterPaymentModal';
export default RegisterPaymentModal;
