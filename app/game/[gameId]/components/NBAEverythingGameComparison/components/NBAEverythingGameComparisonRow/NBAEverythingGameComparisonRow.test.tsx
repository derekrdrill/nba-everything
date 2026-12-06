import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameComparison/components/NBAEverythingGameComparisonRow/NBAEverythingGameComparisonRow.stories';

const { Count, FewerIsBetter, Percentage, Tied } = composeStories(stories);

describe('NBAEverythingGameComparisonRow', () => {
  it('formats percentages with made-attempted detail', () => {
    render(<Percentage />);

    expect(screen.getByText('Field goals')).toBeInTheDocument();
    expect(screen.getByText('36.0%')).toHaveClass('text-muted');
    expect(screen.getByText('48.0%')).toHaveClass('font-bold');
    expect(screen.getByText('18-50')).toBeInTheDocument();
    expect(screen.getByText('24-50')).toBeInTheDocument();
  });

  it('highlights the team with more of a counting stat', () => {
    render(<Count />);

    expect(screen.getByText('28')).toHaveClass('font-bold');
    expect(screen.getByText('21')).toHaveClass('text-muted');
    expect(screen.getByTestId('comparison-bar-right')).toHaveStyle({ opacity: '1', width: '100%' });
    expect(screen.getByTestId('comparison-bar-left')).toHaveStyle({ opacity: '0.4' });
  });

  it('highlights the team with fewer turnovers and says so to screen readers', () => {
    render(<FewerIsBetter />);

    expect(screen.getByText('6')).toHaveClass('font-bold');
    expect(screen.getByText('8')).toHaveClass('text-muted');
    expect(screen.getByText('(fewer is better)')).toHaveClass('sr-only');
  });

  it('shows both bars at full strength when tied', () => {
    render(<Tied />);

    expect(screen.getByTestId('comparison-bar-left')).toHaveStyle({ opacity: '1' });
    expect(screen.getByTestId('comparison-bar-right')).toHaveStyle({ opacity: '1' });
  });
});
