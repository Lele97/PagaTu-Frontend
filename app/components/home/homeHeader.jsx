import React from 'react';
import styles from '~/styles/home.module.css';

const HomeHeader = React.memo(function HomeHeader({ user }) {
    const name = user || 'Bentornato';

    return (
        <header className={styles.dashBar}>
            <div className={styles.dashBarMain}>
                <p className={styles.dashPlace}>
                    <i className="fa-solid fa-house" aria-hidden="true" />
                    Home
                </p>
                <h1 className={styles.heroTitle}>Ciao, {name}</h1>
            </div>
        </header>
    );
});

export default HomeHeader;
