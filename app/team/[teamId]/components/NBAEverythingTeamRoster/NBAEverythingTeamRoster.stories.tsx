import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers, mockTeamsQueryData } from '@/app/_mocks';
import {
  mockPlayerStats,
  mockPlayerStatsQueryKey,
  mockSeason,
  mockTeamId,
} from '@/app/team/[teamId]/mocks';
import NBAEverythingTeamRoster from './NBAEverythingTeamRoster';

const meta: Meta<typeof NBAEverythingTeamRoster> = {
  title: 'Team/NBAEverythingTeamRoster',
  component: NBAEverythingTeamRoster,
  args: { season: mockSeason, teamId: mockTeamId },
  parameters: {
    queryClient: { data: [mockTeamsQueryData, [mockPlayerStatsQueryKey, mockPlayerStats]] },
  },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingTeamRoster>;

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
  parameters: {
    queryClient: { data: [mockTeamsQueryData], pending: [mockPlayerStatsQueryKey] },
  },
};

export const LoadError: Story = {
  parameters: {
    queryClient: { data: [mockTeamsQueryData], errors: [mockPlayerStatsQueryKey] },
  },
};
