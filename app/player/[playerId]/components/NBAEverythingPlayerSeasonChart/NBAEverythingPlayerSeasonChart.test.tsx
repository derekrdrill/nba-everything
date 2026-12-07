import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/player/[playerId]/components/NBAEverythingPlayerSeasonChart/NBAEverythingPlayerSeasonChart.stories';

const { DarkMode, LightMode, Loading, NoGames, TeamMode } = composeStories(stories);

const emptyMessage = 'No games this season.';

describe('NBAEverythingPlayerSeasonChart', () => {
  it('titles the chart with a win/loss legend', () => {
    render(<LightMode />);

    expect(screen.getByRole('heading', { name: 'Scoring' })).toBeInTheDocument();
    expect(screen.getByText('Win')).toBeInTheDocument();
    expect(screen.getByText('Loss')).toBeInTheDocument();
    expect(screen.queryByText(emptyMessage)).not.toBeInTheDocument();
  });

  it('explains when no games have been played', () => {
    render(<NoGames />);

    expect(screen.getByText(emptyMessage)).toBeInTheDocument();
  });

  it('shows a placeholder while loading', () => {
    render(<Loading />);

    expect(screen.queryByText(emptyMessage)).not.toBeInTheDocument();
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
