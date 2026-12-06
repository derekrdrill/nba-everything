import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers, mockTeamsQueryData } from '@/app/_mocks';
import {
  mockGame,
  mockGameId,
  mockGameQueryKey,
  mockGameWithoutSummary,
} from '@/app/game/[gameId]/mocks';
import NBAEverythingGame from './NBAEverythingGame';

const loadedGame = { data: [mockTeamsQueryData, [mockGameQueryKey, mockGame]] };

const meta: Meta<typeof NBAEverythingGame> = {
  title: 'Game/NBAEverythingGame',
  component: NBAEverythingGame,
  args: { gameId: mockGameId },
  parameters: { queryClient: loadedGame },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGame>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light', activeTeamId: mockLakers.id } },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark', activeTeamId: mockLakers.id } },
};

export const TeamMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};

export const WithoutGameStory: Story = {
  parameters: {
    queryClient: { data: [mockTeamsQueryData, [mockGameQueryKey, mockGameWithoutSummary]] },
  },
};

export const Loading: Story = {
  parameters: {
    queryClient: { data: [mockTeamsQueryData], pending: [mockGameQueryKey] },
  },
};

export const LoadError: Story = {
  parameters: {
    queryClient: { data: [mockTeamsQueryData], errors: [mockGameQueryKey] },
    useNBAEverythingStore: { selectedMode: 'light', activeTeamId: mockLakers.id },
  },
};
