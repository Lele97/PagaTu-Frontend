import { memo, useCallback, useEffect, useRef, useState } from 'react';
import groupStyles from '~/styles/group.module.css';
import LoadingSpinner from '~/components/shared/loadingSpinner.jsx';
import SectionReveal from '~/components/shared/SectionReveal.jsx';
import AwardBadge from '~/components/shared/AwardBadge.jsx';
import { messageFromBody } from '~/utils/api';
import { getGroupAwards } from '~/utils/apiService';

const isReadyGroupName = (groupName) =>
    Boolean(groupName && groupName !== 'Unnamed Group');

const GroupAwardsSection = memo(function GroupAwardsSection({ groupName, refreshToken = 0 }) {
    const [groupAwards, setGroupAwards] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const requestIdRef = useRef(0);

    const fetchAwards = useCallback(async () => {
        if (!isReadyGroupName(groupName)) {
            setGroupAwards([]);
            setError(null);
            setLoading(true);
            return;
        }
        const requestId = ++requestIdRef.current;
        setLoading(true);
        setError(null);
        try {
            const groupResult = await getGroupAwards(groupName);
            if (requestId !== requestIdRef.current) {
                return;
            }
            if (groupResult.status === 204) {
                setGroupAwards([]);
            } else if (!groupResult.ok) {
                setError(messageFromBody(groupResult.body, 'Errore nel recupero degli award del gruppo'));
                setGroupAwards([]);
            } else {
                const awards = Array.isArray(groupResult.body) ? groupResult.body : [];
                setGroupAwards(awards.filter((award) => award?.code !== "streak-3" && award?.code !== "streak-7"));
            }
        } catch {
            if (requestId !== requestIdRef.current) {
                return;
            }
            setError('Errore di connessione');
            setGroupAwards([]);
        } finally {
            if (requestId === requestIdRef.current) {
                setLoading(false);
            }
        }
    }, [groupName]);

    useEffect(() => {
        fetchAwards();
        return () => {
            requestIdRef.current += 1;
        };
    }, [fetchAwards, refreshToken]);

    return (
        <SectionReveal as="div">
            <section className={`${groupStyles.groupSection} ${groupStyles.bentoAwardSection}`}>
                <div className={groupStyles.sectionHeader}>
                    <h2 className={groupStyles.sectionTitle}>
                        <i className="fa-solid fa-trophy" /> Award del gruppo
                    </h2>
                </div>
                {loading ? (
                    <LoadingSpinner message="Caricamento award..." />
                ) : error ? (
                    <p className={groupStyles.awardError}>{error}</p>
                ) : groupAwards.length === 0 ? (
                    <div className={groupStyles.emptyState}>
                        <div className={groupStyles.emptyIcon}>
                            <i className="fa-solid fa-trophy" />
                        </div>
                        <h3>Nessun award del gruppo</h3>
                        <p>Gli award di questo mese legati al gruppo compariranno qui.</p>
                    </div>
                ) : (
                    <div className={groupStyles.awardMedalGrid}>
                        {groupAwards.map((award) => (
                            <div key={award.id} className={groupStyles.awardMedal} title={award.name}>
                                <AwardBadge code={award.code} level={award.level} title={award.name} />
                                <span className={groupStyles.awardMedalLabel}>{award.name}</span>
                                {award.username && (
                                    <span className={groupStyles.awardMedalEarner}>Ottenuto da: {award.username}</span>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </SectionReveal>
    );
});

export default GroupAwardsSection;
