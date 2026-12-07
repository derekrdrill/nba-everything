import { COMPARISON_STATS, THEME_TOKENS } from '@/helpers';
import { mockTeams } from '@/app/_mocks';
import { mockPlayerStats } from '@/app/team/[teamId]/mocks';
import { mockGame, mockGameSides } from '@/app/game/[gameId]/mocks';
import {
  findStatLeader,
  formatComparisonValue,
  getGameInfo,
  getGameSides,
  getGameTitle,
  getStatEdge,
  playerIdsFromRoster,
  playerSeasonHref,
  splitBoxScoreRows,
} from '@/app/game/[gameId]/helpers';

const statByKey = (key: string) => COMPARISON_STATS.find(stat => stat.key === key)!;

describe('game helpers', () => {
  describe('getGameInfo', () => {
    it('reads the game metadata from the first box score row', () => {
      expect(getGameInfo(mockGame)).toMatchObject({
        home_team_id: 25,
        visitor_team_id: 14,
        season: 2024,
      });
    });

    it('returns undefined without a game or box score', () => {
      expect(getGameInfo(undefined)).toBeUndefined();
      expect(
        getGameInfo({ ...mockGame, homeTeam: { ...mockGame.homeTeam, boxScoreData: [] } }),
      ).toBeUndefined();
    });
  });

  describe('getGameSides', () => {
    it('pairs each side with its team record, totals and winner flag', () => {
      const { away, home } = getGameSides({
        background: THEME_TOKENS.light.surface,
        game: mockGame,
        teams: mockTeams,
      });

      expect(away).toMatchObject({ label: 'Away', isWinner: false, team: { id: 14 } });
      expect(home).toMatchObject({ label: 'Home', isWinner: true, team: { id: 25 } });
      expect(away.totals).toMatchObject({ pts: 51, fgm: 18, fga: 50 });
      expect(home.rows[0].player).toBe('Dalano Banton');
      expect(home.rows[0].playerId).toBe(25023);
      expect(away.rows[2].playerId).toBe(14027);
    });

    it('still builds sides before the teams list has loaded', () => {
      const { away, home } = getGameSides({
        background: THEME_TOKENS.dark.surface,
        game: mockGame,
      });

      expect(away.team).toBeUndefined();
      expect(home.team).toBeUndefined();
      expect(away.color).toHaveLength(3);
    });
  });

  describe('getStatEdge', () => {
    it('favours the higher value for most stats', () => {
      expect(getStatEdge(statByKey('reb'), 21, 28)).toBe('home');
      expect(getStatEdge(statByKey('reb'), 30, 28)).toBe('away');
    });

    it('favours the lower value when fewer is better', () => {
      expect(getStatEdge(statByKey('to'), 8, 6)).toBe('home');
    });

    it('reports ties', () => {
      expect(getStatEdge(statByKey('stl'), 4, 4)).toBe('tie');
    });
  });

  describe('formatComparisonValue', () => {
    it('formats percentages to one decimal and counts as-is', () => {
      expect(formatComparisonValue(0.4375, 'pct')).toBe('43.8%');
      expect(formatComparisonValue(27, 'count')).toBe('27');
    });
  });

  describe('splitBoxScoreRows', () => {
    it('separates players who logged minutes from those who did not play', () => {
      const { didNotPlay, played } = splitBoxScoreRows(mockGameSides.away.rows);

      expect(played.map(row => row.player)).toEqual([
        'Shake Milton',
        'Bronny James',
        'Dalton Knecht',
        'Christian Koloko',
      ]);
      expect(didNotPlay).toEqual(['Rui Hachimura', 'LeBron James']);
    });
  });

  describe('findStatLeader', () => {
    it('finds the leader for a stat type', () => {
      expect(findStatLeader(mockGameSides.home, 'reb')?.player.last_name).toBe('Clingan');
    });

    it('returns undefined for a missing stat type', () => {
      expect(findStatLeader(mockGameSides.home, 'fouls')).toBeUndefined();
    });
  });

  describe('getGameTitle', () => {
    it('lists the away team first', () => {
      expect(getGameTitle(mockGame)).toBe('LAL 81, POR 109 · NBA Everything');
    });
  });

  describe('playerSeasonHref', () => {
    it('keeps the season on the player page', () => {
      expect(playerSeasonHref(237, 2024)).toBe('/player/237?season=2024');
      expect(playerSeasonHref(237)).toBe('/player/237');
    });
  });

  describe('playerIdsFromRoster', () => {
    it('maps display names to player ids', () => {
      expect(playerIdsFromRoster(mockPlayerStats)).toMatchObject({
        'LeBron James': 1,
        'Austin Reaves': 2,
      });
    });
  });
});
