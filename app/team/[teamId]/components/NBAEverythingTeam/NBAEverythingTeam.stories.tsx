import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers, mockTeamsQueryData } from '@/app/_mocks';
import {
  mockPlayerStats,
  mockPlayerStatsQueryKey,
  mockSeason,
  mockSeasonsQueryData,
  mockTeamId,
  mockTeamSeason,
  mockTeamSeasonQueryKey,
} from '@/app/team/[teamId]/mocks';
import NBAEverythingTeam from './NBAEverythingTeam';

const loadedTeam = [
  mockTeamsQueryData,
  mockSeasonsQueryData,
  [mockTeamSeasonQueryKey, mockTeamSeason],
  [mockPlayerStatsQueryKey, mockPlayerStats],
];

const meta: Meta<typeof NBAEverythingTeam> = {
  title: 'Team/NBAEverythingTeam',
  component: NBAEverythingTeam,
  args: { season: mockSeason, teamId: mockTeamId },
  parameters: { queryClient: { data: loadedTeam } },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingTeam>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light' } },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark' } },
};

export const TeamMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};

export const LatestSeason: Story = {
  args: { season: undefined },
};

export const Loading: Story = {
  parameters: { queryClient: { data: [], pending: [['teams']] } },
};

export const NotFound: Story = {
  args: { teamId: 999 },
};

export const SeasonError: Story = {
  parameters: {
    queryClient: {
      data: [mockTeamsQueryData, mockSeasonsQueryData, [mockPlayerStatsQueryKey, mockPlayerStats]],
      errors: [mockTeamSeasonQueryKey],
    },
  },
};
