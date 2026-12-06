import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameScoreboard/NBAEverythingGameScoreboard.stories';

const { DarkMode, LightMode, Playoffs, TeamMode } = composeStories(stories);

describe('NBAEverythingGameScoreboard', () => {
  it('shows both scores, the final date and the winning margin', () => {
    render(<LightMode />);

    expect(screen.getByTestId('away-score')).toHaveTextContent('81');
    expect(screen.getByTestId('home-score')).toHaveTextContent('109');
    expect(screen.getByText(/Final · Sunday, April 13, 2025/)).toBeInTheDocument();
    expect(screen.getByText(/Trail Blazers win by/)).toHaveTextContent('Trail Blazers win by 28');
  });

  it('links each team to its team page', () => {
    render(<LightMode />);

    const links = screen.getAllByRole('link');
    expect(links.map(link => link.getAttribute('href'))).toEqual(['/team/14', '/team/25']);
    expect(links[0]).toHaveTextContent('Los Angeles Lakers');
    expect(links[1]).toHaveTextContent('Portland Trail Blazers');
  });

  it('only shows the playoffs badge for postseason games', () => {
    const { unmount } = render(<LightMode />);
    expect(screen.queryByText('Playoffs')).not.toBeInTheDocument();
    unmount();

    render(<Playoffs />);
    expect(screen.getByText('Playoffs')).toBeInTheDocument();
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
