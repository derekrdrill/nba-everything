import { composeStories } from '@storybook/react';
import { render, screen, waitFor } from '@testing-library/react';

import { useNBAEverythingStore } from '@/store';
import * as stories from '@/app/player/[playerId]/components/NBAEverythingPlayer/NBAEverythingPlayer.stories';

const {
  DarkMode,
  DidNotPlay,
  LatestSeason,
  LightMode,
  Loading,
  NotFound,
  SeasonError,
  TeamMode,
  WithoutHeadshot,
} = composeStories(stories);

describe('NBAEverythingPlayer', () => {
  it('renders the player season view', () => {
    render(<LightMode />);

    expect(screen.getByRole('heading', { name: 'LeBron James' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Scoring' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Game Log' })).toBeInTheDocument();
    expect(
      screen.getAllByRole('link').find(link => link.getAttribute('href') === '/game/1012'),
    ).toBeInTheDocument();
  });

  it('makes the player team active and titles the document', async () => {
    render(<LightMode />);

    await waitFor(() => expect(document.title).toBe('LeBron James · NBA Everything'));
    expect(useNBAEverythingStore.getState().activeTeamId).toBe(14);
  });

  it('defaults to the latest season', () => {
    render(<LatestSeason />);

    expect(screen.getByRole('button', { name: '2024-25' })).toBeInTheDocument();
  });

  it('shows placeholders while the player loads', () => {
    render(<Loading />);

    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('explains when the player does not exist', () => {
    render(<NotFound />);

    expect(screen.getByRole('heading', { name: 'Player not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse all teams' })).toHaveAttribute('href', '/');
  });

  it('offers a retry when the season fails to load', () => {
    render(<SeasonError />);

    expect(screen.getByText('We couldn’t load this season.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Game Log' })).not.toBeInTheDocument();
  });

  it('shows DNP averages when the player did not play', () => {
    render(<DidNotPlay />);

    expect(screen.getByText('Rebounds').closest('[title]')).toHaveTextContent('DNP');
    expect(screen.getAllByText('No games this season.').length).toBeGreaterThan(0);
  });

  it('shows a placeholder when the player has no headshot', () => {
    render(<WithoutHeadshot />);

    expect(screen.getByRole('img', { name: 'LeBron James' }).tagName).toBe('svg');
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
