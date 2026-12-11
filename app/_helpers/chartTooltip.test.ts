import { placeChartTooltip } from './chartTooltip';

describe('placeChartTooltip', () => {
  it('sits just below and to the right of the selected game', () => {
    expect(
      placeChartTooltip({ x: 40, y: 50, width: 80, height: 40, frameWidth: 300, frameHeight: 200 }),
    ).toEqual({ left: 50, top: 60 });
  });

  it('flips beside the game when the card would leave the chart', () => {
    expect(
      placeChartTooltip({
        x: 260,
        y: 160,
        width: 80,
        height: 40,
        frameWidth: 300,
        frameHeight: 200,
      }),
    ).toEqual({ left: 170, top: 110 });
  });
});
