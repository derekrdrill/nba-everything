import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import { mockPlayerGames } from '@/app/player/[playerId]/mocks';
import NBAEverythingPlayerGameLog from './NBAEverythingPlayerGameLog';

const meta: Meta<typeof NBAEverythingPlayerGameLog> = {
  title: 'Player/NBAEverythingPlayerGameLog',
  component: NBAEverythingPlayerGameLog,
  args: { games: mockPlayerGames, isPending: false },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingPlayerGameLog>;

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
  args: { isPending: true, games: undefined },
};

export const Empty: Story = {
  args: { games: [] },
};
