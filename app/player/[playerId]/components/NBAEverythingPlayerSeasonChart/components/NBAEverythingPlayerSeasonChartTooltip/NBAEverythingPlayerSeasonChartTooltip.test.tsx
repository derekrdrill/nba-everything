import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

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
});
