import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameStory/NBAEverythingGameStory.stories';

const { DarkMode, LightMode, OverviewOnly, TeamMode } = composeStories(stories);

describe('NBAEverythingGameStory', () => {
  it('renders the overview, highlights and insight as an AI recap', () => {
    render(<LightMode />);

    expect(screen.getByRole('heading', { name: 'Game Story' })).toBeInTheDocument();
    expect(screen.getByText('AI recap')).toBeInTheDocument();
    expect(screen.getByText(/In a dominating performance/)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText(/bench depth/)).toBeInTheDocument();
  });

  it('keeps the markup emphasis from the summary', () => {
    render(<LightMode />);

    expect(screen.getByText('23 points').tagName).toBe('STRONG');
  });

  it('omits the highlights and insight when the summary has none', () => {
    render(<OverviewOnly />);

    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    expect(screen.queryByText(/bench depth/)).not.toBeInTheDocument();
  });

  it.each([
    ['light', LightMode],
    ['dark', DarkMode],
    ['team', TeamMode],
  ])('applies the %s theme', (theme, Story) => {
    render(<Story />);

    expect(document.documentElement).toHaveAttribute('data-theme', theme);
  });
});
