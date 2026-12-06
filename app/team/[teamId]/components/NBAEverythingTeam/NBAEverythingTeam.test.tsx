import { composeStories } from '@storybook/react';
import { render, screen, waitFor } from '@testing-library/react';

import { useNBAEverythingStore } from '@/store';
import * as stories from '@/app/team/[teamId]/components/NBAEverythingTeam/NBAEverythingTeam.stories';

const { DarkMode, LatestSeason, LightMode, Loading, NotFound, SeasonError, TeamMode } =
  composeStories(stories);

describe('NBAEverythingTeam', () => {
  it('renders every section of the team page', () => {
    render(<LightMode />);

    expect(screen.getByRole('heading', { name: 'Los Angeles Lakers' })).toBeInTheDocument();
    expect(screen.getByText('Points')).toBeInTheDocument();
    ['Season Flow', 'Results', 'Roster'].forEach(name =>
      expect(screen.getByRole('heading', { name })).toBeInTheDocument(),
    );
  });

  it('makes the team active and titles the document', async () => {
    render(<LightMode />);

    await waitFor(() => expect(document.title).toBe('Los Angeles Lakers · NBA Everything'));
    expect(useNBAEverythingStore.getState().activeTeamId).toBe(14);
  });

  it('defaults to the latest season', () => {
    render(<LatestSeason />);

    expect(screen.getByRole('button', { name: '2024-25' })).toBeInTheDocument();
    expect(screen.getByText('12 games played')).toBeInTheDocument();
  });

  it('shows placeholders while the team loads', () => {
    render(<Loading />);

    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('explains when the team does not exist', () => {
    render(<NotFound />);

    expect(screen.getByRole('heading', { name: 'Team not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse all teams' })).toHaveAttribute('href', '/');
  });

  it('offers a retry when the season fails to load', () => {
    render(<SeasonError />);

    expect(screen.getByText('We couldn’t load this season.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Season Flow' })).not.toBeInTheDocument();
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
