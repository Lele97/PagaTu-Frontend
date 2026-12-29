import styles from "~/styles/home.module.css";
import React from "react";
import LoadingSpinner from "~/components/shared/loadingSpinner.jsx";
import AwardBadge from "~/components/shared/AwardBadge.jsx";

const HomeAwards = React.memo(function HomeAwards({ awards, loading }) {
    if (loading) {
        return <LoadingSpinner message="Caricamento award..." />;
    }

    const displayAwards = awards?.length > 0 ? awards : [];

    if (!displayAwards.length) {
        return (
            <>
                <h2 className={styles.awardTitle}>
                    <i className="fa-solid fa-trophy" /> I tuoi Award
                </h2>
                <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>
                        <i className="fa-solid fa-trophy" />
                    </div>
                    <h3>Nessun award ancora</h3>
                    <p>Continua a pagare il caffè e partecipare ai gruppi per sbloccare traguardi!</p>
                </div>
            </>
        );
    }

    return (
        <>
            <h2 className={styles.awardTitle}>
                <i className="fa-solid fa-trophy" /> I tuoi Award
            </h2>
            <div className={styles.awardMedalGrid}>
                {displayAwards.map((award) => (
                    <div key={award.id} className={styles.awardMedal} title={award.name}>
                        <AwardBadge code={award.code} level={award.level} title={award.name} />
                        <span className={styles.awardMedalLabel}>{award.name}</span>
                        {award.earnedAt && (
                            <span className={styles.awardMedalDate}>
                                {new Date(award.earnedAt).toLocaleDateString('it-IT')}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </>
    );
});

export default HomeAwards;
