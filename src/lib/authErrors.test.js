import { expect, it } from 'vitest';
import { authErrorMessage } from './authErrors';

it('turns Firebase codes into plain messages and ignores a closed Google window', () => {
    expect(authErrorMessage({ code: 'auth/invalid-credential' })).toBe('That email or password is not right.');
    expect(authErrorMessage({ code: 'auth/something-new' })).toBe('Something went wrong. Please try again.');
    expect(authErrorMessage({ code: 'auth/popup-closed-by-user' })).toBe('');
});
