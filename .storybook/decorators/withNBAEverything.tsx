import React, { useState } from 'react';
import type { Decorator } from '@storybook/react';
import { QueryClient, QueryClientProvider, QueryKey } from '@tanstack/react-query';

import { ThemeController } from '../../app/_components/common';
import { useNBAEverythingStore } from '../../app/_store';
import { FONT_VARIABLES } from '../../app/_styles/fonts';
import { NBASelectedMode } from '../../app/_types';

type NBAEverythingParameters = {
  queryClient?: {
    data?: [QueryKey, unknown][];
    errors?: QueryKey[];
    pending?: QueryKey[];
  };
  useNBAEverythingStore?: {
    activeTeamId?: number;
    recentTeamIds?: number[];
    selectedMode?: NBASelectedMode;
  };
};

const createStoryQueryClient = ({
  data = [],
  errors = [],
  pending = [],
}: NonNullable<NBAEverythingParameters['queryClient']>) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: false,
        retryOnMount: false,
        staleTime: Infinity,
      },
    },
  });

  data.forEach(([queryKey, value]) => queryClient.setQueryData<unknown>(queryKey, value));
  pending.forEach(queryKey =>
    queryClient.prefetchQuery({ queryKey, queryFn: () => new Promise(() => {}) }),
  );
  errors.forEach(queryKey =>
    queryClient
      .getQueryCache()
      .build(queryClient, { queryKey })
      .setState({ status: 'error', error: new Error('Story error'), fetchStatus: 'idle' }),
  );

  return queryClient;
};

function StoryProviders({
  children,
  parameters,
}: {
  children: React.ReactNode;
  parameters: NBAEverythingParameters;
}) {
  const [queryClient] = useState(() => createStoryQueryClient(parameters.queryClient ?? {}));

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeController />
      <div className={`${FONT_VARIABLES} min-h-screen bg-bg p-4 font-sans text-fg md:p-8`}>
        {children}
      </div>
    </QueryClientProvider>
  );
}

const withNBAEverything: Decorator = (Story, { parameters }) => {
  const { useNBAEverythingStore: storeState } = parameters as NBAEverythingParameters;

  useNBAEverythingStore.setState({
    activeTeamId: storeState?.activeTeamId,
    recentTeamIds: storeState?.recentTeamIds ?? [],
    selectedMode: storeState?.selectedMode ?? 'light',
  });

  return (
    <StoryProviders parameters={parameters as NBAEverythingParameters}>
      <Story />
    </StoryProviders>
  );
};

export default withNBAEverything;
export type { NBAEverythingParameters };
