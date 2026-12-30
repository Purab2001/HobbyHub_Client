import { api, ApiError } from './api';

export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

// The file goes through our server, which checks it again and stores it on Cloudinary.
export const uploadImage = async (file, kind) => {
    if (!IMAGE_TYPES.includes(file.type)) throw new ApiError('Choose a JPG, PNG or WebP image', 400);
    if (file.size > MAX_IMAGE_BYTES) throw new ApiError('Choose an image smaller than 4 MB', 400);

    const { url } = await api(`/uploads/${kind}`, { method: 'POST', body: file });
    return url;
};
