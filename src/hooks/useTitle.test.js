import { renderHook } from '@testing-library/react';
import { expect, it } from 'vitest';
import { useTitle } from './useTitle';

it('names the tab after the page, and after nothing on the home page', () => {
    const { rerender } = renderHook(({ title }) => useTitle(title), { initialProps: { title: 'Groups' } });
    expect(document.title).toBe('Groups · HobbyHub');
    rerender({ title: undefined });
    expect(document.title).toBe('HobbyHub');
});
