import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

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
});
