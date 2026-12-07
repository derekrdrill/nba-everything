import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameBoxScore/components/NBAEverythingGameBoxScoreTeam/NBAEverythingGameBoxScoreTeam.stories';

const { Basic, EveryonePlayed, Full } = composeStories(stories);

describe('NBAEverythingGameBoxScoreTeam', () => {
  it('shows the team name with its shooting totals', () => {
    render(<Basic />);

    expect(screen.getByText('Los Angeles Lakers')).toBeInTheDocument();
    expect(screen.getByText('18-50 FG · 7-24 3PT · 8-10 FT')).toBeInTheDocument();
  });

  it('lists players who logged minutes in the grid, most minutes first', async () => {
    render(<Basic />);

    const players = await screen.findAllByRole('gridcell', { name: /Milton|James|Knecht|Koloko/ });
    expect(players.map(cell => cell.textContent)).toEqual([
      'Shake Milton',
      'Bronny James',
      'Dalton Knecht',
      'Christian Koloko',
    ]);
    expect(screen.getByRole('link', { name: 'Dalton Knecht' })).toHaveAttribute(
      'href',
      '/player/14027?season=2024',
    );
  });

  it('moves players who did not play out of the grid', async () => {
    render(<Basic />);

    expect(screen.getByText(/Did not play/).parentElement).toHaveTextContent(
      'Did not play · Rui Hachimura, LeBron James',
    );
    await screen.findAllByRole('gridcell', { name: 'Shake Milton' });
    expect(screen.queryByRole('gridcell', { name: 'LeBron James' })).not.toBeInTheDocument();
  });

  it('omits the did-not-play line when everyone played', () => {
    render(<EveryonePlayed />);

    expect(screen.queryByText(/Did not play/)).not.toBeInTheDocument();
  });

  it('adds shooting splits and fouls in the full view', async () => {
    render(<Full />);

    expect(await screen.findByRole('columnheader', { name: 'PF' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'OREB' })).toBeInTheDocument();
  });
});
