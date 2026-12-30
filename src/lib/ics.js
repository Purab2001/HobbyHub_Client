// Builds a calendar file for one event.
const stamp = (value) => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const escape = (text) =>
    String(text || '')
        .replace(/\\/g, '\\\\')
        .replace(/\r?\n/g, '\\n')
        .replace(/([,;])/g, '\\$1');

export const toIcs = (event, url, now = new Date()) =>
    [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//HobbyHub//Events//EN',
        'BEGIN:VEVENT',
        `UID:${event._id}@hobbyhub`,
        `DTSTAMP:${stamp(now)}`,
        `DTSTART:${stamp(event.startsAt)}`,
        `DTEND:${stamp(event.endsAt)}`,
        `SUMMARY:${escape(event.title)}`,
        `LOCATION:${escape(event.venue)}`,
        `DESCRIPTION:${escape(event.description)}`,
        `URL:${url}`,
        'END:VEVENT',
        'END:VCALENDAR',
        '',
    ].join('\r\n');

export const downloadIcs = (event) => {
    const file = new Blob([toIcs(event, window.location.href)], { type: 'text/calendar' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = `${event.title.replace(/[^\w-]+/g, '-').toLowerCase() || 'event'}.ics`;
    link.click();
    URL.revokeObjectURL(link.href);
};
