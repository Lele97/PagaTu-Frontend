import React, { useState } from 'react';
import ModalWrapper from '~/components/shared/modalWrapper.jsx';
import ModalButtons from '~/components/shared/modalButtons.jsx';
import ErrorSuccessMessages from '~/components/shared/errorSuccessMessages.jsx';
import sharedStyles from '~/styles/shared.module.css';

const validateUsername = (val) => {
    const trimmed = (val || '').trim();
    if (!trimmed) return "Inserisci l'username dell'utente da invitare";
    if (trimmed.length < 3) return "L'username deve contenere almeno 3 caratteri";
    return '';
};

const InviteUserModal = React.memo(({
    closeInviteForm,
    submitInvite,
    userInvitation,
    error,
    successMessage,
    isSubmitting,
    handleInputChangeInvitation,
}) => {
    const [touched, setTouched] = useState(false);
    const [fieldError, setFieldError] = useState('');

    const onChange = (e) => {
        const val = e.target.value;
        handleInputChangeInvitation(e);
        if (touched) setFieldError(validateUsername(val));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const err = validateUsername(userInvitation);
        setTouched(true);
        setFieldError(err);
        if (err) return;
        submitInvite(e);
    };

    return (
        <ModalWrapper title="Invita un amico nel gruppo" onClose={closeInviteForm}>
            <form onSubmit={handleSubmit} noValidate>
                <div className={sharedStyles.formStack}>
                    <div className={sharedStyles.formGroup}>
                        <label htmlFor="user">Username utente*</label>
                        <input
                            type="text"
                            id="user"
                            value={userInvitation}
                            onChange={onChange}
                            onBlur={() => {
                                setTouched(true);
                                setFieldError(validateUsername(userInvitation));
                            }}
                            required
                            className={`${sharedStyles.formInput} ${touched && fieldError ? sharedStyles.inputError : ''}`}
                            placeholder="Es. mario_rossi"
                            autoFocus
                        />
                        {touched && fieldError && (
                            <span className={sharedStyles.fieldErrorText}>
                                <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                                {fieldError}
                            </span>
                        )}
                    </div>
                </div>

                <ErrorSuccessMessages error={error} successMessage={successMessage} />

                <ModalButtons
                    isSubmitting={isSubmitting}
                    submitText="Invia invito"
                    submitLoadingText="Invio in corso..."
                    modalHaveForm
                    onCancel={closeInviteForm}
                    pulse
                />
            </form>
        </ModalWrapper>
    );
});

export default InviteUserModal;
