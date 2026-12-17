# Modal Drafts - PagaTu Frontend

This document contains HTML/CSS drafts for future modals that can be used as templates
or starting points for new modal implementations in the PagaTu application.

## Draft 1: Generic Form Modal

```html
<!-- Modal Overlay -->
<div class="modalOverlay" role="presentation">
    <div class="modalContent" role="dialog" aria-modal="true" aria-label="Form Modal">
        <h2>Titolo Modale</h2>
        
        <form onSubmit="handleSubmit">
            <!-- Form Group -->
            <div class="formGroup">
                <label htmlFor="field1">Campo 1*</label>
                <input
                    type="text"
                    id="field1"
                    class="formInput"
                    placeholder="Inserisci valore"
                    required
                />
                <span class="errorMessage" style="display: none; color: #dc3545;"></span>
            </div>
            
            <!-- Form Group 2 -->
            <div class="formGroup">
                <label htmlFor="field2">Campo 2*</label>
                <input
                    type="email"
                    id="field2"
                    class="formInput"
                    placeholder="example@email.com"
                    required
                />
                <span class="errorMessage" style="display: none; color: #dc3545;"></span>
            </div>
            
            <!-- Error/Success Messages -->
            <div class="errorSuccessMessages">
                <!-- Error messages appear here in red -->
                <!-- Success messages appear here in green -->
            </div>
            
            <!-- Modal Buttons -->
            <div class="modalButtons">
                <button type="button" class="secondaryButton" onClick="closeModal">Annulla</button>
                <button type="submit" class="primaryButton">Conferma</button>
            </div>
        </form>
    </div>
</div>
```

### CSS Styles (shared.module.css additions)

```css
/* Modal Form Input Error State */
.formInput.error {
    border-color: #dc3545 !important;
    background: rgba(220, 53, 69, 0.15) !important;
}

.formInput.error:focus {
    border-color: #dc3545 !important;
    box-shadow: 0 0 0 4px rgba(220, 53, 69, 0.2) !important;
    background: rgba(220, 53, 69, 0.25) !important;
}

/* Error message below input */
.formInput + .errorMessage {
    margin-top: 8px;
    font-size: 0.85rem;
    color: #dc3545;
    display: block;
}

/* Modal Buttons Layout */
.modalButtons {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 24px;
}

.modalButtons .secondaryButton {
    flex: 1;
}

.modalButtons .primaryButton {
    flex: 1;
}
```

## Draft 2: Confirmation Modal

```html
<!-- Confirmation Modal -->
<div class="modalOverlay" role="presentation">
    <div class="modalContent" role="dialog" aria-modal="true" aria-label="Confirmation Modal">
        <h2>Conferma Azione</h2>
        
        <p>Sei sicuro di voler eseguire questa azione?</p>
        
        <div class="details">
            <p><strong>Descrizione:</strong> Questa azione non può essere annullata.</p>
            <p><strong>Impatto:</strong> Le modifiche saranno applicate immediatamente.</p>
        </div>
        
        <div class="actions">
            <button class="actionButton secondary">Annulla</button>
            <button class="actionButton primary" style="background: #dc3545; color: white;">Elimina</button>
        </div>
    </div>
</div>
```

### CSS Styles

```css
/* Confirmation Modal Specifics */
.modalContentWide {
    width: min(100%, 640px);
}

.actions {
    display: flex;
    gap: 1rem;
    margin-top: 1.5rem;
}

.actionButton {
    padding: 0.875rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
}

.actionButton.primary {
    background: #dc3545;
    color: white;
}

.actionButton.primary:hover {
    background: #c53030;
    transform: translateY(-2px);
}

.actionButton.secondary {
    background: var(--coffee-100);
    color: var(--coffee-800);
    border: 1px solid var(--border-soft);
}

.actionButton.secondary:hover {
    background: var(--coffee-200);
}
```

## Draft 3: Image/Content Preview Modal

