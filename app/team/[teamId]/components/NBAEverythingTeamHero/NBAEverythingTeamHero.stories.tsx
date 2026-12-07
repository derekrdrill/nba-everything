import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';

import { mockLakers, mockTeamsQueryData } from '@/app/_mocks';
import {
  mockEmptySeasonSummary,
  mockSeason,
  mockSeasonSummary,
  mockSeasonsQueryData,
  mockTeamSeason,
  mockTeamSeasonWithoutRanks,
} from '@/app/team/[teamId]/mocks';
import NBAEverythingTeamHero from './NBAEverythingTeamHero';

const meta: Meta<typeof NBAEverythingTeamHero> = {
  title: 'Team/NBAEverythingTeamHero',
  component: NBAEverythingTeamHero,
  args: {
    isSeasonPending: false,
    onSeasonChange: fn(),
    season: mockSeason,
    seasonData: mockTeamSeason,
    summary: mockSeasonSummary,
    team: mockLakers,
  },
  parameters: { queryClient: { data: [mockTeamsQueryData, mockSeasonsQueryData] } },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingTeamHero>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light', activeTeamId: mockLakers.id } },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark', activeTeamId: mockLakers.id } },
};

export const TeamMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};

export const Loading: Story = {
  args: { isSeasonPending: true, seasonData: undefined, summary: mockEmptySeasonSummary },
};

export const NoGamesPlayed: Story = {
  args: { seasonData: undefined, summary: mockEmptySeasonSummary },
};

export const WithoutRanks: Story = {
  args: { seasonData: mockTeamSeasonWithoutRanks },
};
