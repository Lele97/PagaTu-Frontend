/**
 * Dati del titolare usati dalle pagine legali.
 */

export const LEGAL = {
    serviceName: 'PagaTu',
    siteUrl: 'https://pagatu.app',
    controllerName: 'Gabriele Grandinetti',
    street: 'Via Marco Polo 35',
    postalCode: '80124',
    city: 'Napoli',
    country: 'Italia',
    supportEmail: 'support@pagatu.app',
    pec: 'gabrielegrandinetti97@pec.it',
    updatedLabel: '29 dicembre 2026',
};

export const legalAddress = () =>
    `${LEGAL.street}, ${LEGAL.postalCode} ${LEGAL.city}, ${LEGAL.country}`;
