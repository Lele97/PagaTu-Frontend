import React from 'react';
import styles from '~/styles/group.module.css';
import sharedStyles from '~/styles/shared.module.css';

const remainingValue = (remaining, max) => (remaining != null ? remaining : max);

const PaymentActions = React.memo(function PaymentActions({
    myTurn,
    canPayFor = true,
    maxSkipPerMonth = 4,
    maxPayForPerMonth = 4,
    myMembership,
    onRegisterPayment,
    onSkipPayment,
    onPayForFriend,
}) {
    const payForRemaining = myMembership?.monthlyPayForRemaining;
    const skipsRemaining = myMembership?.monthlySkipsRemaining;
    const payForDisabled = !canPayFor || payForRemaining === 0;

    return (
        <div className={styles.actionsCard}>
            <h2 className={styles.sectionTitle}>
                <i className="fa-solid fa-hand-pointer" aria-hidden="true" />
                Azioni
            </h2>
            <p className={styles.actionsLead}>
                {myTurn
                    ? 'Registra il pagamento oppure salta il turno se non puoi offrire ora.'
                    : 'Puoi comunque offrire il caffè a un collega.'}
            </p>

            <div className={styles.actionButtons}>
                <button
                    type="button"
                    onClick={onRegisterPayment}
                    disabled={!myTurn}
                    className={`${styles.actionButton} ${myTurn ? `${styles.actionButtonPrimary} ${sharedStyles.pulseConfirm}` : ''}`}
                >
                    Registra pagamento
                </button>
                <button
                    type="button"
                    onClick={onSkipPayment}
                    disabled={!myTurn || skipsRemaining === 0}
                    className={styles.actionButton}
                >
                    Salta pagamento
                </button>
                <button
                    type="button"
                    onClick={onPayForFriend}
                    disabled={payForDisabled}
                    className={styles.actionButton}
                >
                    Paga per un amico
                </button>
            </div>

            <p className={styles.allowanceLine}>
                Skip rimasti: {remainingValue(skipsRemaining, maxSkipPerMonth)}
                {canPayFor ? ` · Paga per rimasti: ${remainingValue(payForRemaining, maxPayForPerMonth)}` : ''}
            </p>
        </div>
    );
});

export default PaymentActions;
