import { composeStories } from '@storybook/react';
import { render, screen, within } from '@testing-library/react';

import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameLeaders/NBAEverythingGameLeaders.stories';

const { DarkMode, LightMode, MissingLeader, TeamMode } = composeStories(stories);

describe('NBAEverythingGameLeaders', () => {
  it('pairs the away and home leader for each stat', () => {
    render(<LightMode />);

    const points = within(screen.getByTestId('leaders-pts'));
    expect(points.getByTitle('Dalton Knecht')).toBeInTheDocument();
    expect(points.getByTitle('Dalano Banton')).toBeInTheDocument();
    expect(points.getByText('27')).toBeInTheDocument();
    expect(points.getByText('23')).toBeInTheDocument();
    expect(points.getByText('Points')).toBeInTheDocument();
  });

  it('renders all six leader categories', () => {
    render(<LightMode />);

    expect(screen.getAllByRole('listitem')).toHaveLength(6);
  });

  it('keeps the row when one team has no leader for a stat', () => {
    render(<MissingLeader />);

    const blocks = within(screen.getByTestId('leaders-blk'));
    expect(blocks.queryByTitle('Christian Koloko')).not.toBeInTheDocument();
    expect(blocks.getByTitle('Donovan Clingan')).toBeInTheDocument();
  });

  it.each([
    ['light', LightMode],
    ['dark', DarkMode],
    ['team', TeamMode],
  ])('applies the %s theme', (theme, Story) => {
    render(<Story />);

    expect(document.documentElement).toHaveAttribute('data-theme', theme);
  });
});
