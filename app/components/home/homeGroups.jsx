import React from 'react';
import styles from '~/styles/home.module.css';
import sharedStyles from '~/styles/shared.module.css';
import ErrorMessage from '~/components/shared/errorMessage.jsx';
import LoadingSpinner from '~/components/shared/loadingSpinner.jsx';
import PaginationControls from '~/components/shared/paginationControls.jsx';
import { formatRoundNumber } from '~/utils/groupFormat';
import { getMemberForUser, isMyTurn } from '~/utils/groupMembers';

const compactAllowance = (member, maxSkip = 4, maxPayFor = 4) => {
    const skips = member?.monthlySkipsRemaining ?? member?.maxSkipPerMonth ?? maxSkip;
    const payFor = member?.monthlyPayForRemaining ?? member?.maxPayForPerMonth ?? maxPayFor;
    return { skips, payFor };
};

const GroupMark = ({ name }) => (
    <span className={styles.groupIcon} aria-hidden="true">
        <svg viewBox="0 0 48 48" className={styles.groupIconArt}>
            <ellipse cx="24" cy="38" rx="12" ry="3.2" fill="rgba(255,250,245,0.28)" />
            <path
                d="M14 16h18c1.2 0 2.1 1.1 1.9 2.3L32.4 32c-.3 2.2-2.2 3.8-4.4 3.8H18c-2.2 0-4.1-1.6-4.4-3.8L12.1 18.3C11.9 17.1 12.8 16 14 16z"
                fill="rgba(255,250,245,0.92)"
            />
            <path
                d="M33.6 20.2h3.2c2.3 0 4 1.7 4 3.9s-1.7 3.9-4 3.9h-2.4"
                fill="none"
                stroke="rgba(255,250,245,0.92)"
                strokeWidth="2.2"
                strokeLinecap="round"
            />
            <path d="M18 12.4c.4 2-.2 3.2-1.3 4.3" fill="none" stroke="rgba(255,250,245,0.7)" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M23.2 11.2c.5 2.2-.1 3.6-1.4 4.8" fill="none" stroke="rgba(255,250,245,0.7)" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M28.2 12.4c.4 2-.2 3.2-1.3 4.3" fill="none" stroke="rgba(255,250,245,0.7)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <span className={styles.groupIconLetter}>{(name || 'G').charAt(0).toUpperCase()}</span>
    </span>
);

const HomeGroups = React.memo(function HomeGroups({
    onRetry,
    groups,
    addGroup,
    groupsError,
    groupsLoading,
    currentGroupPage,
    getTotalGroupPages,
    setCurrentGroupPage,
    handleGroupSelect,
    selectedGroup,
    currentUsername,
}) {
    if (groupsLoading) {
        return (
            <section className={styles.groupSection} aria-busy="true">
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>
                        <i className="fa-solid fa-user-group" /> I tuoi gruppi
                    </h2>
                </div>
                <LoadingSpinner message="Caricamento gruppi..." />
            </section>
        );
    }

    if (groupsError) {
        const error =
            typeof groupsError === 'string'
                ? groupsError
                : groupsError?.message || JSON.stringify(groupsError);

        return <ErrorMessage message={error} onRetry={onRetry} />;
    }

    if (!groups || groups.length === 0) {
        return (
            <section className={styles.groupSection}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>
                        <i className="fa-solid fa-user-group" /> I tuoi gruppi
                    </h2>
                    <button
                        type="button"
                        onClick={addGroup}
                        className={`${styles.createGroupButton} ${sharedStyles.pulseConfirm}`}
                    >
                        <i className="fa-solid fa-plus" />
                        Crea il tuo primo gruppo
                    </button>
                </div>

                <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>
                        <i className="fa-solid fa-users" />
                    </div>
                    <h3>Non fai parte di nessun gruppo</h3>
                    <p>Inizia creando il tuo primo gruppo per gestire i pagamenti del caffè</p>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.groupSection}>
            <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>
                    <i className="fa-solid fa-user-group" /> I tuoi gruppi
                </h2>
                <button
                    type="button"
                    onClick={addGroup}
                    className={`${styles.createGroupButton} ${sharedStyles.pulseConfirm}`}
                >
                    <i className="fa-solid fa-plus" />
                    Crea nuovo gruppo
                </button>
            </div>

            <div className={styles.groupGrid}>
                {groups.map((group, index) => {
                    const memberCount = group.memberCount ?? group.userMembershipsdto?.length ?? 0;
                    const turnUsername = group.currentTurnUsername;
                    const myTurn = currentUsername && isMyTurn(group, currentUsername);
                    const me = currentUsername ? getMemberForUser(group, currentUsername) : null;
                    const roundLabel = formatRoundNumber(group);
                    const allowance = me
                        ? compactAllowance(me, group.maxSkipPerMonth, group.maxPayForPerMonth)
                        : null;

                    return (
                        <button
                            type="button"
                            key={group.id || group.name || index}
                            className={`${styles.groupCard} ${selectedGroup === group.name ? styles.groupCardSelected : ''} ${myTurn ? styles.groupCardMyTurn : ''}`}
                            onClick={() => handleGroupSelect(group.name)}
                        >
                            <GroupMark name={group.name} />

                            <div className={styles.groupTitleBlock}>
                                <h3 className={styles.groupName}>{group.name}</h3>
                                {group.description ? (
                                    <p className={styles.groupDescription}>{group.description}</p>
                                ) : (
                                    <p className={styles.groupDescriptionMuted}>Gruppo pausa caffè</p>
                                )}
                            </div>

                            <p className={`${styles.groupTurnLine} ${myTurn ? styles.groupTurnLineMine : ''}`}>
                                {myTurn
                                    ? 'Tocca a te'
                                    : turnUsername
                                        ? `Turno di ${turnUsername}`
                                        : 'Turno da assegnare'}
                            </p>

                            <dl className={styles.groupFacts}>
                                <div>
                                    <dt>Membri</dt>
                                    <dd>{memberCount}</dd>
                                </div>
                                <div>
                                    <dt>Giro</dt>
                                    <dd>{roundLabel ? roundLabel.replace('Giro ', '') : '—'}</dd>
                                </div>
                                <div>
                                    <dt>Skip</dt>
                                    <dd>{allowance ? allowance.skips : '—'}</dd>
                                </div>
                                <div>
                                    <dt>Paga per</dt>
                                    <dd>{allowance ? allowance.payFor : '—'}</dd>
                                </div>
                            </dl>
                        </button>
                    );
                })}
            </div>
            <PaginationControls
                currentPage={currentGroupPage}
                totalPages={getTotalGroupPages}
                onPageChange={setCurrentGroupPage}
            />
        </section>
    );
});

export default HomeGroups;
