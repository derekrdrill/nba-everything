import type { Meta, StoryObj } from '@storybook/react';

import { mockPlayerDnpGame, mockPlayerGames } from '@/app/player/[playerId]/mocks';
import NBAEverythingPlayerGameLogRow from './NBAEverythingPlayerGameLogRow';

const meta: Meta<typeof NBAEverythingPlayerGameLogRow> = {
  title: 'Player/NBAEverythingPlayerGameLogRow',
  component: NBAEverythingPlayerGameLogRow,
  args: { game: mockPlayerGames[3] },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingPlayerGameLogRow>;

export const Loss: Story = {};

export const Win: Story = {
  args: { game: mockPlayerGames[4] },
};

export const Playoffs: Story = {
  args: { game: mockPlayerGames[0] },
};

export const NotFinal: Story = {
  args: { game: mockPlayerGames[2] },
};

export const DidNotPlay: Story = {
  args: { game: mockPlayerDnpGame },
};
