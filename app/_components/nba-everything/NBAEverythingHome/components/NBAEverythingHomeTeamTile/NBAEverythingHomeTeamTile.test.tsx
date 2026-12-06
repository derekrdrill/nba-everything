import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/components/nba-everything/NBAEverythingHome/components/NBAEverythingHomeTeamTile/NBAEverythingHomeTeamTile.stories';

const { Lakers, LongName } = composeStories(stories);

describe('NBAEverythingHomeTeamTile', () => {
  it('links to the team page with its city and name', () => {
    render(<Lakers />);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/team/14');
    expect(link).toHaveTextContent('Los Angeles');
    expect(link).toHaveTextContent('Lakers');
  });

  it('uses the team primary colour for the hover accent', () => {
    render(<LongName />);

    expect(screen.getByRole('link').style.getPropertyValue('--team')).toBe('#000000');
  });
});
