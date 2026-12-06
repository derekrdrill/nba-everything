import type { Meta, StoryObj } from '@storybook/react';

import { mockLakers } from '@/app/_mocks';
import { mockEmptySeasonSummary, mockSeasonSummary } from '@/app/team/[teamId]/mocks';
import NBAEverythingTeamSchedule from './NBAEverythingTeamSchedule';

const meta: Meta<typeof NBAEverythingTeamSchedule> = {
  title: 'Team/NBAEverythingTeamSchedule',
  component: NBAEverythingTeamSchedule,
  args: { isPending: false, summary: mockSeasonSummary },
  decorators: [
    Story => (
      <div className='max-w-lg'>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NBAEverythingTeamSchedule>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light' } },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark' } },
};

export const TeamMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};

export const Loading: Story = {
  args: { isPending: true, summary: mockEmptySeasonSummary },
};

export const NoGames: Story = {
  args: { summary: mockEmptySeasonSummary },
};
