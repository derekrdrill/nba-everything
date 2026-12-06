import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameScoreboard/components/NBAEverythingGameScoreboardTeam/NBAEverythingGameScoreboardTeam.stories';

const { AwayLoser, HomeWinner, WithoutTeamRecord } = composeStories(stories);

describe('NBAEverythingGameScoreboardTeam', () => {
  it('marks the winner and keeps its score at full strength', () => {
    render(<HomeWinner />);

    expect(screen.getByRole('img', { name: 'Winner' })).toBeInTheDocument();
    expect(screen.getByTestId('home-score')).not.toHaveClass('text-muted');
  });

  it('mutes the losing score without a winner marker', () => {
    render(<AwayLoser />);

    expect(screen.queryByRole('img', { name: 'Winner' })).not.toBeInTheDocument();
    expect(screen.getByTestId('away-score')).toHaveClass('text-muted');
  });

  it('falls back to the abbreviation and no link when the team record is unavailable', () => {
    render(<WithoutTeamRecord />);

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByText('LAL')).toBeInTheDocument();
  });
});
