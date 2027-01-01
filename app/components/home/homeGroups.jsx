import React from 'react';
import styles from '~/styles/home.module.css';
import sharedStyles from '~/styles/shared.module.css';
import ErrorMessage from '~/components/shared/errorMessage.jsx';
import LoadingSpinner from '~/components/shared/loadingSpinner.jsx';
import PaginationControls from '~/components/shared/paginationControls.jsx';
import { formatRoundNumber } from '~/utils/groupFormat';
import { getMemberForUser, isMyTurn } from '~/utils/groupMembers';

const DEFAULT_MAX = 4;

const getAllowance = (member, group) => {
    const maxSkip = group?.maxSkipPerMonth ?? DEFAULT_MAX;
    const maxPayFor = group?.maxPayForPerMonth ?? DEFAULT_MAX;
    return {
        skips: member?.monthlySkipsRemaining ?? member?.maxSkipPerMonth ?? maxSkip,
        maxSkip,
        payFor: member?.monthlyPayForRemaining ?? member?.maxPayForPerMonth ?? maxPayFor,
        maxPayFor,
    };
};

const PeopleIcon = () => (
    <svg
        className={styles.groupPeople}
        viewBox="0 0 64 48"
        fill="none"
        stroke="#fffaf5"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <circle cx="32" cy="16" r="7" fill="rgba(255,250,245,0.95)" stroke="none" />
        <path d="M19 40c0-7 5.8-12 13-12s13 5 13 12" fill="rgba(255,250,245,0.95)" stroke="none" />
        <circle cx="12" cy="20" r="5" />
        <path d="M3 38c0-5.5 4-9 9-9 2 0 3.6.5 5 1.4" />
        <circle cx="52" cy="20" r="5" />
        <path d="M61 38c0-5.5-4-9-9-9-2 0-3.6.5-5 1.4" />
    </svg>
);

const SectionTitle = () => (
    <h2 className={styles.sectionTitle}>
        <i className="fa-solid fa-user-group" /> I tuoi gruppi
    </h2>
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
                    <SectionTitle />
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
                    <SectionTitle />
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
                <SectionTitle />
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
                    const myTurn = Boolean(currentUsername && isMyTurn(group, currentUsername));
                    const me = currentUsername ? getMemberForUser(group, currentUsername) : null;
                    const roundLabel = formatRoundNumber(group);
                    const allowance = me ? getAllowance(me, group) : null;

                    let tagText = 'Turno da assegnare';
                    let tagClass = styles.groupTagNone;
                    if (myTurn) {
                        tagText = 'Tocca a te';
                        tagClass = styles.groupTagMine;
                    } else if (turnUsername) {
                        tagText = `Turno di ${turnUsername}`;
                        tagClass = styles.groupTagOther;
                    }

                    return (
                        <button
                            type="button"
                            key={group.id || group.name || index}
                            className={`${styles.groupCard} ${selectedGroup === group.name ? styles.groupCardSelected : ''}`}
                            onClick={() => handleGroupSelect(group.name)}
                        >
                            <div className={styles.groupBanner}>
                                <PeopleIcon />
                            </div>

                            <div className={styles.groupContent}>
                                <div className={styles.groupTop}>
                                    <h3 className={styles.groupName}>{group.name}</h3>
                                    <span className={`${styles.groupTag} ${tagClass}`}>{tagText}</span>
                                </div>

                                {group.description ? (
                                    <p className={styles.groupDescription}>{group.description}</p>
                                ) : (
                                    <p className={styles.groupDescriptionMuted}>Gruppo pausa caffè</p>
                                )}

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
                                        <dt>Skip rimasti</dt>
                                        <dd>
                                            {allowance ? allowance.skips : '—'}
                                            {allowance && <small>/{allowance.maxSkip}</small>}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt>Paga per rimasti</dt>
                                        <dd>
                                            {allowance ? allowance.payFor : '—'}
                                            {allowance && <small>/{allowance.maxPayFor}</small>}
                                        </dd>
                                    </div>
                                </dl>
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
