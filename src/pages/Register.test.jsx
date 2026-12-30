import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, expect, it, vi } from 'vitest';
import Register from './Register';

const auth = vi.hoisted(() => ({ createUser: vi.fn(), updateUserProfile: vi.fn(), signInWithGoogle: vi.fn() }));
vi.mock('../hooks/useAuth', () => ({ useAuth: () => auth }));

const register = async (password) => {
    render(<MemoryRouter><Register /></MemoryRouter>);
    await userEvent.type(screen.getByLabelText('Name'), 'Ben');
    await userEvent.type(screen.getByLabelText('Email address'), 'ben@example.com');
    await userEvent.type(screen.getByLabelText('Password'), password);
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }));
};

beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => {});
});

it('refuses a weak password without creating an account', async () => {
    await register('lowercase');
    expect(screen.getByRole('alert')).toHaveTextContent('uppercase');
    expect(auth.createUser).not.toHaveBeenCalled();
});

it('creates the account and saves the name', async () => {
    await register('Strong-enough');
    expect(auth.createUser).toHaveBeenCalledWith('ben@example.com', 'Strong-enough');
    expect(auth.updateUserProfile).toHaveBeenCalledWith('Ben', '');
});

it('explains why an account could not be created', async () => {
    auth.createUser.mockRejectedValueOnce({ code: 'auth/email-already-in-use' });
    await register('Strong-enough');
    expect(screen.getByRole('alert')).toHaveTextContent('already exists');
});
