import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import * as stories from '@/app/team/[teamId]/components/NBAEverythingTeamSeasonPicker/NBAEverythingTeamSeasonPicker.stories';

const { Default, Loading } = composeStories(stories);

describe('NBAEverythingTeamSeasonPicker', () => {
  it('shows the selected season', () => {
    render(<Default />);

    expect(screen.getByRole('button', { name: '2024-25' })).toBeEnabled();
  });

  it('reports the season the user picks', async () => {
    const onChange = jest.fn();
    render(<Default onChange={onChange} />);

    await userEvent.click(screen.getByRole('button', { name: '2024-25' }));
    await userEvent.click(await screen.findByRole('option', { name: '2023-24' }));

    expect(onChange).toHaveBeenCalledWith(2023);
  });

  it('is disabled while seasons load', () => {
    render(<Loading />);

    expect(screen.getByRole('button', { name: 'Loading…' })).toBeDisabled();
  });
});
