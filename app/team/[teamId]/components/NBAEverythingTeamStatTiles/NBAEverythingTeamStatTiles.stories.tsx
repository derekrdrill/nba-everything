import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import {
  mockEmptySeasonSummary,
  mockSeasonSummary,
  mockTeamSeason,
  mockTeamSeasonPartialRanks,
  mockTeamSeasonWithoutRanks,
} from '@/app/team/[teamId]/mocks';
import NBAEverythingTeamStatTiles from './NBAEverythingTeamStatTiles';

const meta: Meta<typeof NBAEverythingTeamStatTiles> = {
  title: 'Team/NBAEverythingTeamStatTiles',
  component: NBAEverythingTeamStatTiles,
  args: { isPending: false, seasonData: mockTeamSeason, summary: mockSeasonSummary },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingTeamStatTiles>;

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
  args: { isPending: true, seasonData: undefined, summary: mockEmptySeasonSummary },
};

export const WithoutSeason: Story = {
  args: { seasonData: undefined, summary: mockEmptySeasonSummary },
};

export const WithoutRanks: Story = {
  args: { seasonData: mockTeamSeasonWithoutRanks },
};

export const PartialRanks: Story = {
  args: { seasonData: mockTeamSeasonPartialRanks },
};
