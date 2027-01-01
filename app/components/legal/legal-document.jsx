import { Link, useNavigate } from 'react-router-dom';
import { COOKIE_PATH, HOME_PATH, LEGAL_NOTICE_PATH, PRIVACY_PATH, TERMS_PATH, WELCOME_PATH } from '~/utils/routes';
import { LEGAL } from '~/content/legalIdentity';
import { usePageMeta } from '~/hooks/usePageMeta';
import { isSignedIn as sessionSignedIn } from '~/utils/session';
import CoffeePatternIcons from '~/components/shared/CoffeePatternIcons';
import styles from '~/styles/legal.module.css';

const RELATED = [
    { to: PRIVACY_PATH, label: 'Privacy' },
    { to: COOKIE_PATH, label: 'Cookie' },
    { to: TERMS_PATH, label: 'Termini' },
    { to: LEGAL_NOTICE_PATH, label: 'Note legali' },
];

const LegalDocument = ({ title, description, path, children }) => {
    usePageMeta({ title: `${title} • ${LEGAL.serviceName}`, description, path });
    const navigate = useNavigate();
    const signedIn = Boolean(typeof window !== 'undefined' && sessionSignedIn());

    const goBack = () => {
        navigate(signedIn ? HOME_PATH : WELCOME_PATH);
    };

    return (
        <div className={styles.modalRoot} role="dialog" aria-modal="true" aria-label={title}>
            <CoffeePatternIcons />
            <header className={styles.modalHeader}>
                <button type="button" className={styles.modalBack} onClick={goBack}>
                    <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                    {signedIn ? 'Torna alla home' : 'Torna al login'}
                </button>
                <p className={styles.modalHeaderTitle}>{LEGAL.serviceName}</p>
            </header>
            <main className={styles.page}>
                <article className={styles.sheet}>
                    <header className={styles.letterhead}>
                        <div>
                            <p className={styles.kicker}>{LEGAL.serviceName} · pagatu.app</p>
                            <h1>{title}</h1>
                            <p className={styles.updated}>Aggiornato il {LEGAL.updatedLabel}</p>
                        </div>
                        <img
                            src="/pagaTu.svg"
                            alt="Logo PagaTu"
                            className={styles.mark}
                            width={52}
                            height={52}
                        />
                    </header>
                    <hr className={styles.rule} />
                    {children}
                    <nav className={styles.related} aria-label="Altri documenti legali">
                        {RELATED.filter((item) => item.to !== path).map((item) => (
                            <Link key={item.to} to={item.to}>{item.label}</Link>
                        ))}
                    </nav>
                </article>
            </main>
        </div>
    );
};

export const LegalSection = ({ title, children }) => (
    <section className={styles.section}>
        <h2>{title}</h2>
        {children}
    </section>
);

export default LegalDocument;
