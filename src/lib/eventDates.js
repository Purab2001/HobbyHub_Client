// The server sends an event's clock time in its own timezone ("2027-01-20T18:00").
// Reading and printing it as UTC shows that time unchanged for every visitor.
const asShown = (local) => new Date(`${local}:00Z`);

const format = (local, options) => asShown(local).toLocaleString('en-US', { timeZone: 'UTC', ...options });

export const eventDay = (event) =>
    format(event.localStart, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

export const eventTime = (event) => {
    const time = (local) => format(local, { hour: 'numeric', minute: '2-digit' });
    const end =
        event.localEnd.slice(0, 10) === event.localStart.slice(0, 10)
            ? time(event.localEnd)
            : `${format(event.localEnd, { month: 'short', day: 'numeric' })}, ${time(event.localEnd)}`;
    return `${time(event.localStart)} – ${end} (${event.timezone.replace(/_/g, ' ')})`;
};

export const isOver = (event, now = new Date()) => new Date(event.endsAt) <= now;

export const clockTime = (event) => event.localStart.slice(11, 16);

export const agendaDay = (event) => format(event.localStart, { weekday: 'long', month: 'long', day: 'numeric' });

// Keeps the order the events arrive in: soonest first, or latest first for past ones.
export const groupByDay = (events) => {
    const days = new Map();
    for (const event of events) {
        const day = event.localStart.slice(0, 10);
        days.set(day, [...(days.get(day) || []), event]);
    }
    return [...days];
};
