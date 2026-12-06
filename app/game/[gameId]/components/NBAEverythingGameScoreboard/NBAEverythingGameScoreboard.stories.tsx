import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import { mockDarkGameSides, mockGameInfo, mockGameSides } from '@/app/game/[gameId]/mocks';
import NBAEverythingGameScoreboard from './NBAEverythingGameScoreboard';

const meta: Meta<typeof NBAEverythingGameScoreboard> = {
  title: 'Game/NBAEverythingGameScoreboard',
  component: NBAEverythingGameScoreboard,
  args: {
    ...mockGameSides,
    date: mockGameInfo.date,
    isPostseason: false,
  },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameScoreboard>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light' } },
};

export const DarkMode: Story = {
  args: mockDarkGameSides,
  parameters: { useNBAEverythingStore: { selectedMode: 'dark' } },
};

export const TeamMode: Story = {
  args: mockDarkGameSides,
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};

export const Playoffs: Story = {
  args: { isPostseason: true },
};
