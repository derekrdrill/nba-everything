import { composeStories } from '@storybook/react';
import { fireEvent, render, screen } from '@testing-library/react';

import { mockMatchMedia } from '@/jest.utils';
import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameBoxScore/NBAEverythingGameBoxScore.stories';

const { DarkMode, LightMode, TeamMode } = composeStories(stories);

describe('NBAEverythingGameBoxScore', () => {
  describe('on narrow screens', () => {
    it('shows the away team first and switches teams with the toggle', () => {
      render(<LightMode />);

      expect(screen.getByTestId('box-score-away')).toBeInTheDocument();
      expect(screen.queryByTestId('box-score-home')).not.toBeInTheDocument();

      fireEvent.click(screen.getByRole('radio', { name: 'POR' }));

      expect(screen.getByTestId('box-score-home')).toBeInTheDocument();
      expect(screen.queryByTestId('box-score-away')).not.toBeInTheDocument();
    });

    it('switches to the full column set', () => {
      render(<LightMode />);

      expect(
        screen.queryByText('Shooting splits, rebounds by type, and fouls'),
      ).not.toBeInTheDocument();

      fireEvent.click(screen.getByRole('radio', { name: 'Full' }));

      expect(screen.getByText('Shooting splits, rebounds by type, and fouls')).toBeInTheDocument();
    });
  });

  describe('on wide screens', () => {
    beforeEach(() => mockMatchMedia(true));

    it('shows both teams side by side in the basic view without a team toggle', () => {
      render(<LightMode />);

      expect(screen.getByTestId('box-score-away')).toBeInTheDocument();
      expect(screen.getByTestId('box-score-home')).toBeInTheDocument();
      expect(screen.queryByRole('radiogroup', { name: 'Box score team' })).not.toBeInTheDocument();
    });

    it('falls back to one team at a time in the full view', () => {
      render(<LightMode />);

      fireEvent.click(screen.getByRole('radio', { name: 'Full' }));

      expect(screen.getByRole('radiogroup', { name: 'Box score team' })).toBeInTheDocument();
      expect(screen.queryByTestId('box-score-home')).not.toBeInTheDocument();
    });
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
