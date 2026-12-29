import styles from '~/styles/home.module.css';
import React, { useState } from 'react';
import LoadingSpinner from '~/components/shared/loadingSpinner.jsx';

const formatEuro = (value) => {
    const num = Number(value);
    return Number.isFinite(num) ? num.toFixed(2) : '0.00';
};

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
                <div className={`${styles.statCard} ${styles.statCardKarma}`}>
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
                    <div className={styles.statValue}>{karma}</div>
                    <div className={styles.statLabel}>Coffee karma</div>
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
                    <p>
                        Il coffee karma parte da 50 e resta tra 0 e 100. Sale quando paghi il tuo turno
                        o offri un caffè a un collega, e scende quando salti il turno.
                    </p>
                    <ul>
                        <li>Pagamento: il punteggio cresce in base all’importo.</li>
                        <li>Paga per un amico: cresce un po’ di più, perché copri anche un altro turno.</li>
                        <li>Salta turno: il punteggio si riduce del 10%.</li>
                    </ul>
                </div>
            )}
        </>
    );
});

export default HomeStatistics;
