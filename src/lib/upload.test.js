import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { uploadImage } from './upload';

const file = (type = 'image/png', size = 10) => new File([new Uint8Array(size)], 'a', { type });

beforeEach(() => vi.stubGlobal('fetch', vi.fn()));
afterEach(() => vi.unstubAllGlobals());

it('rejects wrong types and large files before contacting anything', async () => {
    await expect(uploadImage(file('image/gif'), 'group')).rejects.toThrow('JPG, PNG or WebP');
    await expect(uploadImage(file('image/png', 5 * 1024 * 1024 + 1), 'group')).rejects.toThrow('5 MB');
    expect(fetch).not.toHaveBeenCalled();
});

it('sends the signed fields with the file and returns the new address', async () => {
    fetch
        .mockResolvedValueOnce(Response.json({ uploadUrl: 'https://upload.test', fields: { signature: 'sig' } }))
        .mockResolvedValueOnce(Response.json({ secure_url: 'https://img.test/a.png' }));
    expect(await uploadImage(file(), 'group')).toBe('https://img.test/a.png');
    const [url, options] = fetch.mock.calls[1];
    expect(url).toBe('https://upload.test');
    expect(options.body.get('signature')).toBe('sig');
    expect(options.body.get('file')).toBeTruthy();
});
