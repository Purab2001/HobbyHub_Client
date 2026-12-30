import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { uploadImage } from './upload';

const file = (type = 'image/png', size = 10) => new File([new Uint8Array(size)], 'a', { type });

beforeEach(() => vi.stubGlobal('fetch', vi.fn()));
afterEach(() => vi.unstubAllGlobals());

it('rejects wrong types and large files before contacting anything', async () => {
    await expect(uploadImage(file('image/gif'), 'group')).rejects.toThrow('JPG, PNG or WebP');
    await expect(uploadImage(file('image/png', 4 * 1024 * 1024 + 1), 'group')).rejects.toThrow('4 MB');
    expect(fetch).not.toHaveBeenCalled();
});

it('sends the file to our server and returns the new address', async () => {
    fetch.mockResolvedValueOnce(Response.json({ url: 'https://img.test/a.png' }, { status: 201 }));
    const image = file();
    expect(await uploadImage(image, 'group')).toBe('https://img.test/a.png');
    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe('http://api.test/uploads/group');
    expect(options.body).toBe(image);
    expect(options.headers['Content-Type']).toBe('image/png');
});
