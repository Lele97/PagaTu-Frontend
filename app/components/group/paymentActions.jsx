import React from 'react';
import styles from '~/styles/group.module.css';
import sharedStyles from '~/styles/shared.module.css';
import { fa } from '~/utils/icons';

const ACTION_ICONS = {
    'Registra Pagamento': 'cash-register',
    'Salta Pagamento': 'forward-step',
    'Paga per un amico': 'user-plus',
};

const remainingValue = (remaining, max) => (remaining != null ? remaining : `max ${max}`);

const PaymentActions = React.memo(function PaymentActions({
    myTurn,
    canPayFor = true,
    maxSkipPerMonth = 4,
    maxPayForPerMonth = 4,
    myMembership,
    currentTurnUsername,
    currentTurnDisplayName,
    onRegisterPayment,
    onSkipPayment,
    onPayForFriend,
    paidCount = 0,
    pendingCount = 0,
}) {
    const payForRemaining = myMembership?.monthlyPayForRemaining;
    const skipsRemaining = myMembership?.monthlySkipsRemaining;
    const payForDisabled = !canPayFor || payForRemaining === 0;

    const actions = [
        {
            label: 'Registra Pagamento',
            onClick: onRegisterPayment,
            disabled: !myTurn,
            primary: myTurn,
        },
        {
            label: 'Salta Pagamento',
            onClick: onSkipPayment,
            disabled: !myTurn || skipsRemaining === 0,
            primary: false,
        },
        {
            label: 'Paga per un amico',
            onClick: onPayForFriend,
            disabled: payForDisabled,
            primary: false,
        },
    ];

    const turnLabel = currentTurnDisplayName || currentTurnUsername;
    const totalInRound = paidCount + pendingCount;
    const progressPct = totalInRound > 0 ? Math.round((paidCount / totalInRound) * 100) : 0;

    return (
        <div className={styles.actionsCard}>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>
                    <i className="fa-solid fa-bolt" /> Azioni
                </h2>
                <span className={`${styles.turnStateBadge} ${myTurn ? styles.turnStateBadgeActive : ''}`}>
                    {myTurn ? 'Il tuo turno' : 'In attesa'}
                </span>
            </div>

            <div className={styles.actionsStatusBox}>
                <h3 className={styles.actionsCardHeading}>
                    {myTurn ? 'Tocca a te offrire il caffè!' : 'Non è il tuo turno'}
                </h3>
                <p className={styles.actionsCardHint}>
                    {myTurn
                        ? 'Registra il pagamento o usa uno skip se non puoi offrire ora.'
                        : turnLabel
                            ? <>Sta offrendo <strong>{turnLabel}</strong>. Puoi comunque coprire un amico.</>
                            : 'Attendi il tuo turno per registrare il pagamento.'}
                </p>
            </div>

            <div className={styles.allowanceRow}>
                <div className={styles.allowanceChip}>
                    <span className={styles.allowanceLabel}>Skip mese</span>
                    <strong className={styles.allowanceValue}>
                        {remainingValue(skipsRemaining, maxSkipPerMonth)}
                    </strong>
                </div>
                {canPayFor && (
                    <div className={styles.allowanceChip}>
                        <span className={styles.allowanceLabel}>Paga per</span>
                        <strong className={styles.allowanceValue}>
                            {remainingValue(payForRemaining, maxPayForPerMonth)}
                        </strong>
                    </div>
                )}
            </div>

            <div className={styles.actionButtons}>
                {actions.map(({ label, onClick, disabled, primary }) => (
                    <button
                        type="button"
                        key={label}
                        onClick={onClick}
                        disabled={disabled}
                        className={`${styles.actionButton} ${primary ? `${styles.actionButtonPrimary} ${sharedStyles.pulseConfirm}` : ''}`}
                    >
                        <span className={styles.actionIconBadge} aria-hidden="true">
                            <i className={fa(ACTION_ICONS[label])} />
                        </span>
                        <span className={styles.actionButtonText}>{label}</span>
                        <i className={`fa-solid fa-chevron-right ${styles.actionChevron}`} aria-hidden="true" />
                    </button>
                ))}
            </div>

            <div className={styles.roundSummaryCard}>
                <div className={styles.roundSummaryHeader}>
                    <span className={styles.roundSummaryTitle}>Round attuale</span>
                    <span className={styles.roundSummaryRatio}>{paidCount}/{totalInRound || 0}</span>
                </div>
                <div className={styles.roundProgressTrack} aria-hidden="true">
                    <span className={styles.roundProgressFill} style={{ width: `${progressPct}%` }} />
                </div>
                <div className={styles.roundSummaryCounts}>
                    <span>Pagati: <strong>{paidCount}</strong></span>
                    <span>In attesa: <strong>{pendingCount}</strong></span>
                </div>
            </div>
        </div>
    );
});

export default PaymentActions;
