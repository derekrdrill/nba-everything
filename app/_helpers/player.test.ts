import { getPlayerSeasonSummary } from '@/helpers';
import { mockPlayerGames } from '@/app/player/[playerId]/mocks';

describe('getPlayerSeasonSummary', () => {
  const summary = getPlayerSeasonSummary(mockPlayerGames);

  it('walks games oldest first for charts', () => {
    expect(summary.chronological.map(game => game.id)).toEqual([1001, 1002, 1010, 1011, 1012]);
  });

  it('counts games with minutes and ignores unfinished results in form', () => {
    expect(summary.gamesPlayed).toBe(5);
    expect(summary.completed).toHaveLength(4);
    expect(summary.lastTenRecord).toEqual({ wins: 2, losses: 2 });
    expect(summary.streak).toEqual({ type: 'L', count: 1 });
  });
});
