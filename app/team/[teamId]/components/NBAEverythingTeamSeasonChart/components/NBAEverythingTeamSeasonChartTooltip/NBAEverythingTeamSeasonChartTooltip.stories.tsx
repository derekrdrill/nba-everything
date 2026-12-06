import type { Meta, StoryObj } from '@storybook/react';
import { TooltipContentProps } from 'recharts';

import { mockHomeWin, mockPlayoffGame } from '@/app/team/[teamId]/mocks';
import { TeamGame } from '@/helpers';
import NBAEverythingTeamSeasonChartTooltip from './NBAEverythingTeamSeasonChartTooltip';

const hoverOver = (game: TeamGame) =>
  ({ active: true, payload: [{ payload: game }] }) as unknown as TooltipContentProps;

const meta: Meta<typeof NBAEverythingTeamSeasonChartTooltip> = {
  title: 'Team/NBAEverythingTeamSeasonChart/NBAEverythingTeamSeasonChartTooltip',
  component: NBAEverythingTeamSeasonChartTooltip,
};

export default meta;
type Story = StoryObj<typeof NBAEverythingTeamSeasonChartTooltip>;

export const RegularSeason: Story = { args: hoverOver(mockHomeWin) };

export const Playoffs: Story = { args: hoverOver(mockPlayoffGame) };

export const Inactive: Story = { args: { ...hoverOver(mockHomeWin), active: false } };
