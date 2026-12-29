import React from 'react';
import styles from '~/styles/footer.module.css';

/** Bottone che linka la pagina BuyMeACoffee del creatore dell'app. */
const BuyMeACoffeeIconButton = () => {
    return (
        <a
            href="https://buymeacoffee.com/lele_97"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.socialBtn} ${styles.socialBtnBmc}`}
            aria-label="Offrimi un caffè su Buy Me a Coffee"
            title="Buy Me a Coffee"
        >
            <img
                src="/bmc-logo-yellow.webp"
                alt=""
                className={styles.btnimg}
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
            />
        </a>
    );
};

export default BuyMeACoffeeIconButton;
