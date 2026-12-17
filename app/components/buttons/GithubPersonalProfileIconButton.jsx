import React from 'react';
import styles from '~/styles/footer.module.css';

/** Bottone che linka il profilo GitHub del creatore dell'app. */
const GithubPersonalProfileIconButton = () => {
    return (
        <a
            href="https://github.com/Lele97"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label="Profilo GitHub di Gabriele Grandinetti"
            title="GitHub"
        >
            <img
                src="/github-142-svgrepo-com.png"
                alt=""
                className={styles.btnimgGitHub}
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
            />
        </a>
    );
};

export default GithubPersonalProfileIconButton;
