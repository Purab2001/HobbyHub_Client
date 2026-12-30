import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, expect, it, vi } from 'vitest';
import ForgotPassword from './ForgotPassword';

const auth = vi.hoisted(() => ({ resetPassword: vi.fn() }));
vi.mock('../hooks/useAuth', () => ({ useAuth: () => auth }));

const send = async () => {
    render(
        <MemoryRouter initialEntries={[{ pathname: '/forgot-password', state: { email: 'ben@example.com' } }]}>
            <ForgotPassword />
        </MemoryRouter>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Send reset link' }));
};

beforeEach(() => {
    auth.resetPassword.mockReset();
    vi.spyOn(console, 'error').mockImplementation(() => {});
});

it('sends a link to the email typed on the login page', async () => {
    await send();
    expect(auth.resetPassword).toHaveBeenCalledWith('ben@example.com');
    expect(screen.getByRole('status')).toHaveTextContent('ben@example.com');
});

it('does not reveal that an account is missing', async () => {
    auth.resetPassword.mockRejectedValueOnce({ code: 'auth/user-not-found' });
    await send();
    expect(screen.getByRole('status')).toHaveTextContent('If ben@example.com has an account');
});

it('explains a failure and keeps the form', async () => {
    auth.resetPassword.mockRejectedValueOnce({ code: 'auth/too-many-requests' });
    await send();
    expect(screen.getByRole('alert')).toHaveTextContent('Too many attempts');
    expect(screen.getByLabelText('Email address')).toHaveValue('ben@example.com');
});
