import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/player/[playerId]/components/NBAEverythingPlayerGameLog/components/NBAEverythingPlayerGameLogRow/NBAEverythingPlayerGameLogRow.stories';

const { DidNotPlay, Loss, NotFinal, Playoffs, Win } = composeStories(stories);

describe('NBAEverythingPlayerGameLogRow', () => {
  it('links a completed game and shows decimal minutes', () => {
    render(<Loss />);

    const row = screen.getByRole('link');
    expect(row).toHaveAttribute('href', '/game/1002');
    expect(row).toHaveTextContent('Oct 25');
    expect(row).toHaveTextContent('BOS');
    expect(row).toHaveTextContent('L');
    expect(row).toHaveTextContent('98–112');
    expect(row).toHaveTextContent('29.7');
  });

  it('omits an opponent abbreviation when the API has none', () => {
    render(<Win />);

    expect(screen.getByRole('link')).toHaveTextContent('—');
    expect(screen.getByText('W')).toHaveClass('text-win');
  });

  it('tags playoff games', () => {
    render(<Playoffs />);

    expect(screen.getByText('PO')).toBeInTheDocument();
  });

  it('omits a win-loss mark when the game is not final', () => {
    render(<NotFinal />);

    expect(screen.queryByText('W')).not.toBeInTheDocument();
    expect(screen.queryByText('L')).not.toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveTextContent('54–61');
  });

  it('shows DNP instead of a stat line for a completed game with no minutes', () => {
    render(<DidNotPlay />);

    const row = screen.getByRole('link');
    expect(screen.getByText('DNP')).toBeInTheDocument();
    expect(row).not.toHaveTextContent('MIN');
    expect(row).not.toHaveTextContent('REB');
  });
});
