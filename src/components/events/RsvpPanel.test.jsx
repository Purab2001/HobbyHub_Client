import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../../context/ThemeProvider';
import RsvpPanel from './RsvpPanel';

const state = vi.hoisted(() => ({ user: null, rsvp: {}, change: vi.fn(), join: vi.fn() }));
vi.mock('../../hooks/useAuth', () => ({ useAuth: () => ({ user: state.user, loading: false }) }));
vi.mock('../../hooks/useEvents', () => ({
    useRsvp: () => ({ data: state.rsvp, isPending: false }),
    useJoinAndRsvp: () => ({ mutate: state.join, isPending: false }),
    useSetRsvp: () => ({ mutate: state.change, isPending: false }),
}));

const event = { _id: '1', groupId: 'g', groupName: 'Runners', status: 'scheduled', endsAt: '2999-01-01T00:00:00Z', goingCount: 0, capacity: 2 };
const show = (changes) =>
    render(
        <ThemeProvider>
            <MemoryRouter><RsvpPanel event={{ ...event, ...changes }} /></MemoryRouter>
        </ThemeProvider>,
    );

beforeEach(() => {
    state.change.mockClear();
    state.join.mockClear();
    Object.assign(state, { user: { uid: 'ben' }, rsvp: { status: null, role: 'member' } });
});

it.each([
    [{}, "I'm going"],
    [{ goingCount: 2 }, 'Join waiting list'],
])('lets a member reply (%j)', async (changes, label) => {
    show(changes);
    await userEvent.click(screen.getByRole('button', { name: label }));
    expect(state.change.mock.calls[0][0]).toBe(true);
});

it('lets someone who is going withdraw', async () => {
    state.rsvp = { status: 'going', role: 'member' };
    show();
    await userEvent.click(screen.getByRole('button', { name: "Can't make it" }));
    expect(state.change.mock.calls[0][0]).toBe(false);
});

it.each([
    [{}, 'Join group and RSVP'],
    [{ goingCount: 2 }, 'Join group and waiting list'],
])('lets a non-member join and reply at once (%j)', async (changes, label) => {
    state.rsvp = { status: null, role: null };
    show(changes);
    await userEvent.click(screen.getByRole('button', { name: label }));
    expect(state.join).toHaveBeenCalledOnce();
    expect(screen.getByRole('link', { name: 'Runners' })).toHaveAttribute('href', '/groups/g');
});

it.each([
    [{}, 'Sign in to RSVP'],
    [{ goingCount: 2 }, 'Sign in to join the waiting list'],
])('tells a signed-out visitor what signing in is for (%j)', (changes, label) => {
    state.user = null;
    show(changes);
    expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', '/login');
});

it('offers nothing for a cancelled event', () => {
    show({ status: 'cancelled' });
    expect(screen.getByText('This event was cancelled')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
