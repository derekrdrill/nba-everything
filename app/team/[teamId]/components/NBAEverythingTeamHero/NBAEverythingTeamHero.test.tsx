import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/team/[teamId]/components/NBAEverythingTeamHero/NBAEverythingTeamHero.stories';

const { DarkMode, LightMode, Loading, NoGamesPlayed, TeamMode, WithoutRanks } =
  composeStories(stories);

const statValue = (label: string) => screen.getByText(label).nextElementSibling;

describe('NBAEverythingTeamHero', () => {
  it('introduces the team', () => {
    render(<LightMode />);

    expect(screen.getByRole('heading', { name: 'Los Angeles Lakers' })).toBeInTheDocument();
    expect(screen.getByText('Western Conference · Pacific')).toBeInTheDocument();
    expect(screen.getByText('Head coach JJ Redick')).toBeInTheDocument();
  });

  it('summarises the season record', () => {
    render(<LightMode />);

    expect(statValue('Record')).toHaveTextContent('6–4');
    expect(statValue('Streak')).toHaveTextContent('L1');
    expect(statValue('Home')).toHaveTextContent('4–1');
    expect(statValue('Away')).toHaveTextContent('2–3');
    expect(statValue('Playoffs')).toHaveTextContent('1–1');
    expect(screen.getByText('3rd in the West')).toBeInTheDocument();
  });

  it('skips conference rank when the API omits ranks', () => {
    render(<WithoutRanks />);

    expect(screen.queryByText(/in the West/)).not.toBeInTheDocument();
  });

  it('shows the last ten results, oldest first', () => {
    render(<LightMode />);

    const lastTen = screen.getByText(
      (_, element) => element?.textContent === 'Last 10 · 6–4',
    ).nextElementSibling!;
    expect(lastTen).toHaveTextContent('WLWWLWWLWL');
    expect(lastTen.lastElementChild).toHaveAttribute('title', 'L 99-106 vs POR');
  });

  it('links to tickets for the home arena', () => {
    render(<LightMode />);

    expect(screen.getByText('Crypto.com Arena')).toBeInTheDocument();
    expect(screen.getByText('Los Angeles, CA · 18,997 seats')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Tickets' })).toHaveAttribute(
      'href',
      'https://www.stubhub.com/los-angeles-lakers-tickets',
    );
  });

  it('hides the season stats while the season loads', () => {
    render(<Loading />);

    expect(screen.queryByText('Record')).not.toBeInTheDocument();
  });

  it('shows an empty record before any games are played', () => {
    render(<NoGamesPlayed />);

    expect(statValue('Record')).toHaveTextContent('0–0');
    expect(screen.queryByText('Streak')).not.toBeInTheDocument();
    expect(screen.queryByText('Playoffs')).not.toBeInTheDocument();
    expect(screen.queryByText(/^Last/)).not.toBeInTheDocument();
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
