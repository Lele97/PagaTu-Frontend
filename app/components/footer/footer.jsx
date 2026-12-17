import React from 'react';
import { Link } from 'react-router-dom';
import styles from '~/styles/footer.module.css';
import BuyMeACoffeeIconButton from '~/components/buttons/BuyMeACoffeeIconButton.jsx';
import GithubPersonalProfileIconButton from '~/components/buttons/GithubPersonalProfileIconButton.jsx';
import LinkedinPersonalProfileIconButton from '~/components/buttons/LinkedinPersonalProfileIconButton.jsx';
import { COOKIE_PATH, LEGAL_NOTICE_PATH, PRIVACY_PATH, TERMS_PATH } from '~/utils/routes';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerContainer}>
                <div className={styles.footerGrid}>
                    <div className={styles.footerBrandCol}>
                        <div className={styles.brandRow}>
                            <img
                                src="/pagaTu.svg"
                                alt=""
                                className={styles.brandMark}
                                width={34}
                                height={48}
                                loading="lazy"
                                decoding="async"
                            />
                            <div>
                                <p className={styles.brandTitle}>PagaTu</p>
                                <p className={styles.brandTagline}>Il caffè che unisce il team</p>
                            </div>
                        </div>
                        <p className={styles.supportLine}>
                            Hai bisogno di aiuto?{' '}
                            <a href="mailto:support@pagatu.app" className={styles.footerLink}>
                                <i className="fa-solid fa-envelope" /> support@pagatu.app
                            </a>
                        </p>
                    </div>

                    <div className={styles.footerBlock}>
                        <h3 className={styles.blockTitle}>Seguimi nel progetto</h3>
                        <div className={styles.socialButtons}>
                            <BuyMeACoffeeIconButton />
                            <GithubPersonalProfileIconButton />
                            <LinkedinPersonalProfileIconButton />
                        </div>
                    </div>

                    <div className={styles.footerBlock}>
                        <h3 className={styles.blockTitle}>Codice sorgente su GitHub</h3>
                        <nav className={styles.repoGrid} aria-label="Repository GitHub">
                            <a
                                href="https://github.com/Lele97/PagaTu-Backend"
                                className={styles.repoCard}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Vai al repository Backend su GitHub"
                            >
                                <span className={styles.repoIconWrap}>
                                    <img
                                        src="/server-minimalistic-svgrepo-com.svg"
                                        alt=""
                                        className={styles.cardIcon}
                                        loading="lazy"
                                        decoding="async"
                                        width={22}
                                        height={22}
                                    />
                                </span>
                                <span className={styles.cardContent}>
                                    <strong>Backend</strong>
                                    <span>Java · Spring</span>
                                </span>
                                <i className={`fa-solid fa-arrow-up-right-from-square ${styles.repoArrow}`} aria-hidden="true" />
                            </a>
                            <a
                                href="https://github.com/Lele97/PagaTu-Frontend"
                                className={styles.repoCard}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Vai al repository Frontend su GitHub"
                            >
                                <span className={styles.repoIconWrap}>
                                    <img
                                        src="/tablet-laptop-2-svgrepo-com.svg"
                                        alt=""
                                        className={styles.cardIcon}
                                        loading="lazy"
                                        decoding="async"
                                        width={22}
                                        height={22}
                                    />
                                </span>
                                <span className={styles.cardContent}>
                                    <strong>Frontend</strong>
                                    <span>React · Vite</span>
                                </span>
                                <i className={`fa-solid fa-arrow-up-right-from-square ${styles.repoArrow}`} aria-hidden="true" />
                            </a>
                        </nav>
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <nav className={styles.legalNav} aria-label="Documenti legali">
                        <Link to={PRIVACY_PATH}>Privacy</Link>
                        <Link to={COOKIE_PATH}>Cookie</Link>
                        <Link to={TERMS_PATH}>Termini</Link>
                        <Link to={LEGAL_NOTICE_PATH}>Note legali</Link>
                    </nav>
                    <p className={styles.footerBottomText}>
                        Built with <i className={styles.heart} aria-label="amore" /> using Java &amp; React
                    </p>
                    <p className={styles.footerBottomCopyright}>
                        © {new Date().getFullYear()} pagatu.app — All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
