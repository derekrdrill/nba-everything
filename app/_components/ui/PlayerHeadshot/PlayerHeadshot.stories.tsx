import type { Meta, StoryObj } from '@storybook/react';

import PlayerHeadshot from './PlayerHeadshot';

const meta: Meta<typeof PlayerHeadshot> = {
  title: 'Components/UI/PlayerHeadshot',
  component: PlayerHeadshot,
  args: {
    color: 'rgb(49 0 111)',
    name: 'Dalton Knecht',
    src: 'https://s3-us-west-2.amazonaws.com/static.fantasydata.com/usa-today/headshots/nba/dalton-knecht-20003194-846f4b3f.png',
  },
};

export default meta;
type Story = StoryObj<typeof PlayerHeadshot>;

export const WithPhoto: Story = {};

export const WithoutPhoto: Story = {
  args: { name: 'Bronny James', src: undefined },
};

export const DarkMode: Story = {
  parameters: { useNBAEverythingStore: { selectedMode: 'dark' } },
};
