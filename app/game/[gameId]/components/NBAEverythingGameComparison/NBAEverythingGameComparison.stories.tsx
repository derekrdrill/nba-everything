import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import { mockDarkGameSides, mockGameSides } from '@/app/game/[gameId]/mocks';
import NBAEverythingGameComparison from './NBAEverythingGameComparison';

const meta: Meta<typeof NBAEverythingGameComparison> = {
  title: 'Game/NBAEverythingGameComparison',
  component: NBAEverythingGameComparison,
  args: mockGameSides,
  decorators: [
    Story => (
      <div className='max-w-xl'>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameComparison>;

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
