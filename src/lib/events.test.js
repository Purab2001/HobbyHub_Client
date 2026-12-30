import { expect, it } from 'vitest';
import { eventDay, eventTime } from './eventDates';
import { toIcs } from './ics';

const event = {
    _id: '1', title: 'Walk, then tea', venue: 'Park; gate 2', description: 'Line one\nLine two',
    startsAt: '2027-01-20T03:00:00.000Z', endsAt: '2027-01-20T05:00:00.000Z',
    localStart: '2027-01-20T09:00', localEnd: '2027-01-20T11:00', timezone: 'Asia/Dhaka',
};

it('shows the time on the event\'s own clock', () => {
    expect(eventDay(event)).toBe('Wed, Jan 20, 2027');
    expect(eventTime(event)).toBe('9:00 AM – 11:00 AM (Asia/Dhaka)');
});

it('builds a calendar file in UTC with escaped text', () => {
    const ics = toIcs(event, 'https://example.com/events/1');
    expect(ics).toContain('DTSTART:20270120T030000Z');
    expect(ics).toContain('SUMMARY:Walk\\, then tea');
    expect(ics).toContain('LOCATION:Park\\; gate 2');
    expect(ics).toContain('DESCRIPTION:Line one\\nLine two');
});
