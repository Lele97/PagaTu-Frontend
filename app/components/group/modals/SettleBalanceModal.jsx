import ModalWrapper from '~/components/shared/modalWrapper.jsx';
import PaymentMethodLinks from '~/components/shared/PaymentMethodLinks.jsx';
import { formatCurrency } from '~/utils/api';
import expansionStyles from '~/styles/expansion.module.css';
import groupStyles from '~/styles/group.module.css';

const SettleBalanceModal = ({ member, debts = [], currentUsername, onClose }) => {
    if (!member) return null;

    const relatedDebts = debts.filter((debt) =>
        debt.debtorUsername === member.username || debt.creditorUsername === member.username
    );
    const myDebts = relatedDebts.filter((debt) =>
        currentUsername && (debt.debtorUsername === currentUsername || debt.creditorUsername === currentUsername)
    );
    const shownDebts = myDebts.length ? myDebts : relatedDebts;

    return (
        <ModalWrapper onClose={onClose} title={`Saldo di ${member.username}`}>
            <div className={groupStyles.settleModal}>
                <p>Pagato: <strong>{formatCurrency(member.totalPaid)}</strong></p>
                <p>Quota equa: <strong>{formatCurrency(member.fairShare)}</strong></p>
                <p className={member.netBalance >= 0 ? expansionStyles.positive : expansionStyles.negative}>
                    Saldo: {member.netBalance >= 0 ? '+' : ''}{formatCurrency(member.netBalance)}
                </p>
                <PaymentMethodLinks source={member} />
                <div className={expansionStyles.debtsBlock}>
                    <h3>Come saldare</h3>
                    {shownDebts.length === 0 ? (
                        <p>Nessun debito netto da saldare per questo membro.</p>
                    ) : (
                        shownDebts.map((debt, index) => (
                            <div key={`${debt.debtorUsername}-${debt.creditorUsername}-${index}`} className={expansionStyles.debtRow}>
                                <span>
                                    <strong>{debt.debtorUsername}</strong> deve a <strong>{debt.creditorUsername}</strong>: {formatCurrency(debt.amount)}
                                </span>
                                <PaymentMethodLinks source={debt} fromDebt />
                            </div>
                        ))
                    )}
                </div>
            </div>
        </ModalWrapper>
    );
};

export default SettleBalanceModal;
