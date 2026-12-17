import React from 'react';
import styles from '~/styles/group.module.css';
import { formatRoundProgress } from '~/utils/groupFormat';
import { getCurrentTurnMember, getDisplayName } from '~/utils/groupMembers';

const GroupHeader = React.memo(function GroupHeader({ group, currentUser, onGoBack }) {
    const memberCount = group?.memberCount ?? group?.userMembershipsdto?.length ?? 0;
    const currentTurn = getCurrentTurnMember(group);
    const roundProgress = formatRoundProgress(group);
    const me = group?.userMembershipsdto?.find((m) => m.username === currentUser);
    const groupTitle = group?.groupName || group?.name || 'Gruppo';
    const turnName = currentTurn ? (getDisplayName(currentTurn) || currentTurn.username) : null;

    return (
        <header className={styles.groupHeader}>
            <div className={styles.groupHeaderLeft}>
                {onGoBack && (
                    <button
                        type="button"
                        onClick={onGoBack}
                        className={styles.backButton}
                        aria-label="Torna alla home"
                        title="Torna alla home"
                    >
                        <i className="fa-solid fa-arrow-left" />
                    </button>
                )}
                <div className={styles.groupHeaderEmblem} aria-hidden="true">
                    <span>{groupTitle.charAt(0).toUpperCase()}</span>
                </div>
                <div className={styles.groupHeaderContent}>
                    <div className={styles.groupKickerRow}>
                        <span className={styles.dashKicker}>
                            <i className="fa-solid fa-user-group" aria-hidden="true" /> Gruppo
                        </span>
                        {me?.isAdmin && <span className={styles.adminBadge}>Admin</span>}
                    </div>
                    <h1 className={styles.groupTitle}>{groupTitle}</h1>
                    {group?.description && (
                        <p className={styles.groupHeaderDesc}>{group.description}</p>
                    )}
                </div>
            </div>

            <div className={styles.metaPills}>
                <span className={styles.metaPill}>
                    <i className="fa-solid fa-users" aria-hidden="true" />
                    {memberCount} {memberCount === 1 ? 'membro' : 'membri'}
                </span>
                {roundProgress && (
                    <span className={styles.metaPill}>
                        <i className="fa-solid fa-arrows-rotate" aria-hidden="true" />
                        {roundProgress}
                    </span>
                )}
                {turnName && (
                    <span className={`${styles.metaPill} ${styles.metaPillAccent}`}>
                        <i className="fa-solid fa-mug-hot" aria-hidden="true" />
                        Turno: <strong>{turnName}</strong>
                    </span>
                )}
            </div>
        </header>
    );
});

export default GroupHeader;
