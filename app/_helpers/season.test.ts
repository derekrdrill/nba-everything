import { formatAverage, formatMinutes, formatOrdinal } from '@/helpers';

describe('formatOrdinal', () => {
  it.each([
    [1, '1st'],
    [2, '2nd'],
    [3, '3rd'],
    [4, '4th'],
    [11, '11th'],
    [12, '12th'],
    [13, '13th'],
    [21, '21st'],
    [22, '22nd'],
    [23, '23rd'],
  ])('formats %s as %s', (rank, label) => {
    expect(formatOrdinal(rank)).toBe(label);
  });
});

describe('formatAverage', () => {
  it('keeps DNP as DNP', () => {
    expect(formatAverage('DNP')).toBe('DNP');
  });

  it('formats per-game averages to one decimal', () => {
    expect(formatAverage(24.4)).toBe('24.4');
  });
});

describe('formatMinutes', () => {
  it('keeps whole minutes unpadded', () => {
    expect(formatMinutes(38)).toBe('38');
  });

  it('keeps one decimal when the API sends fractions', () => {
    expect(formatMinutes(29.7)).toBe('29.7');
  });
});
