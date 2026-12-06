import type { Meta, StoryObj } from '@storybook/react';

import NBAEverythingGameComparisonRowBar from './NBAEverythingGameComparisonRowBar';

const meta: Meta<typeof NBAEverythingGameComparisonRowBar> = {
  title:
    'Game/NBAEverythingGameComparison/NBAEverythingGameComparisonRow/NBAEverythingGameComparisonRowBar',
  component: NBAEverythingGameComparisonRowBar,
  args: { color: 'rgb(224 58 62)' },
  decorators: [
    Story => (
      <div className='flex w-80'>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameComparisonRowBar>;

export const Leading: Story = {
  args: { align: 'right', isLeading: true, share: 1 },
};

export const Trailing: Story = {
  args: { align: 'left', isLeading: false, share: 0.6 },
};

export const Empty: Story = {
  args: { align: 'left', isLeading: false, share: 0 },
};
