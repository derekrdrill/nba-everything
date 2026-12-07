import type { Meta, StoryObj } from '@storybook/react';

import { mockGameSides } from '@/app/game/[gameId]/mocks';
import NBAEverythingGameLeadersPlayer from './NBAEverythingGameLeadersPlayer';

const { away, home } = mockGameSides;

const meta: Meta<typeof NBAEverythingGameLeadersPlayer> = {
  title: 'Game/NBAEverythingGameLeaders/NBAEverythingGameLeadersPlayer',
  component: NBAEverythingGameLeadersPlayer,
  decorators: [
    Story => (
      <div className='max-w-xs'>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameLeadersPlayer>;

export const AwayWithHeadshot: Story = {
  args: {
    align: 'left',
    leader: away.stats.statLeaders[0],
    playerHref: (playerId: number) => `/player/${playerId}?season=2024`,
    side: away,
  },
};

export const AwayWithoutHeadshot: Story = {
  args: { align: 'left', leader: away.stats.statLeaders[2], side: away },
};

export const Home: Story = {
  args: { align: 'right', leader: home.stats.statLeaders[0], side: home },
};
