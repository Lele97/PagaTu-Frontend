import styles from "~/styles/home.module.css";
import React, { useMemo, useState } from "react";
import LoadingSpinner from "~/components/shared/loadingSpinner.jsx";
import AwardBadge from "~/components/shared/AwardBadge.jsx";
import ModalWrapper from "~/components/shared/modalWrapper.jsx";
import PaginationControls from "~/components/shared/paginationControls.jsx";

const AWARDS_PER_PAGE = 3;

const RARITY_LABEL = {
    gold: "Oro",
    silver: "Argento",
    bronze: "Bronzo",
};

const KEPT_AWARD_CODES = new Set([
    "primo-pagamento",
    "gruppo-creato",
    "affidabile",
    "generoso",
    "re-del-caffe",
]);

const AWARD_DESCRIPTIONS = {
    "primo-pagamento": "hai offerto per la prima volta",
    "gruppo-creato": "hai creato un gruppo",
    affidabile: "hai fatto tre pagamenti consecutivi senza mai skippare il turno",
    generoso: "hai pagato per un altra persona per ben 3 volte",
    "re-del-caffe": "hai offerto piu di tutti in un mese",
};

const formatAwardDate = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("it-IT");
};

const occurrencesOf = (award, allAwards) => {
    if (Array.isArray(award?.occurrences) && award.occurrences.length) {
        return award.occurrences;
    }
    return allAwards
        .filter((item) => item.code === award.code)
        .map((item) => ({ earnedAt: item.earnedAt, groupName: item.groupName }));
};

const HomeAwards = React.memo(function HomeAwards({ awards, loading }) {
    const [selected, setSelected] = useState(null);
    const [awardPage, setAwardPage] = useState(1);

    const allAwards = awards?.length > 0 ? awards : [];
    const displayAwards = useMemo(() => {
        const seen = new Set();
        return allAwards.filter((award) => {
            if (award.code && !KEPT_AWARD_CODES.has(award.code)) return false;
            const key = award.code || award.id;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });
    }, [allAwards]);
    const selectedCount = useMemo(() => {
        if (!selected) return 0;
        if (selected.count != null) return selected.count;
        return allAwards.filter((award) => award.code === selected.code).length;
    }, [allAwards, selected]);
    const selectedOccurrences = useMemo(
        () => (selected ? occurrencesOf(selected, allAwards) : []),
        [selected, allAwards]
    );
    const totalAwardPages = Math.max(1, Math.ceil(displayAwards.length / AWARDS_PER_PAGE));
    const pagedAwards = useMemo(() => {
        const start = (awardPage - 1) * AWARDS_PER_PAGE;
        return displayAwards.slice(start, start + AWARDS_PER_PAGE);
    }, [awardPage, displayAwards]);

    React.useEffect(() => {
        if (awardPage > totalAwardPages) setAwardPage(totalAwardPages);
    }, [awardPage, totalAwardPages]);

    if (loading) {
        return <LoadingSpinner message="Caricamento award..." />;
    }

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
                {pagedAwards.map((award) => (
                    <button
                        key={award.code || award.id}
                        type="button"
                        className={`${styles.awardMedal} ${styles.awardMedalButton}`}
                        title={award.name}
                        onClick={() => setSelected(award)}
                    >
                        <AwardBadge code={award.code} level={award.level} title={award.name} />
                        <span className={styles.awardMedalLabel}>{award.name}</span>
                    </button>
                ))}
            </div>
            <PaginationControls
                currentPage={awardPage}
                totalPages={totalAwardPages}
                onPageChange={setAwardPage}
            />
            {selected && (
                <ModalWrapper onClose={() => setSelected(null)} title={selected.name}>
                    <div className={styles.awardDetail}>
                        <AwardBadge code={selected.code} level={selected.level} title={selected.name} />
                        <p className={styles.awardDescription}>
                            {AWARD_DESCRIPTIONS[selected.code] || "Un traguardo del bancone PagaTu."}
                        </p>
                        <dl className={styles.awardDetailList}>
                            <div>
                                <dt>Quante volte</dt>
                                <dd>{selectedCount}</dd>
                            </div>
                            <div>
                                <dt>Rarità</dt>
                                <dd>
                                    <span className={`${styles.rarityTag} ${styles[`rarity${(selected.level || "bronze").replace(/^./, (c) => c.toUpperCase())}`] || ""}`}>
                                        {RARITY_LABEL[selected.level] || selected.level || "—"}
                                    </span>
                                </dd>
                            </div>
                        </dl>
                        <div className={styles.awardHistory}>
                            <h3>Ottenimenti</h3>
                            <ul>
                                {selectedOccurrences.map((item, index) => (
                                    <li key={`${item.earnedAt || "na"}-${item.groupName || "personale"}-${index}`}>
                                        <span>{formatAwardDate(item.earnedAt)}</span>
                                        <span>{item.groupName || "Personale"}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </ModalWrapper>
            )}
        </>
    );
});

export default HomeAwards;
