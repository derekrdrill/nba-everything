import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameSkeleton/NBAEverythingGameSkeleton.stories';

const { DarkMode, LightMode, TeamMode } = composeStories(stories);

describe('NBAEverythingGameSkeleton', () => {
  it('announces that the game is loading', () => {
    render(<LightMode />);

    expect(screen.getByRole('status', { name: 'Loading game' })).toHaveAttribute(
      'aria-busy',
      'true',
    );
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
