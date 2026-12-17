import { Link } from 'react-router-dom';
import { COOKIE_PATH, LEGAL_NOTICE_PATH, PRIVACY_PATH, TERMS_PATH } from '~/utils/routes';
import { LEGAL } from '~/content/legalIdentity';
import { usePageMeta } from '~/hooks/usePageMeta';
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

    return (
        <main className={styles.page}>
            <CoffeePatternIcons />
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
    );
};

export const LegalSection = ({ title, children }) => (
    <section className={styles.section}>
        <h2>{title}</h2>
        {children}
    </section>
);

export default LegalDocument;
