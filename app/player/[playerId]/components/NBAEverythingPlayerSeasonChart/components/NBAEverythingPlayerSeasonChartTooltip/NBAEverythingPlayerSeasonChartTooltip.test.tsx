import { composeStories } from '@storybook/react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { mockPlayerGames } from '@/app/player/[playerId]/mocks';
import * as stories from '@/app/player/[playerId]/components/NBAEverythingPlayerSeasonChart/components/NBAEverythingPlayerSeasonChartTooltip/NBAEverythingPlayerSeasonChartTooltip.stories';

const { Inactive, Playoffs, RegularSeason } = composeStories(stories);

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

  it('renders nothing when not hovering', () => {
    render(<Inactive />);

    expect(screen.queryByText('24 PTS')).not.toBeInTheDocument();
  });

  it('opens the hovered game and keeps the tap off the chart', async () => {
    const onOpen = jest.fn();
    const onChartClick = jest.fn();
    const onChartMove = jest.fn();
    render(
      <div onClick={onChartClick} onMouseMove={onChartMove} onTouchMove={onChartMove}>
        <RegularSeason onOpen={onOpen} />
      </div>,
    );

    const details = screen.getByRole('button', { name: /Click for details/ });
    fireEvent.mouseMove(details);
    fireEvent.touchMove(details);
    await userEvent.click(details);

    expect(onOpen).toHaveBeenCalledWith(mockPlayerGames[3].id);
    expect(onChartClick).not.toHaveBeenCalled();
    expect(onChartMove).not.toHaveBeenCalled();
  });
});
