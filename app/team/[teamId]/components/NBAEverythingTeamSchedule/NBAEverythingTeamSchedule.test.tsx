import { composeStories } from '@storybook/react';
import { fireEvent, render, screen } from '@testing-library/react';

import * as stories from '@/app/team/[teamId]/components/NBAEverythingTeamSchedule/NBAEverythingTeamSchedule.stories';

const { DarkMode, LightMode, Loading, NoGames, TeamMode } = composeStories(stories);

const gameIds = () =>
  screen.getAllByRole('link').map(link => link.getAttribute('href')?.replace('/game/', ''));

describe('NBAEverythingTeamSchedule', () => {
  it('lists completed games, most recent first', () => {
    render(<LightMode />);

    expect(screen.getByText('12 games played')).toBeInTheDocument();
    expect(gameIds()).toHaveLength(12);
    expect(gameIds()[0]).toBe('1012');
    expect(gameIds()[11]).toBe('1001');
  });

  it.each([
    ['Home', 7],
    ['Away', 5],
    ['Wins', 7],
    ['Losses', 5],
  ])('filters to %s games', (filter, count) => {
    render(<LightMode />);

    fireEvent.click(screen.getByRole('radio', { name: filter }));

    expect(screen.getByRole('radio', { name: filter })).toBeChecked();
    expect(gameIds()).toHaveLength(count);
  });

  it('explains when no games match', () => {
    render(<NoGames />);

    expect(screen.getByText('No games match this filter.')).toBeInTheDocument();
  });

  it('shows placeholders instead of games while loading', () => {
    render(<Loading />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByText('No games match this filter.')).not.toBeInTheDocument();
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
