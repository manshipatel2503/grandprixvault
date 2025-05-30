import { QueryClient } from '@tanstack/react-query';
import type { QueryObserverOptions } from '@tanstack/react-query';

const defaultQueryOptions: Partial<QueryObserverOptions> = {
  retry: false,
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: defaultQueryOptions,
  },
});
