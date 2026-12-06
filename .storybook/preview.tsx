import type { Preview } from '@storybook/react';
import { useRouter } from '@storybook/nextjs-vite/navigation.mock';
import { fn } from 'storybook/test';
import '../app/_styles/globals.css';

import { mockTeamsQueryData } from '../app/_mocks';
import withNBAEverything, { NBAEverythingParameters } from './decorators/withNBAEverything';

const parameters: NBAEverythingParameters & Preview['parameters'] = {
  layout: 'fullscreen',
  // ThemeController always reads the teams list, so every story starts with it cached
  queryClient: { data: [mockTeamsQueryData] },
};

const preview: Preview = {
  // Storybook 9's app router provider predates Next 16's router context, so stub the router
  beforeEach: () => {
    useRouter.mockReturnValue({
      back: fn(),
      forward: fn(),
      prefetch: fn(),
      push: fn(),
      refresh: fn(),
      replace: fn(),
    } as unknown as ReturnType<typeof useRouter>);
  },
  decorators: [withNBAEverything],
  parameters,
};

export default preview;
