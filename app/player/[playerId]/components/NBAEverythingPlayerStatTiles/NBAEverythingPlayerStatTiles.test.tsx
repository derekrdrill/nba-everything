import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/player/[playerId]/components/NBAEverythingPlayerStatTiles/NBAEverythingPlayerStatTiles.stories';

const { DarkMode, DidNotPlay, LightMode, Loading, TeamMode } = composeStories(stories);

const tile = (label: string) => screen.getByText(label).closest('[title]');

describe('NBAEverythingPlayerStatTiles', () => {
  it('shows per-game averages', () => {
    render(<LightMode />);

    expect(tile('Points')).toHaveTextContent('24.4');
    expect(tile('Rebounds')).toHaveTextContent('7.8');
    expect(tile('Assists')).toHaveTextContent('8.2');
    expect(tile('Steals')).toHaveTextContent('1.1');
    expect(tile('Blocks')).toHaveTextContent('0.6');
    expect(tile('Turnovers')).toHaveTextContent('3.4');
  });

  it('shows the last-ten scoring trend against the season average', () => {
    render(<LightMode />);

    expect(tile('Points')).toHaveTextContent('L10 +1.6');
  });

  it('shows DNP when the player has no finished regular-season minutes', () => {
    render(<DidNotPlay />);

    expect(tile('Points')).toHaveTextContent('DNP');
    expect(tile('Assists')).toHaveTextContent('DNP');
  });

  it('shows no tiles while the season loads', () => {
    render(<Loading />);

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
