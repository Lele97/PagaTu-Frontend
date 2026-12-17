import React from 'react';

const InfoBox = React.memo(({ title, items }) => {
    return (
        <div
            style={{
                backgroundColor: 'var(--coffee-50)',
                padding: '0.9rem 1rem',
                borderRadius: '14px',
                margin: '0 0 1rem',
                border: '1px solid var(--border-soft)',
                borderLeft: '3px solid var(--coffee-600)',
            }}
        >
            <p style={{ margin: '0 0 0.4rem 0', fontWeight: '700', fontSize: '0.88rem', color: 'var(--coffee-800)' }}>
                {title}
            </p>
            <ul style={{ margin: '0', paddingLeft: '1.2rem', fontSize: '0.86rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
});

InfoBox.displayName = 'InfoBox';
export default InfoBox;
