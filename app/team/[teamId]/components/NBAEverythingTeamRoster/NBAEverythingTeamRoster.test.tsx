import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/team/[teamId]/components/NBAEverythingTeamRoster/NBAEverythingTeamRoster.stories';

const { DarkMode, LightMode, LoadError, TeamMode } = composeStories(stories);

describe('NBAEverythingTeamRoster', () => {
  it('lists players by scoring, leaving out players who did not play', async () => {
    render(<LightMode />);

    const players = await screen.findAllByRole('gridcell', { name: /James|Reaves/ });
    expect(players.map(cell => cell.textContent)).toEqual(['LeBron James', 'Austin Reaves']);
    expect(screen.getByRole('link', { name: 'LeBron James' })).toHaveAttribute(
      'href',
      '/player/1?season=2024',
    );
  });

  it('explains when player stats fail to load', () => {
    render(<LoadError />);

    expect(screen.getByText('Player stats are unavailable right now.')).toBeInTheDocument();
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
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
