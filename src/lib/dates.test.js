import { expect, it } from 'vitest';
import { formatDate, isPastDay } from './dates';

it('keeps calendar days on the same day in any timezone', () => {
    expect(formatDate('2027-01-15')).toBe('Jan 15, 2027');
    expect(formatDate('')).toBe('Not set');
});

it('treats today as not past', () => {
    const now = new Date(2027, 0, 15, 23, 30);
    expect(isPastDay('2027-01-15', now)).toBe(false);
    expect(isPastDay('2027-01-14', now)).toBe(true);
    expect(isPastDay('', now)).toBe(false);
});
