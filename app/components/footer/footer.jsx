import React from 'react';
import {Link} from 'react-router-dom';
import styles from '~/styles/footer.module.css';
import BuyMeACoffeeIconButton from '~/components/buttons/BuyMeACoffeeIconButton.jsx';
import GithubPersonalProfileIconButton from '~/components/buttons/GithubPersonalProfileIconButton.jsx';
import LinkedinPersonalProfileIconButton from '~/components/buttons/LinkedinPersonalProfileIconButton.jsx';
import {COOKIE_PATH, LEGAL_NOTICE_PATH, PRIVACY_PATH, TERMS_PATH} from '~/utils/routes';
import FooterAwning from '~/components/footer/FooterAwning.jsx';
import CoffeeSeparator from '~/components/shared/CoffeeSeparator.jsx';


const Footer = () => {
    return (
        <footer className={styles.footer}>
            <FooterAwning className={styles.awning}/>
            <div className={styles.footerPattern} aria-hidden="true"/>
            <div className={styles.footerContainer}>
                <div className={styles.footerTop}>
                    <div className={styles.brandBlock}>
                        <img
                            src="/pagaTu.svg"
                            alt=""
                            className={styles.brandMark}
                            width={42}
                            height={60}
                            loading="lazy"
                            decoding="async"
                        />
                        <div>
                            <p className={styles.brandTitle}>PagaTu</p>
                            <p className={styles.brandTagline}>Turni, gruppi e il caffè del team, senza fogli
                                sparsi.</p>
                        </div>
                    </div>

                    <a href="mailto:support@pagatu.app" className={styles.supportCard}>
                        <span className={styles.supportKicker}>Supporto</span>
                        <strong>support@pagatu.app</strong>
                        <span>Una mail basta se qualcosa non torna.</span>
                    </a>
                </div>

                <div className={styles.footerMid}>
                    <section className={styles.repoShelf} aria-label="Codice sorgente">
                        <p className={styles.shelfLabel}>Codice</p>
                        <div className={styles.repoTickets}>
                            <a
                                href="https://github.com/Lele97/PagaTu-Backend"
                                className={styles.repoTicket}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className={styles.ticketStub}>API</span>
                                <span className={styles.ticketBody}>
                                    <strong>Backend</strong>
                                    <span>Java e Spring</span>
                                </span>
                            </a>
                            <a
                                href="https://github.com/Lele97/PagaTu-Frontend"
                                className={styles.repoTicket}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className={styles.ticketStub}>UI</span>
                                <span className={styles.ticketBody}>
                                    <strong>Frontend</strong>
                                    <span>React e Vite</span>
                                </span>
                            </a>
                        </div>
                    </section>

                    <section className={styles.creatorCard} aria-label="Creatore">
                        <p className={styles.shelfLabel}>Creato da</p>
                        <p className={styles.creatorName}>Gabriele Grandinetti</p>
                        <p className={styles.creatorHandle}>Lele97</p>
                        <div className={styles.socialButtons}>
                            <BuyMeACoffeeIconButton/>
                            <GithubPersonalProfileIconButton/>
                            <LinkedinPersonalProfileIconButton/>
                        </div>
                    </section>
                </div>

                <CoffeeSeparator/>

                <div className={styles.footerBottom}>
                    <nav className={styles.legalNav} aria-label="Documenti legali">
                        <Link to={PRIVACY_PATH}>Privacy</Link>
                        <Link to={COOKIE_PATH}>Cookie</Link>
                        <Link to={TERMS_PATH}>Termini</Link>
                        <Link to={LEGAL_NOTICE_PATH}>Note legali</Link>
                    </nav>
                    <p className={styles.footerBottomText}>
                        Built with <i className={styles.heart} aria-label="amore"/> using Java &amp; React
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
