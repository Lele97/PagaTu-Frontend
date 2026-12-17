import React from 'react';
import styles from '~/styles/home.module.css';

const HomeHeader = React.memo(function HomeHeader({ user, groupsCount = 0 }) {
    const name = user || 'Bentornato';
    const line = groupsCount > 0
        ? 'I tuoi gruppi, i turni attivi e gli ultimi caffè in un colpo d’occhio.'
        : 'Crea il tuo primo gruppo e inizia a organizzare i turni del caffè.';

    return (
        <header className={styles.dashBar}>
            <div className={styles.dashBarMain}>
                <span className={styles.dashKicker}>
                    <i className="fa-solid fa-mug-hot" aria-hidden="true" /> Dashboard
                </span>
                <h1 className={styles.heroTitle}>Ciao, {name}</h1>
                <p className={styles.heroSubtitle}>{line}</p>
            </div>
            <div className={styles.dashBarMeta}>
                <div className={styles.dashStatPill}>
                    <span className={styles.dashStatNumber}>{groupsCount}</span>
                    <span className={styles.dashStatLabel}>
                        {groupsCount === 1 ? 'Gruppo attivo' : 'Gruppi attivi'}
                    </span>
                </div>
            </div>
        </header>
    );
});

export default HomeHeader;
