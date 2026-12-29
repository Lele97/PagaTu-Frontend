import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import groupStyles from '~/styles/group.module.css';
import LoadingSpinner from '~/components/shared/loadingSpinner.jsx';
import SectionReveal from '~/components/shared/SectionReveal.jsx';
import AwardBadge from '~/components/shared/AwardBadge.jsx';
import { messageFromBody } from '~/utils/api';
import { getUserAwards } from '~/utils/apiService';

const sameGroup = (awardGroup, groupName) =>
    Boolean(awardGroup && groupName && awardGroup.toLowerCase() === groupName.toLowerCase());

const AwardList = ({ awards, emptyTitle, emptyText }) => {
    if (!awards.length) {
        return (
            <div className={groupStyles.emptyState}>
                <div className={groupStyles.emptyIcon}>
                    <i className="fa-solid fa-trophy" />
                </div>
                <h3>{emptyTitle}</h3>
                <p>{emptyText}</p>
            </div>
        );
    }

    return (
        <div className={groupStyles.awardMedalGrid}>
            {awards.map((award) => (
                <div key={award.id} className={groupStyles.awardMedal} title={award.name}>
                    <AwardBadge code={award.code} level={award.level} title={award.name} />
                    <span className={groupStyles.awardMedalLabel}>{award.name}</span>
                    {award.earnedAt && (
                        <span className={groupStyles.awardMedalDate}>
                            {new Date(award.earnedAt).toLocaleDateString('it-IT')}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );
};

const GroupAwardsSection = memo(function GroupAwardsSection({ groupName, refreshToken = 0 }) {
    const [awards, setAwards] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchAwards = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const { ok, status, body } = await getUserAwards();
            if (status === 204) {
                setAwards([]);
                return;
            }
            if (!ok) {
                setError(messageFromBody(body, 'Errore nel recupero degli award'));
                setAwards([]);
                return;
            }
            setAwards(Array.isArray(body) ? body : []);
        } catch {
            setError('Errore di connessione');
            setAwards([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAwards();
    }, [fetchAwards, refreshToken]);

    const groupAwards = useMemo(
        () => awards.filter((award) => sameGroup(award.groupName, groupName)),
        [awards, groupName]
    );
    const userAwards = useMemo(
        () => awards.filter((award) => !sameGroup(award.groupName, groupName)),
        [awards, groupName]
    );

    return (
        <SectionReveal as="div">
            <section className={`${groupStyles.groupSection} ${groupStyles.bentoAwardSection}`}>
                <div className={groupStyles.sectionHeader}>
                    <h2 className={groupStyles.sectionTitle}>
                        <i className="fa-solid fa-trophy" /> Award
                    </h2>
                </div>
                {loading ? (
                    <LoadingSpinner message="Caricamento award..." />
                ) : error ? (
                    <p className={groupStyles.awardError}>{error}</p>
                ) : (
                    <>
                        <h3 className={groupStyles.awardGroupTitle}>Award del gruppo</h3>
                        <AwardList
                            awards={groupAwards}
                            emptyTitle="Nessun award del gruppo"
                            emptyText="Gli award legati a questo gruppo compariranno qui."
                        />
                        <h3 className={groupStyles.awardGroupTitle}>I tuoi award</h3>
                        <AwardList
                            awards={userAwards}
                            emptyTitle="Nessun award ancora"
                            emptyText="Continua a pagare il caffè e partecipare ai gruppi per sbloccare traguardi!"
                        />
                    </>
                )}
            </section>
        </SectionReveal>
    );
});

export default GroupAwardsSection;
