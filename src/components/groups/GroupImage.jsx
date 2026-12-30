import React, { useState } from 'react';
import fallback from '../../assets/HobbyCard.webp';

// Old groups can hold a dead link, or text that is not a link at all.
const GroupImage = ({ src, ...props }) => {
    const [failed, setFailed] = useState(null);
    const source = src && src !== failed ? src : fallback;
    return <img src={source} alt="" onError={() => setFailed(src)} {...props} />;
};

export default GroupImage;
