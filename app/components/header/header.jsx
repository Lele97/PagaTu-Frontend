import React, { memo, useEffect, useState } from 'react';
import styles from '~/styles/header.module.css';
import { useSettings } from '~/context/SettingsContext.jsx';

const Header = memo(function Header({ showGroupSettings = false, embedded = false, logout, onGoBack }) {
    const { openUserSettings, openGroupSettings } = useSettings();
    //const avatar = AVATAR_PRESETS.find((a) => a.key === avatarKey) || AVATAR_PRESETS[0];
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        if (embedded) return undefined;
        let ticking = false;
        const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                setScrolled(window.scrollY > 8);
                ticking = false;
            });
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [embedded]);

    const headerClass = embedded
        ? `${styles.header} ${styles.headerEmbedded}`
        : `${styles.header} ${scrolled ? styles.headerScrolled : ''}`;

    return (
        <header className={headerClass}>
            <div className={styles.headerContent}>
                <div className={styles.leftSection}>
                    {onGoBack && (
                        <button
                            type="button"
                            className={styles.backBtn}
                            onClick={onGoBack}
                            title="Torna alla home"
                            aria-label="Torna alla home"
                        >
                            <span className={styles.backCircle}>
                                <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                            </span>
                            <span className={styles.backLabel}>Torna alla home</span>
                        </button>
                    )}
                </div>
                <div className={styles.rightSection}>

                    <a
                        className={styles.supportBtn}
                        href="https://buymeacoffee.com/lele_97"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Supporta PagaTu"
                        aria-label="Supporta PagaTu su Buy Me a Coffee"
                    >
                        <span className={styles.supportCircle}>
                            <img
                                src="/bmc-logo-yellow.webp"
                                alt=""
                                className={styles.supportIcon}
                                width={40}
                                height={40}
                                decoding="async"
                            />
                        </span>
                        <span className={styles.supportLabel}>Supporta PagaTu</span>
                    </a>

                    <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={() => openUserSettings('profile')}
                        title="Impostazioni"
                        aria-label="Impostazioni utente"
                    >
                        <i className="fa-solid fa-gear" />
                    </button>

                    {showGroupSettings && (
                        <button
                            type="button"
                            className={styles.iconBtn}
                            onClick={openGroupSettings}
                            title="Impostazioni gruppo"
                            aria-label="Impostazioni gruppo"
                        >
                            <i className="fa-solid fa-sliders" />
                        </button>
                    )}

                    <button
                        type="button"
                        className={styles.iconBtn}
                        onClick={logout}
                        title="Logout"
                        aria-label="Logout"
                    >
                        <i className="fa-solid fa-right-from-bracket" />
                    </button>
                </div>

            </div>
        </header>
    );
});

export default Header;