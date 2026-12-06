import type { Meta, StoryObj } from '@storybook/react';

import NBAEverythingTeamHeroStat from './NBAEverythingTeamHeroStat';

const meta: Meta<typeof NBAEverythingTeamHeroStat> = {
  title: 'Team/NBAEverythingTeamHero/NBAEverythingTeamHeroStat',
  component: NBAEverythingTeamHeroStat,
};

export default meta;
type Story = StoryObj<typeof NBAEverythingTeamHeroStat>;

export const Record: Story = { args: { label: 'Home', value: '4–1' } };

export const Streak: Story = { args: { label: 'Streak', value: 'W3' } };
