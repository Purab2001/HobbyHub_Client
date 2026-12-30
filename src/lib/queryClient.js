import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30_000,
            // Retrying helps with network and server faults, not with 4xx answers.
            retry: (count, error) => count < 2 && !(error.status >= 400 && error.status < 500),
        },
    },
});
