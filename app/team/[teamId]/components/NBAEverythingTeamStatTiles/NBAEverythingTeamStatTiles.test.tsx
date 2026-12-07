import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/team/[teamId]/components/NBAEverythingTeamStatTiles/NBAEverythingTeamStatTiles.stories';

const { DarkMode, LightMode, Loading, PartialRanks, TeamMode, WithoutRanks, WithoutSeason } =
  composeStories(stories);

const tile = (label: string) => screen.getByText(label).closest('[title]');

describe('NBAEverythingTeamStatTiles', () => {
  it('shows scoring with the last-ten trend against the season average', () => {
    render(<LightMode />);

    expect(tile('Points')).toHaveTextContent('109.0');
    expect(tile('Points')).toHaveTextContent('L10 0.0');
    expect(tile('Allowed')).toHaveTextContent('106.7');
    expect(tile('Margin')).toHaveTextContent('+2.3');
    expect(tile('Margin')).toHaveTextContent('Outscoring');
  });

  it('shows per-game averages from the season data', () => {
    render(<LightMode />);

    expect(tile('Rebounds')).toHaveTextContent('44.2');
    expect(tile('Assists')).toHaveTextContent('26.4');
    expect(tile('Stocks')).toHaveTextContent('12.7');
    expect(tile('Stocks')).toHaveTextContent('7.6 STL · 5.1 BLK');
  });

  it('shows league ranks on the scoring, rebound, assist, steal and block tiles', () => {
    render(<LightMode />);

    expect(tile('Points')).toHaveTextContent('12th in the league');
    expect(tile('Rebounds')).toHaveTextContent('8th in the league');
    expect(tile('Assists')).toHaveTextContent('5th in the league');
    expect(tile('Stocks')).toHaveTextContent('4th STL in the league');
    expect(tile('Stocks')).toHaveTextContent('2nd BLK in the league');
  });

  it('skips ranks when the API returns none', () => {
    render(<WithoutRanks />);

    expect(screen.queryByText(/in the league/)).not.toBeInTheDocument();
  });

  it('skips only the ranks the API omitted', () => {
    render(<PartialRanks />);

    expect(tile('Points')).toHaveTextContent('11th in the league');
    expect(tile('Rebounds')).not.toHaveTextContent('in the league');
    expect(tile('Assists')).not.toHaveTextContent('in the league');
    expect(tile('Stocks')).not.toHaveTextContent('in the league');
  });

  it('shows no tiles while the season loads', () => {
    render(<Loading />);

    expect(screen.queryByText('Points')).not.toBeInTheDocument();
  });

  it('renders nothing without season data', () => {
    render(<WithoutSeason />);

    expect(screen.queryByText('Points')).not.toBeInTheDocument();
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
