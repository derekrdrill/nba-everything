import type { Meta, StoryObj } from '@storybook/react';

import { COMPARISON_STATS } from '@/helpers';
import { mockGameSides } from '@/app/game/[gameId]/mocks';
import NBAEverythingGameComparisonRow from './NBAEverythingGameComparisonRow';

const findStat = (key: string) => COMPARISON_STATS.find(stat => stat.key === key)!;

const meta: Meta<typeof NBAEverythingGameComparisonRow> = {
  title: 'Game/NBAEverythingGameComparison/NBAEverythingGameComparisonRow',
  component: NBAEverythingGameComparisonRow,
  args: mockGameSides,
  decorators: [
    Story => (
      <div className='max-w-lg'>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameComparisonRow>;

export const Percentage: Story = {
  args: { stat: findStat('fg') },
};

export const Count: Story = {
  args: { stat: findStat('reb') },
};

export const FewerIsBetter: Story = {
  args: { stat: findStat('to') },
};

export const Tied: Story = {
  args: {
    stat: findStat('stl'),
    home: {
      ...mockGameSides.home,
      totals: { ...mockGameSides.home.totals, stl: mockGameSides.away.totals.stl },
    },
  },
};
