import { memo, useCallback, useEffect, useState } from 'react';
import expansionStyles from '~/styles/expansion.module.css';
import groupStyles from '~/styles/group.module.css';
import LoadingSpinner from '~/components/shared/loadingSpinner.jsx';
import SectionReveal from '~/components/shared/SectionReveal.jsx';
import { formatCurrency, messageFromBody } from '~/utils/api';
import { getGroupBalance } from '~/utils/apiService';

const GroupStatsSection = memo(function GroupStatsSection({ groupName, refreshToken = 0 }) {
    const [balance, setBalance] = useState(null);
    const [balanceLoading, setBalanceLoading] = useState(false);
    const [balanceError, setBalanceError] = useState(null);

    const fetchBalance = useCallback(async () => {
        if (!groupName) return;
        setBalanceLoading(true);
        setBalanceError(null);
        try {
            const { ok, status, body } = await getGroupBalance(groupName);
            if (status === 204) {
                setBalance(null);
                return;
            }
            if (!ok) {
                setBalanceError(messageFromBody(body, 'Errore nel recupero del bilancio'));
                return;
            }
            setBalance(body);
        } catch {
            setBalanceError('Errore di connessione');
        } finally {
            setBalanceLoading(false);
        }
    }, [groupName]);

    useEffect(() => {
        fetchBalance();
    }, [fetchBalance, refreshToken]);

    const hasBalanceData = balance && (
        (balance.memberBalances && balance.memberBalances.length > 0) ||
        (balance.pairwiseDebts && balance.pairwiseDebts.length > 0) ||
        Number(balance.totalSpent) > 0
    );

    return (
            <SectionReveal as="div">
                <section className={`${groupStyles.groupSection} ${groupStyles.bentoBalanceSection}`}>
                    <div className={groupStyles.sectionHeader}>
                        <h2 className={groupStyles.sectionTitle}>
                            <i className="fa-solid fa-scale-balanced" /> Bilancio
                        </h2>
                    </div>
                    {balanceLoading ? (
                        <LoadingSpinner message="Calcolo bilancio..." />
                    ) : balanceError ? (
                        <p className={expansionStyles.muted}>{balanceError}</p>
                    ) : hasBalanceData ? (
                        <>
                            <div className={expansionStyles.summaryRow}>
                                <span className={expansionStyles.summaryPill}>
                                    Totale speso: <strong>{formatCurrency(balance.totalSpent)}</strong>
                                </span>
                                <span className={expansionStyles.summaryPill}>
                                    Membri: <strong>{balance.memberCount}</strong>
                                </span>
                            </div>
                            <div className={`${expansionStyles.cardGrid} ${groupStyles.balanceCardGrid}`}>
                                {balance.memberBalances?.map((m) => (
                                    <div key={m.username} className={expansionStyles.card}>
                                        <h4>{m.username}</h4>
                                        <p>Pagato: <strong>{formatCurrency(m.totalPaid)}</strong></p>
                                        <p>Quota equa: <strong>{formatCurrency(m.fairShare)}</strong></p>
                                        <p className={m.netBalance >= 0 ? expansionStyles.positive : expansionStyles.negative}>
                                            Saldo: {m.netBalance >= 0 ? '+' : ''}{formatCurrency(m.netBalance)}
                                        </p>
                                        {(m.satispayLink || m.revolutLink) && (
                                            <div className={expansionStyles.payLinks}>
                                                {m.satispayLink && (
                                                    <a href={m.satispayLink} target="_blank" rel="noopener noreferrer" className={expansionStyles.payLinkBtn}>
                                                        <i className="fa-solid fa-mobile-screen" /> Satispay
                                                    </a>
                                                )}
                                                {m.revolutLink && (
                                                    <a href={m.revolutLink} target="_blank" rel="noopener noreferrer" className={expansionStyles.payLinkBtn}>
                                                        <i className="fa-solid fa-building-columns" /> Revolut
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                            {balance.pairwiseDebts?.length > 0 && (
                                <div className={expansionStyles.debtsBlock}>
                                    <h3>Debiti netti</h3>
                                    {balance.pairwiseDebts.map((d, i) => (
                                        <div key={`${d.debtorUsername}-${d.creditorUsername}-${i}`} className={expansionStyles.debtRow}>
                                            <span>
                                                <strong>{d.debtorUsername}</strong> deve a <strong>{d.creditorUsername}</strong>: {formatCurrency(d.amount)}
                                            </span>
                                            <div className={expansionStyles.payLinks}>
                                                {d.creditorSatispayLink && (
                                                    <a href={d.creditorSatispayLink} target="_blank" rel="noopener noreferrer" className={expansionStyles.payLinkBtn}>
                                                        Satispay
                                                    </a>
                                                )}
                                                {d.creditorRevolutLink && (
                                                    <a href={d.creditorRevolutLink} target="_blank" rel="noopener noreferrer" className={expansionStyles.payLinkBtn}>
                                                        Revolut
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <div className={groupStyles.emptyState}>
                            <div className={groupStyles.emptyIcon}>
                                <i className="fa-solid fa-scale-balanced" />
                            </div>
                            <h3>Nessun bilancio disponibile</h3>
                            <p>Non ci sono ancora pagamenti registrati per calcolare il bilancio del gruppo.</p>
                        </div>
                    )}
                </section>
            </SectionReveal>
    );
});

export default GroupStatsSection;
