import { auth } from '../firebase/firebase.init';

export class ApiError extends Error {
    constructor(message, status, fields = {}) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.fields = fields;
    }
}

export const api = async (path, { method = 'GET', body } = {}) => {
    const headers = {};
    // Firebase refreshes the token here when it is close to expiring.
    const token = await auth.currentUser?.getIdToken();
    if (token) headers.Authorization = `Bearer ${token}`;
    // Files are sent as they are; everything else as JSON.
    const isFile = body instanceof Blob;
    if (body) headers['Content-Type'] = isFile ? body.type : 'application/json';

    let response;
    try {
        response = await fetch(`${import.meta.env.VITE_API_URL}${path}`, {
            method,
            headers,
            body: isFile ? body : body && JSON.stringify(body),
        });
    } catch {
        throw new ApiError("We couldn't reach HobbyHub. Check your connection and try again.", 0);
    }

    const data = response.status === 204 ? null : await response.json().catch(() => null);
    if (!response.ok) {
        throw new ApiError(
            data?.message || 'Something went wrong. Please try again.',
            response.status,
            data?.fields,
        );
    }
    return data;
};
