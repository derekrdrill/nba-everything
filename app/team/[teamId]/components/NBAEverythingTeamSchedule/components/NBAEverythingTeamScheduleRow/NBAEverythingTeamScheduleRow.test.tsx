import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/team/[teamId]/components/NBAEverythingTeamSchedule/components/NBAEverythingTeamScheduleRow/NBAEverythingTeamScheduleRow.stories';

const { AwayLoss, HomeWin, Playoffs } = composeStories(stories);

describe('NBAEverythingTeamScheduleRow', () => {
  it('links a home win to its game page', () => {
    render(<HomeWin />);

    const row = screen.getByRole('link');
    expect(row).toHaveAttribute('href', '/game/1001');
    expect(row).toHaveTextContent('Oct 22');
    expect(row).toHaveTextContent('vs');
    expect(row).toHaveTextContent('Trail Blazers');
    expect(row).toHaveTextContent('W110–103+7');
  });

  it('marks an away loss', () => {
    render(<AwayLoss />);

    expect(screen.getByRole('link')).toHaveTextContent('@');
    expect(screen.getByText('L')).toHaveClass('text-loss');
    expect(screen.getByText('-14')).toHaveClass('text-loss');
  });

  it('tags playoff games', () => {
    render(<Playoffs />);

    expect(screen.getByText('PO')).toBeInTheDocument();
  });

  it('leaves regular season games untagged', () => {
    render(<HomeWin />);

    expect(screen.queryByText('PO')).not.toBeInTheDocument();
  });
});
