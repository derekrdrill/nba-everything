import type { Meta, StoryObj } from '@storybook/react';

import { mockCeltics, mockLakers } from '@/app/_mocks';
import NBAEverythingHome from './NBAEverythingHome';

const meta: Meta<typeof NBAEverythingHome> = {
  title: 'Home/NBAEverythingHome',
  component: NBAEverythingHome,
};

export default meta;
type Story = StoryObj<typeof NBAEverythingHome>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light' } },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark' } },
};

export const TeamMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};

export const RecentlyViewed: Story = {
  parameters: {
    useNBAEverythingStore: {
      selectedMode: 'light',
      recentTeamIds: [mockCeltics.id, mockLakers.id],
    },
  },
};

export const Loading: Story = {
  parameters: { queryClient: { data: [], pending: [['teams']] } },
};
