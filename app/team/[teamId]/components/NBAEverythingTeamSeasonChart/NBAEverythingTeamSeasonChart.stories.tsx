import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import { mockEmptySeasonSummary, mockSeasonSummary } from '@/app/team/[teamId]/mocks';
import NBAEverythingTeamSeasonChart from './NBAEverythingTeamSeasonChart';

const meta: Meta<typeof NBAEverythingTeamSeasonChart> = {
  title: 'Team/NBAEverythingTeamSeasonChart',
  component: NBAEverythingTeamSeasonChart,
  args: { isPending: false, summary: mockSeasonSummary },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingTeamSeasonChart>;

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
  args: { isPending: true, summary: mockEmptySeasonSummary },
};

export const NoGames: Story = {
  args: { summary: mockEmptySeasonSummary },
};
