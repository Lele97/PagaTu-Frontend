import React from 'react';
import styles from '~/styles/home.module.css';
import ErrorMessage from '~/components/shared/errorMessage.jsx';
import LoadingSpinner from '~/components/shared/loadingSpinner.jsx';
import PaginationControls from '~/components/shared/paginationControls.jsx';

const formatAmount = (amount) => {
    const num = Number(amount);
    return Number.isFinite(num) ? num.toFixed(2) : amount;
};

const formatPaymentDay = (value) => {
    if (!value) return '—';
    const raw = String(value);
    const isoDay = raw.match(/^(\d{4}-\d{2}-\d{2})/);
    if (isoDay) return isoDay[1];
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return raw;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const SectionTitle = () => (
    <h2 className={styles.sectionTitle}>
        <i className="fa-solid fa-credit-card" /> I tuoi pagamenti
    </h2>
);

const HomePayments = React.memo(function HomePayments({
                                                          paymentsLoading,
                                                          paymentsError,
                                                          payments,
                                                          currentPaymentPage,
                                                          getTotalPaymentPages,
                                                          setCurrentPaymentPage,
                                                          onRetry,
                                                      }) {
    if (paymentsLoading) {
        return (
            <section className={styles.recentSection} aria-busy="true">
                <div className={styles.sectionHeader}>
                    <SectionTitle />
                </div>
                <LoadingSpinner message="Caricamento pagamenti..." />
            </section>
        );
    }

    if (paymentsError) {
        const error =
            typeof paymentsError === 'string'
                ? paymentsError
                : paymentsError?.message || JSON.stringify(paymentsError);

        return <ErrorMessage message={error} onRetry={onRetry} />;
    }

    if (!payments?.length) {
        return (
            <section className={styles.recentSection}>
                <div className={styles.sectionHeader}>
                    <SectionTitle />
                </div>
                <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>
                        <i className="fa-solid fa-credit-card" />
                    </div>
                    <h3>Non hai effettuato ancora un pagamento</h3>
                    <p>Registra i pagamenti per i gruppi di cui fai parte</p>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.recentSection}>
            <div className={styles.sectionHeader}>
                <SectionTitle />
            </div>

            <div className={styles.paymentCardsContainer}>
                {payments.map((payment) => {
                    const paidFor = Boolean(payment.beneficiaryUsername);
                    return (
                    <div key={payment.id} className={styles.paymentTicketWrap}>
                        <article className={styles.paymentTicket}>
                            <div className={styles.paymentPaper}>
                                <div className={styles.paymentStub} aria-hidden="true" />

                                <div className={`${styles.paymentInfo} ${paidFor ? '' : styles.paymentInfoNoBeneficiary}`}>
                                    <div className={`${styles.paymentCell} ${styles.paymentCellMain}`}>
                                        <h3 className={styles.paymentGroup}>{payment.groupName}</h3>
                                        {payment.description ? (
                                            <p className={styles.paymentDescription}>{payment.description}</p>
                                        ) : (
                                            <p className={styles.paymentDescriptionMuted}>Nessuna descrizione</p>
                                        )}
                                    </div>

                                    <div className={`${styles.paymentCell} ${styles.paymentCellDate}`}>
                                        <span className={styles.paymentLabel}>Data</span>
                                        <span className={styles.paymentValue}>{formatPaymentDay(payment.paymentDate)}</span>
                                    </div>

                                    {paidFor && (
                                        <div className={`${styles.paymentCell} ${styles.paymentCellPaidFor}`}>
                                            <span className={styles.paymentLabel}>Pagato per</span>
                                            <span className={`${styles.paymentValue} ${styles.paymentValueClip}`}>
                                                {payment.beneficiaryUsername}
                                            </span>
                                        </div>
                                    )}

                                    <div className={`${styles.paymentCell} ${styles.paymentCellTotal}`}>
                                        <span className={styles.paymentLabel}>Totale</span>
                                        <span className={styles.paymentAmount}>€{formatAmount(payment.amount)}</span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </div>
                    );
                })}
            </div>

            <PaginationControls
                currentPage={currentPaymentPage}
                totalPages={getTotalPaymentPages}
                onPageChange={setCurrentPaymentPage}
            />
        </section>
    );
});

export default HomePayments;
