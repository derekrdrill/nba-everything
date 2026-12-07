import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import {
  mockEmptyPlayerSummary,
  mockPlayerSeason,
  mockPlayerSeasonDnp,
  mockPlayerSummary,
} from '@/app/player/[playerId]/mocks';
import NBAEverythingPlayerStatTiles from './NBAEverythingPlayerStatTiles';

const meta: Meta<typeof NBAEverythingPlayerStatTiles> = {
  title: 'Player/NBAEverythingPlayerStatTiles',
  component: NBAEverythingPlayerStatTiles,
  args: { isPending: false, seasonData: mockPlayerSeason, summary: mockPlayerSummary },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingPlayerStatTiles>;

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
  args: { isPending: true, seasonData: undefined, summary: mockEmptyPlayerSummary },
};

export const DidNotPlay: Story = {
  args: { seasonData: mockPlayerSeasonDnp, summary: mockEmptyPlayerSummary },
};
