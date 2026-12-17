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
                            <div className={styles.groupCardTop}>
                                <div className={styles.groupIcon} aria-hidden="true">
                                    <span>{(group.name || 'G').charAt(0).toUpperCase()}</span>
                                </div>
                                <div className={styles.groupTitleBlock}>
                                    <h3 className={styles.groupName}>{group.name}</h3>
                                    {group.description ? (
                                        <p className={styles.groupDescription}>{group.description}</p>
                                    ) : (
                                        <p className={styles.groupDescriptionMuted}>Gruppo pausa caffè</p>
                                    )}
                                </div>
                                <span className={styles.groupAction} aria-hidden="true">
                                    <i className="fa-solid fa-chevron-right" />
                                </span>
                            </div>

                            <div className={styles.groupCardMiddle}>
                                {myTurn ? (
                                    <span className={styles.groupTurnBadge}>
                                        <i className="fa-solid fa-mug-hot" />
                                        Tocca a te!
                                    </span>
                                ) : turnUsername ? (
                                    <span className={styles.groupTurnPill}>
                                        <i className="fa-solid fa-mug-saucer" />
                                        Turno: <strong>@{turnUsername}</strong>
                                    </span>
                                ) : null}
                            </div>

                            <div className={styles.groupCardFooter}>
                                <span className={styles.groupMetaChip}>
                                    <i className="fa-solid fa-users" />
                                    {memberCount} {memberCount === 1 ? 'membro' : 'membri'}
                                </span>
                                {roundLabel && (
                                    <span className={styles.groupMetaChip}>
                                        <i className="fa-solid fa-arrows-rotate" />
                                        {roundLabel}
                                    </span>
                                )}
                                {allowance && (
                                    <span className={styles.groupMetaChip} title="Skip e Paga per rimanenti questo mese">
                                        <i className="fa-solid fa-bolt" />
                                        Skip {allowance.skips} · Paga per {allowance.payFor}
                                    </span>
                                )}
                            </div>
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
