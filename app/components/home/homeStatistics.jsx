import styles from '~/styles/home.module.css';
import React, { useState } from 'react';
import LoadingSpinner from '~/components/shared/loadingSpinner.jsx';

const formatEuro = (value) => {
    const num = Number(value);
    return Number.isFinite(num) ? num.toFixed(2) : '0.00';
};

export const KARMA_LEVELS = [
    { min: 0, max: 29, icon: 'fa-face-frown', tone: 'karmaToneLow', label: 'In riserva', hint: '0–29' },
    { min: 30, max: 49, icon: 'fa-face-meh', tone: 'karmaToneMid', label: 'Si riparte', hint: '30–49' },
    { min: 50, max: 69, icon: 'fa-mug-hot', tone: 'karmaToneOk', label: 'Al banco', hint: '50–69' },
    { min: 70, max: 89, icon: 'fa-fire', tone: 'karmaToneHigh', label: 'In forma', hint: '70–89' },
    { min: 90, max: 100, icon: 'fa-crown', tone: 'karmaToneMax', label: 'Leggenda', hint: '90–100' },
];

export const karmaLevelFor = (karma) =>
    KARMA_LEVELS.find((level) => karma >= level.min && karma <= level.max) || KARMA_LEVELS[2];

const HomeStatistics = React.memo(function HomeStatistics({
    statistics,
    loading,
    groupsCount = 0,
    groupsLoading = false,
}) {
    const [karmaOpen, setKarmaOpen] = useState(false);

    if (loading) {
        return <LoadingSpinner message="Caricamento statistiche..." />;
    }

    const stats = statistics || {};
    const karma = Math.max(0, Math.min(100, Number(stats.coffeeKarma ?? 50)));
    const level = karmaLevelFor(karma);

    return (
        <>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>
                    <i className="fa-solid fa-chart-line" /> Le tue statistiche
                </h2>
            </div>

            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.statValue}>€{formatEuro(stats.totalPaid)}</div>
                    <div className={styles.statLabel}>Totale speso in caffè</div>
                </div>
                <div className={`${styles.statCard} ${styles.statCardKarma} ${styles[level.tone]}`}>
                    <button
                        type="button"
                        className={styles.karmaInfoBtn}
                        aria-expanded={karmaOpen}
                        aria-controls="coffee-karma-help"
                        aria-label="Come funziona il coffee karma"
                        title="Come funziona il coffee karma"
                        onClick={() => setKarmaOpen((open) => !open)}
                    >
                        <i className="fa-solid fa-question" aria-hidden="true" />
                    </button>
                    <div className={styles.karmaStatTop}>
                        <span className={`${styles.karmaIcon} ${styles[level.tone]}`} aria-hidden="true">
                            <i className={`fa-solid ${level.icon}`} />
                        </span>
                        <div>
                            <div className={styles.statValue}>{karma}</div>
                            <div className={styles.statLabel}>Coffee karma · {level.label}</div>
                        </div>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statValue}>{groupsLoading ? '—' : groupsCount}</div>
                    <div className={styles.statLabel}>Gruppi attivi</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statValue}>{stats.totalCoffeesForOthers || 0}</div>
                    <div className={styles.statLabel}>Caffè per amici</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statValue}>{stats.skippedCount || 0}</div>
                    <div className={styles.statLabel}>Giri saltati</div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statValue}>€{formatEuro(stats.averagePayment)}</div>
                    <div className={styles.statLabel}>Media pagamento</div>
                </div>
            </div>

            {karmaOpen && (
                <div id="coffee-karma-help" className={styles.karmaHelpCard} role="region" aria-label="Come funziona il coffee karma">
                    <p>Il karma è l’umore del bancone: parte da 50 e sta tra 0 e 100.</p>
                    <ul className={styles.karmaLegend}>
                        {KARMA_LEVELS.map((item) => (
                            <li key={item.label}>
                                <span className={`${styles.karmaLegendIcon} ${styles[item.tone]}`} aria-hidden="true">
                                    <i className={`fa-solid ${item.icon}`} />
                                </span>
                                <span>
                                    <strong>{item.label}</strong> · {item.hint}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p>Paghi il turno? Sale. Offri a un amico? Sale un po’ di più. Salti? Scende.</p>
                </div>
            )}
        </>
    );
});

export default HomeStatistics;
