import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/app/team/[teamId]/components/NBAEverythingTeamHero/components/NBAEverythingTeamHeroStat/NBAEverythingTeamHeroStat.stories';

const { Record } = composeStories(stories);

describe('NBAEverythingTeamHeroStat', () => {
  it('shows the label above the value', () => {
    render(<Record />);

    const label = screen.getByText('Home');
    expect(label.nextElementSibling).toHaveTextContent('4–1');
  });
});
