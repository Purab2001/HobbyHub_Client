import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { auth } from '../firebase/firebase.init';
import { api } from './api';

const reply = (status, data) => new Response(data && JSON.stringify(data), { status });

beforeEach(() => vi.stubGlobal('fetch', vi.fn()));
afterEach(() => {
    vi.unstubAllGlobals();
    auth.currentUser = null;
});

it('sends the login token when signed in, and none when signed out', async () => {
    fetch.mockImplementation(async () => reply(200, {}));
    await api('/groups');
    expect(fetch.mock.calls[0][1].headers).not.toHaveProperty('Authorization');

    auth.currentUser = { getIdToken: async () => 'abc' };
    await api('/groups', { method: 'POST', body: { a: 1 } });
    const [url, options] = fetch.mock.calls[1];
    expect(url).toBe('http://api.test/groups');
    expect(options.headers.Authorization).toBe('Bearer abc');
    expect(options.body).toBe('{"a":1}');
});

it('passes on the server message and field errors', async () => {
    fetch.mockResolvedValue(reply(400, { message: 'Check it', fields: { groupName: 'Required' } }));
    await expect(api('/groups')).rejects.toMatchObject({ message: 'Check it', status: 400, fields: { groupName: 'Required' } });
});

it('handles empty replies, non-JSON errors and network failures', async () => {
    fetch.mockResolvedValueOnce(reply(204));
    expect(await api('/groups/1', { method: 'DELETE' })).toBeNull();
    fetch.mockResolvedValueOnce(new Response('<html>', { status: 502 }));
    await expect(api('/groups')).rejects.toMatchObject({ status: 502 });
    fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await expect(api('/groups')).rejects.toMatchObject({ status: 0 });
});
