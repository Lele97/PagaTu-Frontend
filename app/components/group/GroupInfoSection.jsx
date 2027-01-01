import { memo, useMemo } from 'react';
import styles from '~/styles/group.module.css';
import { formatRoundNumber } from '~/utils/groupFormat';
import {
    getMembers,
    memberDisplayName,
    memberInitial,
} from '~/utils/groupMembers';

const GroupInfoSection = memo(function GroupInfoSection({
    group,
    currentUser,
    showLeave,
    onLeaveGroup,
    leavingGroup,
}) {
    const members = getMembers(group);
    const currentTurn = group?.currentTurnUsername;
    const roundLabel = formatRoundNumber(group) || 'Giro in corso';
    const myTurn = currentTurn === currentUser;

    const { turnMember, waiting, done } = useMemo(() => {
        const next = { turnMember: null, waiting: [], done: [] };
        members.forEach((member) => {
            if (member.myTurn || member.username === currentTurn) {
                next.turnMember = member;
                return;
            }
            if (member.status === 'PAGATO' || member.status === 'SALTATO') {
                next.done.push(member);
            } else {
                next.waiting.push(member);
            }
        });
        return next;
    }, [members, currentTurn]);

    if (!members.length) return null;

    const doneCount = done.length;
    const total = members.length;

    return (
        <section className={styles.groupInfoSection}>
            <div className={styles.groupInfoHeader}>
                <h2 className={styles.sectionTitle}>
                    <i className="fa-solid fa-mug-hot" aria-hidden="true" />
                    Stato del giro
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

            <div className={styles.roundHero}>
                <p className={styles.roundHeroKicker}>{roundLabel}</p>
                <p className={styles.roundHeroTitle}>
                    {myTurn
                        ? 'Tocca a te offrire il caffè'
                        : turnMember
                            ? `Tocca a ${memberDisplayName(turnMember)}`
                            : 'Turno da assegnare'}
                </p>
                <p className={styles.roundHeroMeta}>{doneCount} di {total} hanno già fatto il turno</p>
            </div>

            <div className={styles.roundColumns}>
                <div className={styles.roundColumn}>
                    <h3>Devono ancora pagare</h3>
                    {waiting.length === 0 ? (
                        <p className={styles.roundEmpty}>Nessuno in attesa</p>
                    ) : (
                        waiting.map((member) => (
                            <div key={member.username} className={styles.roundPerson}>
                                <span className={styles.roundPersonAvatar}>{memberInitial(member)}</span>
                                <span className={styles.roundPersonName}>
                                    {memberDisplayName(member)}
                                    {member.username === currentUser ? ' · tu' : ''}
                                </span>
                            </div>
                        ))
                    )}
                </div>
                <div className={styles.roundColumn}>
                    <h3>Hanno già fatto</h3>
                    {done.length === 0 ? (
                        <p className={styles.roundEmpty}>Ancora nessuno</p>
                    ) : (
                        done.map((member) => (
                            <div key={member.username} className={styles.roundPerson}>
                                <span className={styles.roundPersonAvatar}>{memberInitial(member)}</span>
                                <span className={styles.roundPersonName}>
                                    {memberDisplayName(member)}
                                    {member.username === currentUser ? ' · tu' : ''}
                                </span>
                                <span className={styles.roundPersonStatus}>
                                    {member.status === 'SALTATO' ? 'Saltato' : 'Pagato'}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
});

export default GroupInfoSection;
