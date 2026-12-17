import { memo } from 'react';
import styles from '~/styles/group.module.css';
import TurnIndicator from '~/components/group/TurnIndicator.jsx';
import {
    formatPaymentStatus,
    formatRoundNumber,
} from '~/utils/groupFormat';
import {
    getMembers,
    memberDisplayName,
    memberInitial,
} from '~/utils/groupMembers';

const statusClass = (status, myTurn) => {
    if (myTurn) return styles.memberStatusTurn;
    if (status === 'PAGATO') return styles.memberStatusPaid;
    if (status === 'SALTATO') return styles.memberStatusSkipped;
    return styles.memberStatusPending;
};

const remainingSkipsLabel = (member, maxSkipPerMonth = 4) => {
    const remaining = member?.monthlySkipsRemaining;
    const max = member?.maxSkipPerMonth ?? maxSkipPerMonth;
    return remaining == null ? `Max ${max} skip` : `${remaining} skip rimasti`;
};

const GroupInfoSection = memo(function GroupInfoSection({
    group,
    currentUser,
    showLeave,
    onLeaveGroup,
    leavingGroup,
}) {
    const members = getMembers(group);
    if (!members.length) return null;

    const currentTurn = group?.currentTurnUsername;
    const paid = group?.roundPaidCount ?? 0;
    const pending = group?.roundPendingCount ?? 0;
    const roundLabel = formatRoundNumber(group);

    return (
        <section className={styles.groupInfoSection}>
            <div className={styles.groupInfoHeader}>
                <div className={styles.groupInfoTitleWrap}>
                    <h2 className={styles.sectionTitle}>
                        <i className="fa-solid fa-user-group" /> Membri e turno
                    </h2>
                    {roundLabel && <span className={styles.roundBadge}>{roundLabel}</span>}
                </div>

                <div className={styles.roundStats}>
                    <span className={styles.roundStatChip}>
                        <i className="fa-solid fa-circle-check" /> {paid} pagati
                    </span>
                    <span className={styles.roundStatChip}>
                        <i className="fa-solid fa-hourglass-half" /> {pending} in attesa
                    </span>
                    {showLeave && (
                        <button
                            type="button"
                            onClick={onLeaveGroup}
                            className={styles.leaveGroupHeaderBtn}
                            disabled={leavingGroup}
                        >
                            <i className="fa-solid fa-right-from-bracket" />
                            {leavingGroup ? 'Uscita...' : 'Lascia gruppo'}
                        </button>
                    )}
                </div>
            </div>

            <div className={styles.turnSpotlight}>
                {currentTurn && (
                    <div className={styles.turnBanner}>
                        <span className={styles.turnBannerIcon} aria-hidden="true">
                            <i className="fa-solid fa-mug-hot" />
                        </span>
                        <div className={styles.turnBannerText}>
                            <span className={styles.turnBannerLabel}>Turno attuale</span>
                            <span className={styles.turnBannerValue}>
                                <strong>@{currentTurn}</strong>
                                {currentTurn === currentUser ? ' — tocca a te offrire!' : ''}
                            </span>
                        </div>
                    </div>
                )}
                <TurnIndicator members={members} />
            </div>

            <div className={styles.membersList}>
                {members.map((member) => (
                    <div
                        key={member.username}
                        className={`${styles.memberRow} ${member.myTurn ? styles.memberRowActive : ''}`}
                    >
                        <div className={styles.memberMain}>
                            <div className={`${styles.memberAvatar} ${member.myTurn ? styles.memberAvatarActive : ''}`}>
                                {memberInitial(member)}
                            </div>
                            <div className={styles.memberIdentity}>
                                <div className={styles.memberName}>
                                    <span className={styles.memberDisplayName}>{memberDisplayName(member)}</span>
                                    {member.username === currentUser && (
                                        <span className={styles.youBadge}>Tu</span>
                                    )}
                                    {member.isAdmin && (
                                        <span className={styles.adminBadge}>Admin</span>
                                    )}
                                </div>
                                <div className={styles.memberMeta}>@{member.username}</div>
                            </div>
                        </div>
                        <div className={styles.memberStats}>
                            <span className={`${styles.memberStatus} ${statusClass(member.status, member.myTurn)}`}>
                                {member.myTurn ? 'Turno attivo' : formatPaymentStatus(member.status)}
                            </span>
                            <span className={styles.memberSkip}>
                                {remainingSkipsLabel(member, group.maxSkipPerMonth)}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
});

export default GroupInfoSection;
