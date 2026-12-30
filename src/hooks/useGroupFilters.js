import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';

// Keeps search, category and page in the URL, so results can be shared and Back works.
export const useGroupFilters = () => {
    const [params, setParams] = useSearchParams();
    const search = params.get('search') || '';
    const category = params.get('category') || '';
    const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);
    const [searchText, setSearchText] = useState(search);

    const update = (changes, options) =>
        setParams((current) => {
            const next = new URLSearchParams(current);
            for (const [key, value] of Object.entries({ page: '', ...changes })) {
                if (value) next.set(key, value);
                else next.delete(key);
            }
            return next;
        }, options);

    // Follow outside changes to the URL, such as the Back button.
    useEffect(() => setSearchText(search), [search]);

    // Wait for a pause in typing before searching.
    useEffect(() => {
        if (searchText.trim() === search) return undefined;
        const timer = setTimeout(() => update({ search: searchText.trim() }, { replace: true }), 300);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchText]);

    return {
        search,
        category,
        page,
        searchText,
        setSearchText,
        setCategory: (value) => update({ category: value }),
        setPage: (value) => update({ page: value > 1 ? String(value) : '' }),
        clear: () => {
            setSearchText('');
            update({ search: '', category: '' });
        },
    };
};
