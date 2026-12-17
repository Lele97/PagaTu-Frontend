import { useEffect } from 'react';

const DEFAULT_TITLE = 'PagaTu • Il caffè che unisce il team';
const DEFAULT_DESCRIPTION = 'PagaTu - Gestisci i pagamenti del caffè in ufficio in modo semplice e divertente. Crea gruppi, registra pagamenti e organizza turni con i tuoi colleghi.';
const SITE_ORIGIN = 'https://pagatu.app';

/**
 * Aggiorna titolo, description e canonical per le pagine legali.
 * Al cambio rotta ripristina i valori della shell in index.html.
 */
export const usePageMeta = ({ title, description, path }) => {
    useEffect(() => {
        const descriptionTag = document.querySelector('meta[name="description"]');
        const canonicalTag = document.querySelector('link[rel="canonical"]');
        const previousDescription = descriptionTag?.getAttribute('content');
        const previousCanonical = canonicalTag?.getAttribute('href');

        document.title = title;
        if (descriptionTag && description) {
            descriptionTag.setAttribute('content', description);
        }
        if (canonicalTag && path) {
            canonicalTag.setAttribute('href', `${SITE_ORIGIN}${path}`);
        }

        return () => {
            document.title = DEFAULT_TITLE;
            if (descriptionTag && previousDescription) {
                descriptionTag.setAttribute('content', previousDescription);
            }
            if (canonicalTag && previousCanonical) {
                canonicalTag.setAttribute('href', previousCanonical);
            }
        };
    }, [title, description, path]);
};
