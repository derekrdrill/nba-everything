import type { Meta, StoryObj } from '@storybook/react';
import { TooltipContentProps } from 'recharts';

import { mockPlayerDnpGame, mockPlayerGames } from '@/app/player/[playerId]/mocks';
import { NBAPlayerGame } from '@/types';
import NBAEverythingPlayerSeasonChartTooltip from './NBAEverythingPlayerSeasonChartTooltip';

const hoverOver = (game: NBAPlayerGame) =>
  ({ active: true, payload: [{ payload: game }] }) as unknown as TooltipContentProps;

const meta: Meta<typeof NBAEverythingPlayerSeasonChartTooltip> = {
  title: 'Player/NBAEverythingPlayerSeasonChart/NBAEverythingPlayerSeasonChartTooltip',
  component: NBAEverythingPlayerSeasonChartTooltip,
};

export default meta;
type Story = StoryObj<typeof NBAEverythingPlayerSeasonChartTooltip>;

export const RegularSeason: Story = { args: hoverOver(mockPlayerGames[3]) };

export const Playoffs: Story = { args: hoverOver(mockPlayerGames[0]) };

export const DidNotPlay: Story = { args: hoverOver(mockPlayerDnpGame) };

export const Inactive: Story = { args: { ...hoverOver(mockPlayerGames[3]), active: false } };
