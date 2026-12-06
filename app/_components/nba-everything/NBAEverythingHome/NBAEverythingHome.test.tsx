import { composeStories } from '@storybook/react';
import { render, screen, within } from '@testing-library/react';

import * as stories from '@/components/nba-everything/NBAEverythingHome/NBAEverythingHome.stories';

const { DarkMode, LightMode, Loading, RecentlyViewed, TeamMode } = composeStories(stories);

describe('NBAEverythingHome', () => {
  it('groups teams by conference and division', () => {
    render(<LightMode />);

    const east = screen.getByRole('heading', { name: 'Eastern Conference' }).parentElement!;
    const west = screen.getByRole('heading', { name: 'Western Conference' }).parentElement!;

    expect(within(east).getByRole('heading', { name: 'Atlantic' })).toBeInTheDocument();
    expect(within(east).getByRole('link', { name: /Celtics/ })).toHaveAttribute('href', '/team/2');
    expect(
      within(west)
        .getAllByRole('heading', { level: 3 })
        .map(h => h.textContent),
    ).toEqual(['Northwest', 'Pacific']);
  });

  it('hides recently viewed teams until there are some', () => {
    render(<LightMode />);

    expect(screen.queryByRole('heading', { name: 'Recently viewed' })).not.toBeInTheDocument();
  });

  it('lists recently viewed teams, most recent first', () => {
    render(<RecentlyViewed />);

    const recent = screen.getByRole('heading', { name: 'Recently viewed' }).parentElement!;
    expect(
      within(recent)
        .getAllByRole('link')
        .map(link => link.getAttribute('href')),
    ).toEqual(['/team/2', '/team/14']);
  });

  it('shows placeholders while teams load', () => {
    render(<Loading />);

    expect(screen.getByRole('heading', { name: 'Eastern Conference' })).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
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
