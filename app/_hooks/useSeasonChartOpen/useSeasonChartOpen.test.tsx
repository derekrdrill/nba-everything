import { fireEvent, render, screen } from '@testing-library/react';

import useSeasonChartOpen from './useSeasonChartOpen';

function Chart({ onOpen }: { onOpen: (gameId: number) => void }) {
  const { containerRef, showGame } = useSeasonChartOpen(onOpen);

  return (
    <div ref={containerRef}>
      <button type='button' onClick={() => showGame(10)}>
        Show game
      </button>
      <div
        data-testid='surface'
        onClick={() => onOpen(-1)}
        onMouseMove={() => showGame(99)}
        onTouchMove={() => showGame(99)}
      />
    </div>
  );
}

describe('useSeasonChartOpen', () => {
  it('opens the game already on screen and does not retarget a tap', () => {
    const onOpen = jest.fn();
    render(<Chart onOpen={onOpen} />);
    fireEvent.click(screen.getByRole('button', { name: 'Show game' }));
    onOpen.mockClear();

    const surface = screen.getByTestId('surface');
    fireEvent.pointerDown(surface, { clientX: 20, clientY: 20 });
    fireEvent.pointerUp(surface, { clientX: 20, clientY: 20 });
    fireEvent.click(surface);

    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onOpen).toHaveBeenCalledWith(10);
  });

  it('ignores a nudge so the card does not jump to the bar underneath', () => {
    const onOpen = jest.fn();
    render(<Chart onOpen={onOpen} />);
    fireEvent.click(screen.getByRole('button', { name: 'Show game' }));
    onOpen.mockClear();

    const surface = screen.getByTestId('surface');
    fireEvent.pointerDown(surface, { clientX: 0, clientY: 0 });
    fireEvent.mouseMove(surface, { clientX: 4, clientY: 2 });
    fireEvent.pointerUp(surface, { clientX: 4, clientY: 2 });

    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onOpen).toHaveBeenCalledWith(10);
  });

  it('follows a slide, ignores the lift, and opens the slid-to game on the next tap', () => {
    const onOpen = jest.fn();
    render(<Chart onOpen={onOpen} />);
    fireEvent.click(screen.getByRole('button', { name: 'Show game' }));
    onOpen.mockClear();

    const surface = screen.getByTestId('surface');
    fireEvent.pointerDown(surface, { clientX: 0, clientY: 0 });
    fireEvent.mouseMove(surface, { clientX: 40, clientY: 0 });
    fireEvent.pointerUp(surface, { clientX: 40, clientY: 0 });
    fireEvent.mouseMove(surface, { clientX: 80, clientY: 0 });
    fireEvent.click(surface);

    expect(onOpen).not.toHaveBeenCalled();

    fireEvent.pointerDown(surface, { clientX: 40, clientY: 0 });
    fireEvent.pointerUp(surface, { clientX: 40, clientY: 0 });

    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onOpen).toHaveBeenCalledWith(99);
  });
});
