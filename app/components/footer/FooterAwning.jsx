import React from 'react';
import { AWNING_ART, AWNING_HEIGHT, AWNING_WIDTH } from './awningArt.js';

const FooterAwning = ({ className }) => (
    <svg
        className={className}
        width="100%"
        height={AWNING_HEIGHT}
        viewBox={`0 0 ${AWNING_WIDTH} ${AWNING_HEIGHT}`}
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: AWNING_ART }}
    />
);

export default React.memo(FooterAwning);