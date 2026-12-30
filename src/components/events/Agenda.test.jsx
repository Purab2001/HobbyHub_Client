import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import Agenda from './Agenda';

const event = (changes) => ({
    _id: '1',
    title: 'Morning run',
    groupName: 'Runners',
    venue: 'Lake',
    localStart: '2999-01-02T06:30',
    endsAt: '2999-01-02T02:00:00Z',
    status: 'scheduled',
    goingCount: 1,
    capacity: 10,
    ...changes,
});
const show = (events) => render(<MemoryRouter><Agenda events={events} /></MemoryRouter>);

it('lists events under the day they happen', () => {
    show([
        event(),
        event({ _id: '2', title: 'Evening walk', localStart: '2999-01-02T18:00' }),
        event({ _id: '3', title: 'Photo walk', localStart: '2999-01-03T07:00' }),
    ]);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'RSVP: Morning run' })).toHaveAttribute('href', '/events/1');
    expect(screen.getByText('06:30')).toBeInTheDocument();
});

it.each([
    [{ goingCount: 10 }, 'Join waitlist', 'Full'],
    [{ goingCount: 9 }, 'RSVP', '1 spot left'],
    [{ status: 'cancelled' }, 'View', 'Cancelled'],
    [{ rsvp: 'going' }, 'View', 'Going'],
    [{ endsAt: '2000-01-01T00:00:00Z' }, 'View', '1 going'],
])('offers the right action (%j)', (changes, action, note) => {
    show([event(changes)]);
    expect(screen.getByRole('link', { name: `${action}: Morning run` })).toBeInTheDocument();
    expect(screen.getAllByText(note).length).toBeGreaterThan(0);
});
