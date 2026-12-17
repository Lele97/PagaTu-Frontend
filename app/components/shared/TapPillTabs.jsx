import React, { memo, useCallback, useLayoutEffect, useRef, useState } from 'react';
import sharedStyles from '~/styles/shared.module.css';
import { fa } from '~/utils/icons';

/**
 * Tab / menu bar con effetto "tap pill glide":
 * una pillola scorrevole si sposta con curva spring sotto la voce attiva.
 */
const TapPillTabs = memo(function TapPillTabs({
    tabs = [],
    activeTab,
    onChange,
    ariaLabel = 'Menu di navigazione',
    fullWidth = false,
    className = '',
}) {
    const containerRef = useRef(null);
    const buttonRefs = useRef({});
    const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false });

    const updatePill = useCallback(() => {
        const container = containerRef.current;
        const activeBtn = buttonRefs.current[activeTab];
        if (!container || !activeBtn) return;

        setPillStyle({
            left: activeBtn.offsetLeft,
            width: activeBtn.offsetWidth,
            ready: true,
        });
    }, [activeTab]);

    useLayoutEffect(() => {
        updatePill();
        window.addEventListener('resize', updatePill);
        return () => window.removeEventListener('resize', updatePill);
    }, [updatePill, tabs]);

    return (
        <div
            ref={containerRef}
            className={`${sharedStyles.tapPill} ${fullWidth ? sharedStyles.tapPillFull : ''} ${className}`.trim()}
            role="tablist"
            aria-label={ariaLabel}
        >
            <span
                className={sharedStyles.tapPillGlider}
                aria-hidden="true"
                style={{
                    width: `${pillStyle.width}px`,
                    transform: `translateX(${pillStyle.left}px)`,
                    opacity: pillStyle.ready ? 1 : 0,
                }}
            />
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                    <button
                        key={tab.id}
                        ref={(el) => {
                            if (el) buttonRefs.current[tab.id] = el;
                        }}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`${sharedStyles.tapPillBtn} ${isActive ? sharedStyles.tapPillBtnActive : ''}`}
                        onClick={() => onChange(tab.id)}
                    >
                        {tab.icon && <i className={fa(tab.icon)} aria-hidden="true" />}
                        <span>{tab.label}</span>
                    </button>
                );
            })}
        </div>
    );
});

TapPillTabs.displayName = 'TapPillTabs';
export default TapPillTabs;
