import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import { mockGameSummary } from '@/app/game/[gameId]/mocks';
import NBAEverythingGameStory from './NBAEverythingGameStory';

const meta: Meta<typeof NBAEverythingGameStory> = {
  title: 'Game/NBAEverythingGameStory',
  component: NBAEverythingGameStory,
  args: { summary: mockGameSummary },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameStory>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light' } },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark' } },
};

export const TeamMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};

export const OverviewOnly: Story = {
  args: { summary: { ...mockGameSummary!, insight: '', keyHighlights: [] } },
};
