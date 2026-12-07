import { composeStories } from '@storybook/react';
import { render, screen, waitFor } from '@testing-library/react';

import { useNBAEverythingStore } from '@/store';
import * as stories from '@/app/game/[gameId]/components/NBAEverythingGame/NBAEverythingGame.stories';

const { DarkMode, LightMode, LoadError, Loading, TeamMode, WithoutGameStory } =
  composeStories(stories);

describe('NBAEverythingGame', () => {
  it('renders every section of the game page', () => {
    render(<LightMode />);

    expect(screen.getByTestId('away-score')).toHaveTextContent('81');
    expect(screen.getByTestId('home-score')).toHaveTextContent('109');
    ['Game Story', 'Team Comparison', 'Leaders', 'Box Score'].forEach(name =>
      expect(screen.getByRole('heading', { name })).toBeInTheDocument(),
    );
  });

  it('links leaders to their player season', () => {
    render(<LightMode />);

    expect(screen.getAllByRole('link', { name: /Dalton Knecht/ })[0]).toHaveAttribute(
      'href',
      '/player/14027?season=2024',
    );
  });

  it('links back to the active team for the season of the game', () => {
    render(<LightMode />);

    expect(screen.getByRole('link', { name: 'Los Angeles Lakers' })).toHaveAttribute(
      'href',
      '/team/14?season=2024',
    );
  });

  it('titles the document with the final score', async () => {
    render(<LightMode />);

    await waitFor(() => expect(document.title).toBe('LAL 81, POR 109 · NBA Everything'));
  });

  it('makes the home team active when the active team did not play', async () => {
    render(<WithoutGameStory />);

    await waitFor(() => expect(useNBAEverythingStore.getState().activeTeamId).toBe(25));
    expect(screen.getByRole('link', { name: 'Portland Trail Blazers' })).toHaveAttribute(
      'href',
      '/team/25?season=2024',
    );
  });

  it('skips the game story when there is no summary', () => {
    render(<WithoutGameStory />);

    expect(screen.queryByRole('heading', { name: 'Game Story' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Team Comparison' })).toBeInTheDocument();
  });

  it('shows the skeleton while the game loads', () => {
    render(<Loading />);

    expect(screen.getByRole('status', { name: 'Loading game' })).toBeInTheDocument();
  });

  it('shows the error state with a way back to the active team', () => {
    render(<LoadError />);

    expect(screen.getByRole('heading', { name: 'Game unavailable' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go back' })).toHaveAttribute('href', '/team/14');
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
