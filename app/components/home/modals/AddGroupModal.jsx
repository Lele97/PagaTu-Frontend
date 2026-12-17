import React, { useState } from 'react';
import ModalWrapper from '~/components/shared/modalWrapper.jsx';
import ModalButtons from '~/components/shared/modalButtons.jsx';
import ErrorSuccessMessages from '~/components/shared/errorSuccessMessages.jsx';
import sharedStyles from '~/styles/shared.module.css';

const validateNome = (value) => {
    const trimmed = (value || '').trim();
    if (!trimmed) return 'Il nome è obbligatorio';
    if (trimmed.length < 6) return 'Il nome deve essere lungo almeno 6 caratteri';
    if (trimmed.length > 20) return 'Il nome deve essere lungo al massimo 20 caratteri';
    if (!/^\w+$/.test(trimmed)) return 'Solo lettere, numeri e underscore';
    return '';
};

const AddGroupModal = React.memo(({
    payload,
    handleChangeName,
    handleChangeDescription,
    confirmCreateGroup,
    closeAddGroupModal,
    error,
    success,
    isSubmitting,
}) => {
    const [touched, setTouched] = useState({ nome: false });
    const [fieldErrors, setFieldErrors] = useState({ nome: '' });

    const handleNomeChange = (e) => {
        const value = e.target.value;
        setTouched((prev) => ({ ...prev, nome: true }));
        setFieldErrors({ nome: validateNome(value) });
        handleChangeName?.(e);
    };

    const handleNomeBlur = () => {
        setTouched((prev) => ({ ...prev, nome: true }));
        setFieldErrors({ nome: validateNome(payload.name) });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const nomeError = validateNome(payload.name);
        setTouched({ nome: true });
        setFieldErrors({ nome: nomeError });
        if (nomeError) return;
        confirmCreateGroup?.(e);
    };

    return (
        <ModalWrapper onClose={closeAddGroupModal} title="Crea un gruppo">
            <form onSubmit={handleSubmit} noValidate>
                <div className={sharedStyles.formStack}>
                    <div className={sharedStyles.formGroup}>
                        <label htmlFor="nome">Nome gruppo*</label>
                        <input
                            type="text"
                            id="nome"
                            name="nome"
                            placeholder="Es. Team_Caffe (6-20 caratteri)"
                            value={payload.name || ''}
                            onChange={handleNomeChange}
                            onBlur={handleNomeBlur}
                            className={`${sharedStyles.formInput} ${touched.nome && fieldErrors.nome ? sharedStyles.inputError : ''}`}
                            autoFocus
                            required
                        />
                        {touched.nome && fieldErrors.nome && (
                            <span className={sharedStyles.fieldErrorText}>
                                <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                                {fieldErrors.nome}
                            </span>
                        )}
                    </div>

                    <div className={sharedStyles.formGroup}>
                        <label htmlFor="descrizione">Descrizione</label>
                        <input
                            type="text"
                            id="descrizione"
                            name="descrizione"
                            placeholder="Es. Pausa caffè delle 10:30"
                            value={payload.description || ''}
                            onChange={handleChangeDescription}
                            className={sharedStyles.formInput}
                        />
                    </div>
                </div>

                <ErrorSuccessMessages error={error} successMessage={success} />

                <ModalButtons
                    modalHaveForm
                    isSubmitting={isSubmitting}
                    submitLoadingText="Creazione del gruppo..."
                    submitText="Crea gruppo"
                    onCancel={closeAddGroupModal}
                    pulse
                />
            </form>
        </ModalWrapper>
    );
});

AddGroupModal.displayName = 'AddGroupModal';
export default AddGroupModal;
