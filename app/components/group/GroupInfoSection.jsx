import { memo } from 'react';
import styles from '~/styles/group.module.css';
import TurnIndicator from '~/components/group/TurnIndicator.jsx';
import { formatPaymentStatus, formatRoundNumber } from '~/utils/groupFormat';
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
    const roundLabel = formatRoundNumber(group);
    const myTurn = currentTurn === currentUser;

    return (
        <section className={styles.groupInfoSection}>
            <div className={styles.groupInfoHeader}>
                <h2 className={styles.sectionTitle}>
                    <i className="fa-solid fa-users" aria-hidden="true" />
                    Membri e turno
                </h2>
                {showLeave && (
                    <button
                        type="button"
                        onClick={onLeaveGroup}
                        className={styles.leaveGroupHeaderBtn}
                        disabled={leavingGroup}
                    >
                        {leavingGroup ? 'Uscita...' : 'Lascia gruppo'}
                    </button>
                )}
            </div>

            <p className={styles.turnSummary}>
                {myTurn
                    ? 'Tocca a te offrire il caffè'
                    : currentTurn
                        ? `Ora tocca a ${currentTurn}`
                        : 'Turno da assegnare'}
                {roundLabel ? ` · ${roundLabel}` : ''}
            </p>

            <TurnIndicator members={members} />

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
                                        <span className={styles.youMark}>tu</span>
                                    )}
                                    {member.isAdmin && (
                                        <span className={styles.adminMark}>admin</span>
                                    )}
                                </div>
                                <div className={styles.memberMeta}>@{member.username}</div>
                            </div>
                        </div>
                        <span className={`${styles.memberStatus} ${statusClass(member.status, member.myTurn)}`}>
                            {member.myTurn ? 'Di turno' : formatPaymentStatus(member.status)}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
});

export default GroupInfoSection;
