/**
 * useFormValidation - Hook di validazione form unificato
 * Fornisce validazione coerente con feedback visivo sui campi non validi
 *
 * Esempio d'uso:
 * const FIELDS = {
 *     username: [required, minLength(6), maxLength(20), alphaNumUnderscore],
 *     email: [required, email],
 *     password: [required, minLength(8), hasUppercase, hasNumber, hasSpecialChar]
 * };
 * const { values, errors, handleChange, handleBlur, validateAll, isValid } =
 *     useFormValidation(FIELDS, { username: '', email: '', password: '' });
 */

import { useState, useCallback, useMemo } from 'react';

/** Validatori base */
const required = (value) =>
    value !== undefined && value !== null && String(value).length > 0
        ? ''
        : 'Questo campo è obbligatorio';

const minLength = (min) => (value) =>
    value && value.length < min ? `Deve essere lungo almeno ${min} caratteri` : '';

const maxLength = (max) => (value) =>
    value && value.length > max ? `Deve essere lungo al massimo ${max} caratteri` : '';

const alphaNumUnderscore = (value) =>
    value && !/^[a-zA-Z0-9_]+$/.test(value) ? 'Solo lettere, numeri e underscore' : '';

const email = (value) =>
    value && !/^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value)
        ? "Inserisci un'email valida"
        : '';

const minValue = (min) => (value) =>
    value !== '' && value != null && Number(value) < min ? `Valore minimo ${min}` : '';

/** Validatori aggiuntivi */
const hasUppercase = (password) =>
    password && !/[A-Z]/.test(password)
        ? 'La password deve contenere almeno una lettera maiuscola'
        : '';

const hasNumber = (password) =>
    password && !/[0-9]/.test(password)
        ? 'La password deve contenere almeno un numero'
        : '';

const hasSpecialChar = (password) =>
    password && !/[!@#$%^&*(),.?":{}|<>]/.test(password)
        ? 'La password deve contenere almeno un carattere speciale'
        : '';

const pattern = (regex, message) => (value) =>
    value && !regex.test(value) ? message : '';

const nonEmpty = (value) =>
    value && String(value).trim() !== '' ? '' : 'Il campo non può essere vuoto';

/** Esegue i validatori in sequenza e restituisce il primo errore */
const runValidators = (validators = [], value) => {
    for (const validator of validators) {
        const error = validator(value);
        if (error) return error;
    }
    return '';
};

/**
 * Hook di validazione form unificato
 * @param {Object} fields - Nomi dei campi come chiavi, array di validatori come valori
 * @param {Object} initialValues - Valori iniziali del form
 * @returns {Object} stato di validazione e handler
 */
export const useFormValidation = (fields, initialValues = {}) => {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    // Valida un singolo campo (sincrono)
    const validateField = useCallback(
        (fieldName, value) => runValidators(fields[fieldName], value),
        [fields]
    );

    // Aggiorna il valore e rivalida solo se il campo è già stato toccato
    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        if (!name) return;
        setValues(prev => ({ ...prev, [name]: value }));
        if (touched[name]) {
            setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
        }
    }, [validateField, touched]);

    // Aggiorna un campo programmaticamente (es. date picker)
    const setFieldValue = useCallback((name, value, shouldTouch = true) => {
        if (!name) return;
        setValues(prev => ({ ...prev, [name]: value }));
        if (shouldTouch) {
            setTouched(prev => ({ ...prev, [name]: true }));
            setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
        } else if (touched[name]) {
            setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
        }
    }, [validateField, touched]);

    // Accetta sia l'evento (onBlur={handleBlur}) sia il nome del campo
    const handleBlur = useCallback((e) => {
        const name = typeof e === 'string' ? e : e?.target?.name;
        if (!name) return;
        setTouched(prev => ({ ...prev, [name]: true }));
        setErrors(prev => ({ ...prev, [name]: validateField(name, values[name]) }));
    }, [validateField, values]);

    // Valida tutti i campi (da usare nel submit)
    const validateAll = useCallback(() => {
        const newErrors = {};
        for (const name of Object.keys(fields)) {
            newErrors[name] = validateField(name, values[name]);
        }
        setErrors(newErrors);
        setTouched(Object.fromEntries(Object.keys(fields).map(k => [k, true])));
        return Object.values(newErrors).every(e => e === '');
    }, [fields, values, validateField]);

    // Reset del form
    const reset = useCallback((newValues = initialValues) => {
        setValues(newValues);
        setErrors({});
        setTouched({});
    }, [initialValues]);

    // Validità calcolata su tutti i campi, anche prima del primo blur
    const isValid = useMemo(
        () => Object.keys(fields).every(n => runValidators(fields[n], values[n]) === ''),
        [fields, values]
    );

    return {
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        setFieldValue,
        validateField,
        validateAll,
        isValid,
        reset,
        setValues
    };
};

/** Export dei validatori */
export {
    required,
    minLength,
    maxLength,
    alphaNumUnderscore,
    email,
    minValue,
    hasUppercase,
    hasNumber,
    hasSpecialChar,
    pattern,
    nonEmpty
};