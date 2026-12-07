import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers, mockTeamsQueryData } from '@/app/_mocks';
import {
  mockPlayer,
  mockPlayerId,
  mockPlayerQueryKey,
  mockPlayerSeason,
  mockPlayerSeasonDnp,
  mockPlayerSeasonQueryKey,
  mockSeason,
  mockSeasonsQueryData,
} from '@/app/player/[playerId]/mocks';
import NBAEverythingPlayer from './NBAEverythingPlayer';

const loadedPlayer = [
  mockTeamsQueryData,
  mockSeasonsQueryData,
  [mockPlayerQueryKey, mockPlayer],
  [mockPlayerSeasonQueryKey, mockPlayerSeason],
];

const meta: Meta<typeof NBAEverythingPlayer> = {
  title: 'Player/NBAEverythingPlayer',
  component: NBAEverythingPlayer,
  args: { playerId: mockPlayerId, season: mockSeason },
  parameters: { queryClient: { data: loadedPlayer } },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingPlayer>;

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
  parameters: {
    queryClient: {
      data: [mockTeamsQueryData, mockSeasonsQueryData],
      pending: [mockPlayerQueryKey],
    },
  },
};

export const NotFound: Story = {
  parameters: {
    queryClient: {
      data: [mockTeamsQueryData, mockSeasonsQueryData],
      errors: [mockPlayerQueryKey],
    },
  },
};

export const SeasonError: Story = {
  parameters: {
    queryClient: {
      data: [mockTeamsQueryData, mockSeasonsQueryData, [mockPlayerQueryKey, mockPlayer]],
      errors: [mockPlayerSeasonQueryKey],
    },
  },
};

export const DidNotPlay: Story = {
  parameters: {
    queryClient: {
      data: [
        mockTeamsQueryData,
        mockSeasonsQueryData,
        [mockPlayerQueryKey, mockPlayer],
        [mockPlayerSeasonQueryKey, mockPlayerSeasonDnp],
      ],
    },
  },
};

export const WithoutHeadshot: Story = {
  parameters: {
    queryClient: {
      data: [
        mockTeamsQueryData,
        mockSeasonsQueryData,
        [mockPlayerQueryKey, { ...mockPlayer, headshot: null }],
        [mockPlayerSeasonQueryKey, { ...mockPlayerSeason, headshot: null }],
      ],
    },
  },
};
