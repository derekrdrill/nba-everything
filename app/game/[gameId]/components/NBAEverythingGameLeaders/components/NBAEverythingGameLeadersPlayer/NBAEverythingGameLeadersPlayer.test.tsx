import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameLeaders/components/NBAEverythingGameLeadersPlayer/NBAEverythingGameLeadersPlayer.stories';

const { AwayWithHeadshot, AwayWithoutHeadshot, Home } = composeStories(stories);

describe('NBAEverythingGameLeadersPlayer', () => {
  it('shows the headshot, name, position and total', () => {
    render(<AwayWithHeadshot />);

    expect(screen.getByRole('img', { name: 'Dalton Knecht' })).toHaveAttribute(
      'src',
      expect.stringContaining('dalton-knecht'),
    );
    expect(screen.getByTitle('Dalton Knecht')).toHaveTextContent('Dalton Knecht');
    expect(screen.getByText('F')).toBeInTheDocument();
    expect(screen.getByText('27')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Dalton Knecht/ })).toHaveAttribute(
      'href',
      '/player/14027?season=2024',
    );
  });

  it('uses a placeholder when the player has no headshot', () => {
    render(<AwayWithoutHeadshot />);

    expect(screen.getByRole('img', { name: 'Bronny James' }).tagName).toBe('svg');
  });

  it('mirrors the layout for the home team', () => {
    render(<Home />);

    expect(screen.getByTitle('Dalano Banton').closest('.flex-row-reverse')).toBeInTheDocument();
  });
});
