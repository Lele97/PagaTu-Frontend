import React from 'react';
import styles from '~/styles/group.module.css';

const GroupHeader = React.memo(function GroupHeader({ group, isAdmin }) {
    const groupTitle = group?.groupName || group?.name || 'Gruppo';
    const description = typeof group?.description === 'string' ? group.description.trim() : '';

    return (
        <header className={styles.groupHeader}>
            <div className={styles.groupHeaderContent}>
                <div className={styles.groupKickerRow}>
                    <p className={styles.groupPlace}>
                        <i className="fa-solid fa-user-group" aria-hidden="true" />
                        Gruppo
                    </p>
                    {isAdmin && (
                        <span className={styles.adminBadge}>Admin</span>
                    )}
                </div>
                <h1 className={styles.groupTitle}>{groupTitle}</h1>
                {description && (
                    <p className={styles.groupHeaderDesc}>{description}</p>
                )}
            </div>
        </header>
    );
});

export default GroupHeader;
