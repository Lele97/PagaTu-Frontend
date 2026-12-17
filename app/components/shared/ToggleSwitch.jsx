import React from 'react';
import sharedStyles from '~/styles/shared.module.css';

const ToggleSwitch = React.memo(({ id, checked, onChange, label, disabled = false, className = '' }) => {
    return (
        <label
            htmlFor={id}
            className={`${sharedStyles.toggleLabel} ${disabled ? sharedStyles.toggleLabelDisabled : ''} ${className}`.trim()}
        >
            <input
                id={id}
                type="checkbox"
                checked={Boolean(checked)}
                onChange={(e) => onChange(e.target.checked)}
                disabled={disabled}
                className={sharedStyles.toggleCheckbox}
            />
            <span className={sharedStyles.toggleSlider} aria-hidden="true" />
            {label && <span className={sharedStyles.toggleLabelText}>{label}</span>}
        </label>
    );
});

ToggleSwitch.displayName = 'ToggleSwitch';
export default ToggleSwitch;
