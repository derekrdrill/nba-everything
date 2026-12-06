import type { Meta, StoryObj } from '@storybook/react';

import { mockAwayLoss, mockHomeWin, mockPlayoffGame } from '@/app/team/[teamId]/mocks';
import NBAEverythingTeamScheduleRow from './NBAEverythingTeamScheduleRow';

const meta: Meta<typeof NBAEverythingTeamScheduleRow> = {
  title: 'Team/NBAEverythingTeamSchedule/NBAEverythingTeamScheduleRow',
  component: NBAEverythingTeamScheduleRow,
  decorators: [
    Story => (
      <div className='max-w-md'>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NBAEverythingTeamScheduleRow>;

export const HomeWin: Story = { args: { game: mockHomeWin } };

export const AwayLoss: Story = { args: { game: mockAwayLoss } };

export const Playoffs: Story = { args: { game: mockPlayoffGame } };
