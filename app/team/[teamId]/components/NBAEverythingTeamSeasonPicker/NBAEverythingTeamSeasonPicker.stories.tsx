import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';

import { mockTeamsQueryData } from '@/app/_mocks';
import { mockSeason, mockSeasonsQueryData } from '@/app/team/[teamId]/mocks';
import NBAEverythingTeamSeasonPicker from './NBAEverythingTeamSeasonPicker';

const meta: Meta<typeof NBAEverythingTeamSeasonPicker> = {
  title: 'Team/NBAEverythingTeamSeasonPicker',
  component: NBAEverythingTeamSeasonPicker,
  args: { onChange: fn(), season: mockSeason },
  decorators: [
    Story => (
      <div className='w-fit rounded-xl bg-neutral-800 p-4 text-white'>
        <Story />
      </div>
    ),
  ],
  parameters: { queryClient: { data: [mockTeamsQueryData, mockSeasonsQueryData] } },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingTeamSeasonPicker>;

export const Default: Story = {};

export const Loading: Story = {
  parameters: { queryClient: { data: [mockTeamsQueryData], pending: [['seasons']] } },
};
