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
    currentTurnDisplayName,
    currentTurnUsername,
    onRegisterPayment,
    onSkipPayment,
    onPayForFriend,
}) {
    const payForRemaining = remainingValue(myMembership?.monthlyPayForRemaining, maxPayForPerMonth);
    const skipsRemaining = remainingValue(myMembership?.monthlySkipsRemaining, maxSkipPerMonth);
    const payForDisabled = !canPayFor || payForRemaining === 0;
    const turnName = currentTurnDisplayName || currentTurnUsername;

    return (
        <div className={styles.actionsCard}>
            <div className={styles.actionsHeader}>
                <h2 className={styles.sectionTitle}>
                    <i className="fa-solid fa-hand-pointer" aria-hidden="true" />
                    Azioni
                </h2>
                {myTurn && (
                    <span className={styles.turnNowBadge}>È il tuo turno</span>
                )}
            </div>
            <p className={styles.actionsLead}>
                {myTurn
                    ? 'Tocca a te offrire il caffè di questo giro. Registra il pagamento, salta se non puoi, oppure offri a un collega.'
                    : turnName
                        ? `Ora tocca a ${turnName}. Non puoi registrare il tuo turno, ma puoi ancora pagare per un amico.`
                        : 'Il turno non è ancora assegnato. Puoi comunque pagare per un amico.'}
            </p>

            <div className={styles.actionButtons}>
                <button
                    type="button"
                    onClick={onRegisterPayment}
                    disabled={!myTurn}
                    className={`${styles.actionButton} ${myTurn ? `${styles.actionButtonPrimary} ${sharedStyles.pulseConfirm}` : ''}`}
                >
                    <i className="fa-solid fa-cash-register" aria-hidden="true" />
                    Registra pagamento
                </button>
                <button
                    type="button"
                    onClick={onSkipPayment}
                    disabled={!myTurn || skipsRemaining === 0}
                    className={styles.actionButton}
                >
                    <i className="fa-solid fa-forward" aria-hidden="true" />
                    Salta turno
                </button>
                <button
                    type="button"
                    onClick={onPayForFriend}
                    disabled={payForDisabled}
                    className={styles.actionButton}
                >
                    <i className="fa-solid fa-user-group" aria-hidden="true" />
                    Paga per un amico
                </button>
            </div>

            <div className={styles.allowanceDetailGrid}>
                <div className={styles.allowanceDetailCard}>
                    <span className={styles.allowanceLabel}>Skip rimasti questo mese</span>
                    <strong className={styles.allowanceValue}>{skipsRemaining} di {maxSkipPerMonth}</strong>
                    <span className={styles.allowanceHint}>
                        {skipsRemaining === 0 ? 'Hai usato tutti gli skip.' : `Puoi ancora saltare ${skipsRemaining} ${skipsRemaining === 1 ? 'volta' : 'volte'}.`}
                    </span>
                </div>
                {canPayFor && (
                    <div className={styles.allowanceDetailCard}>
                        <span className={styles.allowanceLabel}>Paga per rimasti questo mese</span>
                        <strong className={styles.allowanceValue}>{payForRemaining} di {maxPayForPerMonth}</strong>
                        <span className={styles.allowanceHint}>
                            {payForRemaining === 0 ? 'Hai usato tutti i paga-per.' : `Puoi ancora offrire ${payForRemaining} ${payForRemaining === 1 ? 'caffè' : 'caffè'}.`}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
});

export default PaymentActions;
