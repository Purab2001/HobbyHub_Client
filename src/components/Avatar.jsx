import React, { useState } from 'react';

// Shows the person's initial when there is no photo or it fails to load.
const Avatar = ({ name, photo, size = 'w-10 h-10' }) => {
    const [failed, setFailed] = useState(null);
    return photo && failed !== photo ? (
        <img src={photo} alt="" onError={() => setFailed(photo)} className={`${size} rounded-full object-cover`} />
    ) : (
        <span aria-hidden="true" className={`${size} rounded-full bg-base-300 flex items-center justify-center font-semibold`}>
            {name.charAt(0).toUpperCase()}
        </span>
    );
};

export default Avatar;
