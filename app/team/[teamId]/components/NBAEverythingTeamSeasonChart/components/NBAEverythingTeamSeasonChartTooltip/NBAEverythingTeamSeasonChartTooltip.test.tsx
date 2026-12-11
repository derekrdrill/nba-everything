import { composeStories } from '@storybook/react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { mockHomeWin } from '@/app/team/[teamId]/mocks';
import * as stories from '@/app/team/[teamId]/components/NBAEverythingTeamSeasonChart/components/NBAEverythingTeamSeasonChartTooltip/NBAEverythingTeamSeasonChartTooltip.stories';

const { Inactive, Playoffs, RegularSeason } = composeStories(stories);

describe('NBAEverythingTeamSeasonChartTooltip', () => {
  it('summarises the hovered game', () => {
    render(<RegularSeason />);

    expect(screen.getByText('W')).toHaveClass('text-win');
    expect(screen.getByText('110–103')).toBeInTheDocument();
    expect(screen.getByText('POR')).toBeInTheDocument();
    expect(screen.getByText(/Tue, Oct 22 · Click for details/)).toBeInTheDocument();
  });

  it('notes playoff games', () => {
    render(<Playoffs />);

    expect(screen.getByText(/· Playoffs · Click for details/)).toBeInTheDocument();
  });

  it('renders nothing when not hovering', () => {
    render(<Inactive />);

    expect(screen.queryByText('110–103')).not.toBeInTheDocument();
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

    expect(onOpen).toHaveBeenCalledWith(mockHomeWin.id);
    expect(onChartClick).not.toHaveBeenCalled();
    expect(onChartMove).not.toHaveBeenCalled();
  });
});
