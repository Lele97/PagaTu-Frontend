import React from 'react';
import styles from '~/styles/footer.module.css';

/** Bottone che linka il profilo LinkedIn del creatore dell'app. */
const LinkedinPersonalProfileIconButton = () => {
    return (
        <a
            href="https://www.linkedin.com/in/gabriele-grandinetti/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label="Profilo LinkedIn di Gabriele Grandinetti"
            title="LinkedIn"
        >
            <img
                src="/linkedin-rounded-svgrepo-com.png"
                alt=""
                className={styles.btnimgLinkedin}
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
            />
        </a>
    );
};

export default LinkedinPersonalProfileIconButton;
