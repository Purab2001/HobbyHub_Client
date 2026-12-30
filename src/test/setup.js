import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Tests never contact Firebase.
vi.mock('../firebase/firebase.init', () => ({ auth: { currentUser: null } }));

afterEach(cleanup);
