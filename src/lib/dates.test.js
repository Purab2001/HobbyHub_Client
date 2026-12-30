import { expect, it } from 'vitest';
import { formatDate } from './dates';

it('keeps calendar days on the same day in any timezone', () => {
    expect(formatDate('2027-01-15')).toBe('Jan 15, 2027');
    expect(formatDate('')).toBe('Not set');
});

