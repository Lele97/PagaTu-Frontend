import React from 'react';
import ModalWrapper from '~/components/shared/modalWrapper.jsx';
import ModalButtons from '~/components/shared/modalButtons.jsx';
import ErrorSuccessMessages from '~/components/shared/errorSuccessMessages.jsx';
import styles from '~/styles/group.module.css';
import sharedStyles from '~/styles/shared.module.css';

const DeleteGroupModal = React.memo(({
    groupName,
    closeDeleteModal,
    confirmDeleteGroup,
    isDeleting,
    error,
    successMessage,
}) => {
    return (
        <ModalWrapper title="Elimina il gruppo" onClose={closeDeleteModal}>
            <p className={sharedStyles.modalLeadText}>
                Sei sicuro di voler eliminare il gruppo{' '}
                <strong className={styles.groupName}>{groupName}</strong>?
            </p>

            <div className={sharedStyles.modalWarningBox}>
                <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
                <span>
                    Questa azione non può essere annullata. Tutti i dati del gruppo verranno persi definitivamente.
                </span>
            </div>

            <ErrorSuccessMessages error={error} successMessage={successMessage} />

            <ModalButtons
                onCancel={closeDeleteModal}
                isSubmitting={isDeleting}
                submitText="Elimina Gruppo"
                submitLoadingText="Eliminazione..."
                modalHaveForm={false}
                onClick={confirmDeleteGroup}
                isDelete
            />
        </ModalWrapper>
    );
});

export default DeleteGroupModal;
