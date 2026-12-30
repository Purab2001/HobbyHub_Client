// Start dates are plain calendar days (YYYY-MM-DD). Reading them as UTC keeps
// them on the same day in every timezone.
export const formatDate = (day) => {
    const date = new Date(day);
    if (!day || Number.isNaN(date.getTime())) return 'Not set';
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC',
    });
};

export const isPastDay = (day, now = new Date()) => {
    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0'),
    ].join('-');
    return Boolean(day) && String(day).slice(0, 10) < today;
};

// The visitor's calendar day, `offset` days from now, as YYYY-MM-DD.
export const dayFromNow = (offset, now = new Date()) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset);
    return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
};
