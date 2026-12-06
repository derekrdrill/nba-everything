import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/game/[gameId]/components/NBAEverythingGameComparison/components/NBAEverythingGameComparisonRow/components/NBAEverythingGameComparisonRowBar/NBAEverythingGameComparisonRowBar.stories';

const { Empty, Leading, Trailing } = composeStories(stories);

describe('NBAEverythingGameComparisonRowBar', () => {
  it('fills to its share at full opacity when leading', () => {
    render(<Leading />);

    expect(screen.getByTestId('comparison-bar-right')).toHaveStyle({ width: '100%', opacity: '1' });
  });

  it('dims the trailing side', () => {
    render(<Trailing />);

    expect(screen.getByTestId('comparison-bar-left')).toHaveStyle({ width: '60%', opacity: '0.4' });
  });

  it('keeps a sliver visible when the value is zero', () => {
    render(<Empty />);

    expect(screen.getByTestId('comparison-bar-left')).toHaveStyle({ width: '2%' });
  });
});
