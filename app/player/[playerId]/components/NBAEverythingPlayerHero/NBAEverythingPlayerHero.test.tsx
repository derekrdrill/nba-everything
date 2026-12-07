import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/player/[playerId]/components/NBAEverythingPlayerHero/NBAEverythingPlayerHero.stories';

const { DarkMode, LightMode, TeamMode, WithoutHeadshot } = composeStories(stories);

describe('NBAEverythingPlayerHero', () => {
  it('introduces the player with a headshot', () => {
    render(<LightMode />);

    expect(screen.getByRole('heading', { name: 'LeBron James' })).toBeInTheDocument();
    expect(screen.getByText(/F · #23/)).toBeInTheDocument();
    expect(screen.getByText('24.4')).toBeInTheDocument();
    expect(screen.getByText('Drafted 2003 · Round 1')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'LeBron James' })).toHaveAttribute(
      'src',
      expect.stringContaining('lebron-james'),
    );
    expect(screen.getByRole('link', { name: 'Los Angeles Lakers' })).toHaveAttribute(
      'href',
      '/team/14?season=2024',
    );
  });

  it('falls back to a placeholder when there is no headshot', () => {
    render(<WithoutHeadshot />);

    expect(screen.getByRole('img', { name: 'LeBron James' }).tagName).toBe('svg');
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
