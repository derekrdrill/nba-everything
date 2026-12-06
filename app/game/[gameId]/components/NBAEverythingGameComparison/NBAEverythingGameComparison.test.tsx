import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import { COMPARISON_STATS } from '@/helpers';
import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameComparison/NBAEverythingGameComparison.stories';

const { DarkMode, LightMode, TeamMode } = composeStories(stories);

describe('NBAEverythingGameComparison', () => {
  it('renders a row for every comparison stat', () => {
    render(<LightMode />);

    expect(screen.getByRole('heading', { name: 'Team Comparison' })).toBeInTheDocument();
    COMPARISON_STATS.forEach(stat =>
      expect(screen.getByTestId(`comparison-${stat.key}`)).toBeInTheDocument(),
    );
  });

  it('labels the matchup with both team abbreviations', () => {
    render(<LightMode />);

    expect(screen.getByText('LAL')).toBeInTheDocument();
    expect(screen.getByText('POR')).toBeInTheDocument();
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
