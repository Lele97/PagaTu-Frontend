import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import sharedStyles from '~/styles/shared.module.css';

const ModalWrapper = React.memo(({ children, onClose, title, wide = false }) => {
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [onClose]);

    return createPortal(
        <div
            className={sharedStyles.modalOverlay}
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
            role="presentation"
        >
            <div
                className={`${sharedStyles.modalContent} ${wide ? sharedStyles.modalContentWide : ''}`}
                onMouseDown={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={title || 'Modale'}
            >
                <button
                    type="button"
                    className={sharedStyles.modalCloseBtn}
                    onClick={onClose}
                    aria-label="Chiudi modale"
                >
                    <i className="fa-solid fa-times" />
                </button>
                {title && <h2>{title}</h2>}
                {children}
            </div>
        </div>,
        document.body
    );
});

ModalWrapper.displayName = 'ModalWrapper';
export default ModalWrapper;