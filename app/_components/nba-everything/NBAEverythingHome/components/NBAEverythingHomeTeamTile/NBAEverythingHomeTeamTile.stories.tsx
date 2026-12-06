import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers, mockTrailBlazers } from '@/app/_mocks';
import NBAEverythingHomeTeamTile from './NBAEverythingHomeTeamTile';

const meta: Meta<typeof NBAEverythingHomeTeamTile> = {
  title: 'Home/NBAEverythingHome/NBAEverythingHomeTeamTile',
  component: NBAEverythingHomeTeamTile,
  decorators: [
    Story => (
      <div className='w-52'>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NBAEverythingHomeTeamTile>;

export const Lakers: Story = { args: { team: mockLakers } };

export const LongName: Story = { args: { team: mockTrailBlazers } };
