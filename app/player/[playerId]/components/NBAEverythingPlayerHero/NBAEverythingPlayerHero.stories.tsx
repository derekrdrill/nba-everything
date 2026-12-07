import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';

import { mockLakers, mockTeamsQueryData } from '@/app/_mocks';
import {
  mockEmptyPlayerSummary,
  mockPlayer,
  mockPlayerSeason,
  mockPlayerSummary,
  mockSeason,
  mockSeasonsQueryData,
} from '@/app/player/[playerId]/mocks';
import NBAEverythingPlayerHero from './NBAEverythingPlayerHero';

const meta: Meta<typeof NBAEverythingPlayerHero> = {
  title: 'Player/NBAEverythingPlayerHero',
  component: NBAEverythingPlayerHero,
  args: {
    isSeasonPending: false,
    onSeasonChange: fn(),
    player: mockPlayer,
    ppg: mockPlayerSeason.ppg,
    season: mockSeason,
    src: mockPlayer.headshot,
    summary: mockPlayerSummary,
    team: mockLakers,
  },
  parameters: { queryClient: { data: [mockTeamsQueryData, mockSeasonsQueryData] } },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingPlayerHero>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light' } },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark' } },
};

export const TeamMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};

export const WithoutHeadshot: Story = {
  args: { src: null },
};

export const Loading: Story = {
  args: { isSeasonPending: true, summary: mockEmptyPlayerSummary, ppg: undefined },
};
