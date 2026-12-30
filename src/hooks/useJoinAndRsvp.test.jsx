import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { useJoinAndRsvp } from './useEvents';

const api = vi.hoisted(() => vi.fn());
vi.mock('../lib/api', () => ({ api }));

const setup = () => {
    const client = new QueryClient();
    const wrapper = ({ children }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
    return renderHook(() => useJoinAndRsvp('e', 'g'), { wrapper }).result;
};
const paths = () => api.mock.calls.map(([path]) => path);

beforeEach(() => api.mockReset());

it('joins the group, then replies', async () => {
    api.mockResolvedValueOnce({ role: 'member' }).mockResolvedValueOnce({ status: 'going' });
    const hook = setup();
    let result;
    await act(async () => { result = await hook.current.mutateAsync(); });
    expect(paths()).toEqual(['/groups/g/membership', '/events/e/rsvp']);
    expect(result.status).toBe('going');
});

it('does not reply when joining fails', async () => {
    api.mockRejectedValueOnce(new Error('This group is full'));
    const hook = setup();
    await act(async () => { await expect(hook.current.mutateAsync()).rejects.toThrow('This group is full'); });
    expect(paths()).toEqual(['/groups/g/membership']);
});

it('says so when only the reply failed', async () => {
    api.mockResolvedValueOnce({ role: 'member' }).mockRejectedValueOnce(new Error('Try again.'));
    const hook = setup();
    await act(async () => { await expect(hook.current.mutateAsync()).rejects.toThrow(/You joined the group.*Try again/); });
});
