import { composeStories } from '@storybook/react';
import { fireEvent, render, screen } from '@testing-library/react';

import * as stories from '@/app/player/[playerId]/components/NBAEverythingPlayerGameLog/NBAEverythingPlayerGameLog.stories';

const { DarkMode, Empty, LightMode, Loading, TeamMode } = composeStories(stories);

const gameIds = () =>
  screen.getAllByRole('link').map(link => link.getAttribute('href')?.replace('/game/', ''));

describe('NBAEverythingPlayerGameLog', () => {
  it('lists games in the order the API returns, newest first', () => {
    render(<LightMode />);

    expect(screen.getByText('5 games')).toBeInTheDocument();
    expect(gameIds()).toEqual(['1012', '1011', '1010', '1002', '1001']);
  });

  it('explains when there are no games', () => {
    render(<Empty />);

    expect(screen.getByText('No games this season.')).toBeInTheDocument();
  });

  it('filters to playoff games', () => {
    render(<LightMode />);

    fireEvent.click(screen.getByRole('radio', { name: 'Playoffs' }));

    expect(gameIds()).toEqual(['1012', '1011']);
  });

  it('shows placeholders instead of games while loading', () => {
    render(<Loading />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByText('No games this season.')).not.toBeInTheDocument();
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
