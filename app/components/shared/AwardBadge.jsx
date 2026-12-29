import React from 'react';
import styles from '~/styles/awardBadge.module.css';

const METAL = {
    gold: {
        rim: '#c9a24a',
        rimDark: '#8a6a22',
        face: '#f4e4b4',
        faceDeep: '#e0c57a',
        ink: '#5a3e2d',
        shine: '#fff8e4',
    },
    silver: {
        rim: '#b7c0c8',
        rimDark: '#6f7a84',
        face: '#eef2f4',
        faceDeep: '#cfd6dc',
        ink: '#4a3a30',
        shine: '#ffffff',
    },
    bronze: {
        rim: '#c4844a',
        rimDark: '#7a4524',
        face: '#efd0b0',
        faceDeep: '#d4a078',
        ink: '#4a2e1c',
        shine: '#f8e6d2',
    },
};

const metalOf = (level) => METAL[level] || METAL.bronze;

const CupMark = ({ ink }) => (
    <g fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 34h20c1.4 0 2.4 1.2 2.2 2.6l-1.6 12.2c-.3 2.2-2.2 3.8-4.4 3.8H26c-2.2 0-4.1-1.6-4.4-3.8L20 36.6C19.8 35.2 20.8 34 22 34z" />
        <path d="M44.4 38.2h3.4c2.4 0 4.2 1.8 4.2 4.1s-1.8 4.1-4.2 4.1h-2.6" />
        <path d="M24 54.8h16" />
        <path d="M28 28.5c.4 2.2-.2 3.4-1.4 4.6" />
        <path d="M33 27.4c.5 2.4-.1 3.8-1.5 5.2" />
        <path d="M38 28.5c.4 2.2-.2 3.4-1.4 4.6" />
    </g>
);

const ART = {
    'primo-pagamento': (ink) => (
        <g>
            <CupMark ink={ink} />
            <path d="M18 58h28" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        </g>
    ),
    'gruppo-creato': (ink) => (
        <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="32" cy="26" r="5.2" />
            <circle cx="22" cy="30" r="4.2" />
            <circle cx="42" cy="30" r="4.2" />
            <path d="M16 46c1.4-6 5.2-9 10-9s8.4 3 9.6 8.4" />
            <path d="M28.4 46c1.6-6.4 5.6-9.6 11.2-9.6 5.2 0 9 3 10.4 8.8" />
            <path d="M20 52h24" />
        </g>
    ),
    'streak-3': (ink) => (
        <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round">
            <path d="M20 46c0-8 4-14 12-18 8 4 12 10 12 18" />
            <path d="M24 46h16" />
            <path d="M26 28c1 3 0 5-1.6 6.6" />
            <path d="M32 24c1.2 3.4.2 5.6-1.6 7.4" />
            <path d="M38 28c1 3 0 5-1.6 6.6" />
            <circle cx="22" cy="52" r="2.2" fill={ink} stroke="none" />
            <circle cx="32" cy="52" r="2.2" fill={ink} stroke="none" />
            <circle cx="42" cy="52" r="2.2" fill={ink} stroke="none" />
        </g>
    ),
    'streak-7': (ink) => (
        <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 18.5l3.1 6.4 7 .9-5.1 4.9 1.3 7-6.3-3.4-6.3 3.4 1.3-7-5.1-4.9 7-.9z" />
            <path d="M22 50h20" />
            <path d="M24 54h16" />
        </g>
    ),
    affidabile: (ink) => (
        <g fill="none" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="32" cy="36" r="14" />
            <path d="M25.5 36.4l4.2 4.3 8.8-9.2" />
        </g>
    ),
    generoso: (ink) => (
        <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M32 50s-12-7.2-12-15.2c0-4.2 3.2-7.2 7.1-7.2 2.3 0 4.2 1.1 4.9 2.8.7-1.7 2.6-2.8 4.9-2.8 3.9 0 7.1 3 7.1 7.2C44 42.8 32 50 32 50z" />
            <path d="M18 54h8" />
            <path d="M38 54h8" />
        </g>
    ),
    're-del-caffe': (ink) => (
        <g fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 30l6 6 8-10 8 10 6-6-2 16H20z" />
            <path d="M22 50h20" />
            <path d="M26 54h12" />
        </g>
    ),
};

const fallbackArt = (ink) => <CupMark ink={ink} />;

const AwardBadge = React.memo(function AwardBadge({ code, level = 'bronze', title }) {
    const metal = metalOf(level);
    const draw = ART[code] || fallbackArt;
    const uid = `${code || 'award'}-${level}`;

    return (
        <svg
            className={styles.badge}
            viewBox="0 0 64 72"
            role="img"
            aria-label={title || 'Award'}
        >
            <defs>
                <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={metal.shine} />
                    <stop offset="45%" stopColor={metal.rim} />
                    <stop offset="100%" stopColor={metal.rimDark} />
                </linearGradient>
                <linearGradient id={`${uid}-face`} x1="0.2" y1="0" x2="0.8" y2="1">
                    <stop offset="0%" stopColor={metal.face} />
                    <stop offset="100%" stopColor={metal.faceDeep} />
                </linearGradient>
            </defs>
            <path
                d="M32 4c12.4 0 22 8.2 23.6 20.2 1.6 12.4-6.2 24.6-23.6 38.3C14.6 48.8 6.8 36.6 8.4 24.2 10 12.2 19.6 4 32 4z"
                fill={`url(#${uid}-rim)`}
            />
            <path
                d="M32 8.4c10 0 17.8 6.6 19.1 16.4 1.3 10.2-5.1 20.2-19.1 31.4C18 45 11.6 35 12.9 24.8 14.2 15 22 8.4 32 8.4z"
                fill={`url(#${uid}-face)`}
                stroke={metal.rimDark}
                strokeWidth="0.8"
            />
            <path
                d="M24 14.5c3.2-2.2 7.4-3.2 11.2-2.6"
                fill="none"
                stroke={metal.shine}
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.7"
            />
            <g transform="translate(0 2)">{draw(metal.ink)}</g>
            <path
                d="M26 64.5h12l-2.2 4.2h-7.6z"
                fill={metal.rim}
                stroke={metal.rimDark}
                strokeWidth="0.6"
            />
        </svg>
    );
});

export default AwardBadge;
