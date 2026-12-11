import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { mockPlayerGames } from '@/app/player/[playerId]/mocks';
import * as stories from '@/app/player/[playerId]/components/NBAEverythingPlayerSeasonChart/components/NBAEverythingPlayerSeasonChartTooltip/NBAEverythingPlayerSeasonChartTooltip.stories';

const { DidNotPlay, Inactive, Playoffs, RegularSeason } = composeStories(stories);

describe('NBAEverythingPlayerSeasonChartTooltip', () => {
  it('summarises the hovered game', () => {
    render(<RegularSeason />);

    expect(screen.getByText('L')).toHaveClass('text-loss');
    expect(screen.getByText('24 PTS')).toBeInTheDocument();
    expect(screen.getByText('BOS')).toBeInTheDocument();
    expect(screen.getByText(/Oct 25 · Click for details/)).toBeInTheDocument();
  });

  it('notes playoff games', () => {
    render(<Playoffs />);

    expect(screen.getByText(/· Playoffs · Click for details/)).toBeInTheDocument();
  });

  it('shows DNP instead of points when the player did not play', () => {
    render(<DidNotPlay />);

    expect(screen.getByText('DNP')).toBeInTheDocument();
    expect(screen.queryByText('0 PTS')).not.toBeInTheDocument();
  });

  it('renders nothing when not hovering', () => {
    render(<Inactive />);

    expect(screen.queryByText('24 PTS')).not.toBeInTheDocument();
  });

  it('opens the game shown on the card', async () => {
    const onOpen = jest.fn();
    render(
      <div data-chart-frame=''>
        <RegularSeason coordinate={{ x: 20, y: 30 }} onOpen={onOpen} />
      </div>,
    );

    await userEvent.click(screen.getByRole('button', { name: /Click for details/ }));

    expect(onOpen).toHaveBeenCalledWith(mockPlayerGames[3].id);
  });
});
