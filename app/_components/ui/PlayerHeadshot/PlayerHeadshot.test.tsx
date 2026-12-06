import { composeStories } from '@storybook/react';
import { render, screen } from '@testing-library/react';

import * as stories from '@/components/ui/PlayerHeadshot/PlayerHeadshot.stories';

const { WithPhoto, WithoutPhoto } = composeStories(stories);

describe('PlayerHeadshot', () => {
  it('renders the player photo when one is available', () => {
    render(<WithPhoto />);

    expect(screen.getByRole('img', { name: 'Dalton Knecht' })).toHaveAttribute(
      'src',
      expect.stringContaining('dalton-knecht'),
    );
  });

  it('falls back to a placeholder icon labelled with the player name', () => {
    render(<WithoutPhoto />);

    const placeholder = screen.getByRole('img', { name: 'Bronny James' });
    expect(placeholder.tagName).toBe('svg');
  });
});
