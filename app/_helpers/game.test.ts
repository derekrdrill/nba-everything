import { COMPARISON_STATS, getTeamTotals, toDisplayName, toGameBoxRows } from '@/helpers';
import { mockGame } from '@/app/game/[gameId]/mocks';

describe('toDisplayName', () => {
  it('turns "Last, First" into "First Last"', () => {
    expect(toDisplayName('Williams III, Robert')).toBe('Robert Williams III');
  });

  it('leaves names without a comma unchanged', () => {
    expect(toDisplayName('Nene')).toBe('Nene');
  });
});

describe('toGameBoxRows', () => {
  const rows = toGameBoxRows(mockGame.visitorTeam.boxScoreData);

  it('maps API box score rows to display rows sorted by minutes', () => {
    expect(rows.map(row => row.min)).toEqual([43, 38, 37, 20, 0, 0]);
    expect(rows[2]).toMatchObject({
      player: 'Dalton Knecht',
      playerId: undefined,
      pts: 27,
      reb: 8,
      to: 2,
      fgm: 9,
      fga: 21,
    });
  });

  it('computes shooting percentages only when there were attempts', () => {
    expect(rows[0].fgPct).toBeCloseTo(5 / 15);
    expect(rows[3].fg3Pct).toBeUndefined();
  });

  it('returns no rows without a box score', () => {
    expect(toGameBoxRows(undefined)).toEqual([]);
  });

  it('attaches a player id when a name lookup is provided', () => {
    const rows = toGameBoxRows(mockGame.visitorTeam.boxScoreData, { 'Dalton Knecht': 237 });
    expect(rows[2].playerId).toBe(237);
  });
});

describe('getTeamTotals', () => {
  it('sums counting stats and derives team shooting percentages', () => {
    const totals = getTeamTotals(toGameBoxRows(mockGame.homeTeam.boxScoreData));

    expect(totals).toMatchObject({
      pts: 64,
      reb: 28,
      oreb: 8,
      ast: 16,
      to: 6,
      fgm: 24,
      fga: 50,
      ftm: 8,
      fta: 10,
    });
    expect(totals.fgPct).toBeCloseTo(0.48);
    expect(totals.ftPct).toBeCloseTo(0.8);
  });

  it('reports zero percentages for a team without attempts', () => {
    expect(getTeamTotals([])).toMatchObject({ pts: 0, fgPct: 0, fg3Pct: 0, ftPct: 0 });
  });
});

describe('COMPARISON_STATS', () => {
  it('describes each stat with a value and optional detail from team totals', () => {
    const totals = getTeamTotals(toGameBoxRows(mockGame.homeTeam.boxScoreData));
    const fieldGoals = COMPARISON_STATS.find(stat => stat.key === 'fg')!;

    expect(fieldGoals.value(totals)).toBeCloseTo(0.48);
    expect(fieldGoals.detail?.(totals)).toBe('24-50');
    expect(COMPARISON_STATS.find(stat => stat.key === 'to')?.lowerIsBetter).toBe(true);
  });
});
