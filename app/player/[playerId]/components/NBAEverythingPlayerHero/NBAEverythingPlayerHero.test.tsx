import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/player/[playerId]/components/NBAEverythingPlayerHero/NBAEverythingPlayerHero.stories';

const { DarkMode, LightMode, Loading, TeamMode, WithoutHeadshot } = composeStories(stories);

const statValue = (label: string) => screen.getByText(label).nextElementSibling;

describe('NBAEverythingPlayerHero', () => {
  it('introduces the player with a headshot', () => {
    render(<LightMode />);

    expect(screen.getByRole('heading', { name: 'LeBron James' })).toBeInTheDocument();
    expect(screen.getByText(/F · #23/)).toBeInTheDocument();
    expect(statValue('Points')).toHaveTextContent('24.4');
    expect(statValue('Games')).toHaveTextContent('5');
    expect(statValue('Streak')).toHaveTextContent('L1');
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

  it('shows the last ten results, oldest first', () => {
    render(<LightMode />);

    const lastTen = screen.getByText(
      (_, element) => element?.textContent === 'Last 4 · 2–2',
    ).nextElementSibling!;
    expect(lastTen).toHaveTextContent('WLWL');
  });

  it('hides the season stats while the season loads', () => {
    render(<Loading />);

    expect(screen.queryByText('Points')).not.toBeInTheDocument();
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
