import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, expect, it, vi } from 'vitest';
import Chat from './Chat';

const state = vi.hoisted(() => ({ items: [], send: vi.fn() }));
vi.mock('../hooks/useAuth', () => ({ useAuth: () => ({ user: { uid: 'ben' } }) }));
vi.mock('../hooks/useRealtime', () => ({ useRoom: () => ({ typing: '', sendTyping: () => {} }) }));
vi.mock('../hooks/useMessages', () => ({
    useMessages: () => ({ data: { pages: [{ items: state.items }] }, isPending: false }),
    useSendMessage: () => ({ mutate: state.send, isPending: false }),
    useDeleteMessage: () => ({ mutate: vi.fn() }),
    useReport: () => ({ mutate: vi.fn(), isPending: false }),
}));

const message = (_id, uid, text) => ({ _id, uid, name: uid, text, createdAt: '2027-01-01T10:00:00Z' });
const show = (canModerate = false) =>
    render(<MemoryRouter><Chat type="group" id="g" canModerate={canModerate} /></MemoryRouter>);
const box = () => screen.getByRole('textbox', { name: 'Message' });
const sendButton = () => screen.getByRole('button', { name: 'Send' });
// Sends one message and returns the callback that reports it arrived.
const sendMessage = async (text) => {
    await userEvent.type(box(), text);
    await userEvent.click(sendButton());
    return state.send.mock.calls[0][1].onSuccess;
};

beforeEach(() => {
    state.items = [message('1', 'ana', 'Hi all'), message('2', 'ben', 'Hello')];
    state.send.mockReset();
});

it('clears the box once the message has been sent', async () => {
    show();
    const arrived = await sendMessage('See you there');
    expect(state.send.mock.calls[0][0]).toBe('See you there');
    React.act(() => arrived());
    expect(box()).toHaveValue('');
});

it('keeps what was typed while the message was being sent', async () => {
    show();
    const arrived = await sendMessage('First');
    await userEvent.type(box(), ' and more');
    React.act(() => arrived());
    expect(box()).toHaveValue('First and more');
});

it('does not send an empty message', async () => {
    show();
    await userEvent.type(box(), '   ');
    expect(sendButton()).toBeDisabled();
});

it.each([
    [false, 1],
    [true, 2],
])('lets people delete their own messages, and moderators all (moderator: %s)', (canModerate, buttons) => {
    show(canModerate);
    expect(screen.getAllByRole('button', { name: 'Delete' })).toHaveLength(buttons);
});
