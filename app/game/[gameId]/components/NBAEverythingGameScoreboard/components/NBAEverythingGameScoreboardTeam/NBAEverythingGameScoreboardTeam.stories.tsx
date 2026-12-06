import type { Meta, StoryObj } from '@storybook/react';

import { mockGameSides } from '@/app/game/[gameId]/mocks';
import NBAEverythingGameScoreboardTeam from './NBAEverythingGameScoreboardTeam';

const meta: Meta<typeof NBAEverythingGameScoreboardTeam> = {
  title: 'Game/NBAEverythingGameScoreboard/NBAEverythingGameScoreboardTeam',
  component: NBAEverythingGameScoreboardTeam,
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameScoreboardTeam>;

export const AwayLoser: Story = {
  args: { align: 'left', side: mockGameSides.away },
};

export const HomeWinner: Story = {
  args: { align: 'right', side: mockGameSides.home },
};

export const WithoutTeamRecord: Story = {
  args: { align: 'left', side: { ...mockGameSides.away, team: undefined } },
};
