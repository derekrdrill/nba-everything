import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import NBAEverythingGameSkeleton from './NBAEverythingGameSkeleton';

const meta: Meta<typeof NBAEverythingGameSkeleton> = {
  title: 'Game/NBAEverythingGameSkeleton',
  component: NBAEverythingGameSkeleton,
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameSkeleton>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light' } },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark' } },
};

export const TeamMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};
