import { api, ApiError } from './api';

export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

// Our server signs the upload, then the file goes straight to Cloudinary.
export const uploadImage = async (file, kind) => {
    if (!IMAGE_TYPES.includes(file.type)) throw new ApiError('Choose a JPG, PNG or WebP image', 400);
    if (file.size > MAX_IMAGE_BYTES) throw new ApiError('Choose an image smaller than 5 MB', 400);

    const { uploadUrl, fields } = await api('/uploads/signature', { method: 'POST', body: { kind } });
    const form = new FormData();
    Object.entries(fields).forEach(([key, value]) => form.append(key, value));
    form.append('file', file);

    const response = await fetch(uploadUrl, { method: 'POST', body: form }).catch(() => null);
    if (!response?.ok) throw new ApiError("The image couldn't be uploaded. Please try again.", response?.status || 0);
    return (await response.json()).secure_url;
};
