import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../../context/ThemeProvider';
import JoinPanel from './JoinPanel';

const state = vi.hoisted(() => ({ user: null, role: null, join: vi.fn() }));
vi.mock('../../hooks/useAuth', () => ({ useAuth: () => ({ user: state.user, loading: false }) }));
vi.mock('../../hooks/useMembership', () => ({
    useMembership: () => ({ data: { role: state.role }, isPending: false }),
    useJoinGroup: () => ({ mutate: state.join, isPending: false }),
    useLeaveGroup: () => ({ mutate: vi.fn(), isPending: false }),
}));

const group = { _id: '1', groupName: 'Hikers', startDate: '2999-01-01', memberCount: 1, maxMembers: 3 };
const show = (changes) =>
    render(
        <ThemeProvider>
            <MemoryRouter><JoinPanel group={{ ...group, ...changes }} /></MemoryRouter>
        </ThemeProvider>,
    );

beforeEach(() => Object.assign(state, { user: { uid: 'ben' }, role: null }));

it('lets a signed-in visitor join', async () => {
    show();
    await userEvent.click(screen.getByRole('button', { name: 'Join group' }));
    expect(state.join).toHaveBeenCalled();
});

it('still lets people join after the start date', () => {
    show({ startDate: '2000-01-01' });
    expect(screen.getByRole('button', { name: 'Join group' })).toBeInTheDocument();
});

it('asks signed-out visitors to sign in', () => {
    state.user = null;
    show();
    expect(screen.getByRole('link', { name: 'Sign in to join' })).toHaveAttribute('href', '/login');
});

it.each([
    ['owner', {}, 'You own this group'],
    [null, { memberCount: 3 }, 'This group is full'],
])('shows the right message (%s %j)', (role, changes, message) => {
    state.role = role;
    show(changes);
    expect(screen.getByText(message)).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
});

it('lets members leave, even when the group is full', () => {
    state.role = 'member';
    show({ memberCount: 3 });
    expect(screen.getByRole('button', { name: 'Leave group' })).toBeInTheDocument();
});
