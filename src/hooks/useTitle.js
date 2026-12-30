import { useEffect } from 'react';

// Names the browser tab after the page. Call it with nothing on the home page.
export const useTitle = (title) => {
    useEffect(() => {
        document.title = title ? `${title} · HobbyHub` : 'HobbyHub';
    }, [title]);
};