```html
<!-- Image Preview Modal -->
<div class="modalOverlay" role="presentation">
    <div class="modalContent" role="dialog" aria-modal="true" aria-label="Image Preview">
        <img src="/path/to/image.jpg" alt="Descrizione immagine" style="width: 100%; border-radius: 8px; max-height: 500px; object-fit: contain;">
        
        <div class="modalFooter" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-soft);">
            <p class="summaryText">Dettagli sull'immagine</p>
            <button class="secondaryButton" style="width: 100%;">Chiudi</button>
        </div>
    </div>
</div>
```

## Draft 4: Multi-step Form Modal (wizard)

```html
<!-- Multi-step Modal -->
<div class="modalOverlay" role="presentation">
    <div class="modalContent" role="dialog" aria-modal="true" aria-label="Wizard Modal">
        <h2>Guided Setup</h2>
        
        <!-- Step Indicators -->
        <div class="sectionReveal">
            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                <span style="color: #6c757d;">Step 1 di 3</span>
                <span style="color: #6c757d;">Step 2 di 3</span>
                <span style="color: #6c757d;">Step 3 di 3</span>
            </div>
            
            <!-- Step 1 -->
            <div class="formGroup" style="display: none;" id="step-1">
                <label>Informazioni Base</label>
                <input type="text" class="formInput" placeholder="Nome gruppo" required />
                <span class="errorMessage" style="display: none; color: #dc3545;"></span>
            </div>
            
            <!-- Step 2 -->
            <div class="formGroup" style="display: none;" id="step-2">
                <label>Impostazioni</label>
                <input type="email" class="formInput" placeholder="Email contatto" required />
                <span class="errorMessage" style="display: none; color: #dc3545;"></span>
            </div>
            
            <!-- Step 3 -->
            <div class="formGroup" style="display: none;" id="step-3">
                <label>Conferma</label>
                <p>Review your settings before proceeding.</p>
            </div>
        </div>
        
        <div style="display: flex; justify-content: space-between; margin-top: 2rem;">
            <button type="button" class="secondaryButton" onClick="prevStep()">Indietro</button>
            <button type="button" class="primaryButton" onClick="nextStep()">Avanti</button>
        </div>
    </div>
</div>
```

## Implementation Notes

### Common Patterns Across All Modals

1. **Modal Wrapper** (`ModalWrapper` component):
   - Always use `ModalWrapper` for consistent overlay/spacing
   - Pass `onClose` handler for escape key and overlay click
   - Set proper `aria-label` or `title` for accessibility

2. **Input Validation**:
   - Add `.error` class to `formInput` when there's validation error
   - Display error message below input in red
   - Border turns red automatically via CSS

3. **Button States**:
   - `isSubmitting` prop disables submit button
   - Submit text changes to "Creazione in corso..." when loading
   - Primary actions in green/coffee theme, destructive in red

4. **Accessibility**:
   - `role="dialog"` on modal content
   - `aria-modal="true"` 
   - Escape key closes modal (handled by ModalWrapper)
   - Focus trap could be added for better UX

5. **Responsive Design**:
   - Modal content width: `min(100%, 560px)` (default)
   - Wide modals: `min(100%, 640px)` (using `modalContentWide` class)
   - Responsive breakpoints in shared.module.css

## Creating New Modals

### Quick Template

```jsx
import React from 'react';
import ModalWrapper from '~/components/shared/modalWrapper';
import ModalButtons from '~/components/shared/modalButtons';
import ErrorSuccessMessages from '~/components/shared/errorSuccessMessages';
import sharedStyles from '~/styles/shared.module.css';

const MyModal = React.memo(({ onClose, title, ...props }) => (
    <ModalWrapper onClose={onClose} title={title}>
        <form onSubmit={handleSubmit}>
            {/* Form fields with .formInput class */
            {/* Add .error class for validation errors */}
            {/* Error messages with .errorMessageModal class */}
            
            <ErrorSuccessMessages error={error} successMessage={success} />
            
            <ModalButtons modalHaveForm={true} isSubmitting={isSubmitting} ... />
        </form>
    </ModalWrapper>
);

export default MyModal;
```