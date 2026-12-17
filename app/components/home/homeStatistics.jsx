import styles from '~/styles/home.module.css';
import React from 'react';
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
                <div className={`${styles.statCard} ${styles.statCardHero}`}>
                    <div className={styles.statHeroTop}>
                        <span className={styles.statLabel}>Totale speso in caffè</span>
                        <i className="fa-solid fa-mug-hot" aria-hidden="true" />
                    </div>
                    <div className={styles.statHeroValue}>€{formatEuro(stats.totalPaid)}</div>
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

                <div className={`${styles.statCard} ${styles.fullWidth} ${styles.titleCard}`}>
                    <div className={styles.karmaHeader}>
                        <span className={styles.titleCardHeading}>Coffee Karma</span>
                        <strong className={styles.karmaScore}>{karma}/100</strong>
                    </div>
                    <div className={styles.karmaTrack} aria-hidden="true">
                        <span className={styles.karmaFill} style={{ width: `${karma}%` }} />
                    </div>
                    <div className={styles.titleCardSubtext}>
                        Sale quando paghi o copri i turni, scende quando salti.
                    </div>
                </div>
            </div>
        </>
    );
});

export default HomeStatistics;
