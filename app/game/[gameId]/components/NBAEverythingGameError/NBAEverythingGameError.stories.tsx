import type { Meta, StoryObj } from '@storybook/react';
import { fn } from 'storybook/test';

import { mockLakers } from '@/app/_mocks';
import NBAEverythingGameError from './NBAEverythingGameError';

const meta: Meta<typeof NBAEverythingGameError> = {
  title: 'Game/NBAEverythingGameError',
  component: NBAEverythingGameError,
  args: { backHref: `/team/${mockLakers.id}`, onRetry: fn() },
};

export default meta;
type Story = StoryObj<typeof NBAEverythingGameError>;

export const LightMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'light' } },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark' } },
};

export const TeamMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'team', activeTeamId: mockLakers.id } },
};
