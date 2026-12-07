import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import { mockDarkGameSides, mockGameSides } from '@/app/game/[gameId]/mocks';
import NBAEverythingGameLeaders from './NBAEverythingGameLeaders';

const meta: Meta<typeof NBAEverythingGameLeaders> = {
  title: 'Game/NBAEverythingGameLeaders',
  component: NBAEverythingGameLeaders,
  args: {
    ...mockGameSides,
    playerHref: (playerId: number) => `/player/${playerId}?season=2024`,
  },
  decorators: [
    Story => (
      <div className='max-w-xl'>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameLeaders>;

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

export const MissingLeader: Story = {
  args: {
    away: {
      ...mockGameSides.away,
      stats: {
        ...mockGameSides.away.stats,
        statLeaders: mockGameSides.away.stats.statLeaders.filter(leader => leader.type !== 'blk'),
      },
    },
  },
};
