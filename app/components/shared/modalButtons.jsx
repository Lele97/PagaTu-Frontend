import React from 'react';
import sharedStyles from '~/styles/shared.module.css';

const ModalButtons = React.memo(({
    modalHaveForm,
    onClick,
    onCancel,
    isSubmitting,
    cancelText = 'Annulla',
    submitText = 'Conferma',
    submitLoadingText = 'Caricamento...',
    isDelete = false,
    pulse = false,
    hideCancel = false,
    extraAction = null,
}) => {
    const primaryVariant = isDelete ? sharedStyles.deleteButton : sharedStyles.primaryButton;
    const pulseClass = pulse ? sharedStyles.pulseConfirm : '';

    return (
        <div className={sharedStyles.modalActionRow}>
            {extraAction}
            {!hideCancel && (
                <button
                    type="button"
                    onClick={onCancel}
                    className={`${sharedStyles.secondaryButton} ${sharedStyles.groupButton} ${sharedStyles.cancelButton}`}
                    disabled={isSubmitting}
                >
                    {cancelText}
                </button>
            )}

            {modalHaveForm ? (
                <button
                    type="submit"
                    className={`${primaryVariant} ${sharedStyles.groupButton} ${sharedStyles.submitButton} ${pulseClass}`.trim()}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? submitLoadingText : submitText}
                </button>
            ) : (
                <button
                    type="button"
                    onClick={onClick}
                    className={`${primaryVariant} ${sharedStyles.groupButton} ${sharedStyles.submitButton} ${pulseClass}`.trim()}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? submitLoadingText : submitText}
                </button>
            )}
        </div>
    );
});

ModalButtons.displayName = 'ModalButtons';
export default ModalButtons;
