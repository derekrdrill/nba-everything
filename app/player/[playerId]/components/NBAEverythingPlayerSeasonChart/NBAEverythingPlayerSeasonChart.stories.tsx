import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import { mockEmptyPlayerSummary, mockPlayerSummary } from '@/app/player/[playerId]/mocks';
import NBAEverythingPlayerSeasonChart from './NBAEverythingPlayerSeasonChart';

const meta: Meta<typeof NBAEverythingPlayerSeasonChart> = {
  title: 'Player/NBAEverythingPlayerSeasonChart',
  component: NBAEverythingPlayerSeasonChart,
  args: { isPending: false, summary: mockPlayerSummary },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingPlayerSeasonChart>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light' } },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark' } },
};

export const TeamMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};

export const Loading: Story = {
  args: { isPending: true, summary: mockEmptyPlayerSummary },
};

export const NoGames: Story = {
  args: { summary: mockEmptyPlayerSummary },
};
