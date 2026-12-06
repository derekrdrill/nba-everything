import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import { mockDarkGameSides, mockGameSides } from '@/app/game/[gameId]/mocks';
import NBAEverythingGameBoxScore from './NBAEverythingGameBoxScore';

const meta: Meta<typeof NBAEverythingGameBoxScore> = {
  title: 'Game/NBAEverythingGameBoxScore',
  component: NBAEverythingGameBoxScore,
  args: mockGameSides,
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameBoxScore>;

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
