import type { Meta, StoryObj } from '@storybook/react';

import { mockGameSides } from '@/app/game/[gameId]/mocks';
import NBAEverythingGameBoxScoreTeam from './NBAEverythingGameBoxScoreTeam';

const meta: Meta<typeof NBAEverythingGameBoxScoreTeam> = {
  title: 'Game/NBAEverythingGameBoxScore/NBAEverythingGameBoxScoreTeam',
  component: NBAEverythingGameBoxScoreTeam,
  args: {
    playerHref: (playerId: number) => `/player/${playerId}?season=2024`,
    side: mockGameSides.away,
  },
  decorators: [
    Story => (
      <div className='max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface'>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameBoxScoreTeam>;

export const Basic: Story = {
  args: { view: 'basic' },
};

export const Full: Story = {
  args: { view: 'full' },
};

export const EveryonePlayed: Story = {
  args: {
    view: 'basic',
    side: { ...mockGameSides.home, rows: mockGameSides.home.rows.filter(row => row.min > 0) },
  },
};
