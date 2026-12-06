import { composeStories } from '@storybook/react';
import { fireEvent, render, screen } from '@testing-library/react';

import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameError/NBAEverythingGameError.stories';

const { DarkMode, LightMode, TeamMode } = composeStories(stories);

describe('NBAEverythingGameError', () => {
  it('explains the game could not load and links back', () => {
    render(<LightMode />);

    expect(screen.getByRole('heading', { name: 'Game unavailable' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go back' })).toHaveAttribute('href', '/team/14');
  });

  it('retries when asked', () => {
    const onRetry = jest.fn();
    render(<LightMode onRetry={onRetry} />);

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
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
