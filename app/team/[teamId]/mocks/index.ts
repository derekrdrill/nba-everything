import { NBAPlayer } from '@balldontlie/sdk';
import { QueryKey } from '@tanstack/react-query';

import { mockCeltics, mockLakers, mockTrailBlazers } from '@/app/_mocks';
import { getSeasonSummary } from '@/helpers';
import { NBAGame, NBAPlayerStat, NBATeam, NBATeamStats } from '@/types';

const mockTeamId = mockLakers.id;
const mockSeason = 2024;

const mockSeasons = [
  { label: '2024-25', value: '2024' },
  { label: '2023-24', value: '2023' },
];

/** [date, opponent, isHome, lakersScore, opponentScore, isPostseason] */
type GameLine = [string, NBATeam, boolean, number, number, boolean?];

const toGame = (
  [date, opponent, isHome, teamScore, opponentScore, postseason = false]: GameLine,
  index: number,
): NBAGame => ({
  id: 1001 + index,
  date,
  datetime: `${date}T23:30:00Z`,
  home_team: isHome ? mockLakers : opponent,
  home_team_score: isHome ? teamScore : opponentScore,
  period: 4,
  postseason,
  season: mockSeason,
  status: 'Final',
  time: 'Final',
  visitor_team: isHome ? opponent : mockLakers,
  visitor_team_score: isHome ? opponentScore : teamScore,
  pagination: { perPage: 100, totalGames: 13, nextCursor: 0 },
});

/** Regular season 6–4 (home 4–1, away 2–3), playoffs 1–1, ending on a one-game losing streak. */
const games = (
  [
    ['2024-10-22', mockTrailBlazers, true, 110, 103],
    ['2024-10-25', mockCeltics, false, 98, 112],
    ['2024-10-28', mockTrailBlazers, false, 118, 100],
    ['2024-11-02', mockCeltics, true, 105, 108],
    ['2024-11-06', mockTrailBlazers, true, 121, 99],
    ['2024-11-10', mockCeltics, false, 115, 111],
    ['2024-11-15', mockTrailBlazers, false, 96, 104],
    ['2024-11-20', mockCeltics, true, 117, 109],
    ['2024-11-25', mockTrailBlazers, true, 108, 101],
    ['2024-12-01', mockCeltics, false, 102, 120],
    ['2025-04-20', mockTrailBlazers, true, 112, 104, true],
    ['2025-04-23', mockTrailBlazers, true, 99, 106, true],
  ] satisfies GameLine[]
).map(toGame);

const scheduledGame: NBAGame = {
  ...toGame(['2025-04-26', mockTrailBlazers, false, 0, 0, true], games.length),
  status: '2025-04-26T02:00:00Z',
};

const mockTeamSeason: NBATeamStats = {
  apg: 26.4,
  bpg: 5.1,
  gameData: [...games, scheduledGame],
  losses: 4,
  ppg: 109,
  rpg: 44.2,
  spg: 7.6,
  wins: 6,
  ranks: {
    conferenceRank: 3,
    ppgRank: 12,
    rpgRank: 8,
    apgRank: 5,
    spgRank: 4,
    bpgRank: 2,
  },
  pagination: { perPage: 100, totalGames: 13, nextCursor: 0 },
};

const mockTeamSeasonWithoutRanks: NBATeamStats = { ...mockTeamSeason, ranks: null };

const mockTeamSeasonPartialRanks: NBATeamStats = {
  ...mockTeamSeason,
  ranks: { conferenceRank: 1, ppgRank: 11 },
};

const mockSeasonSummary = getSeasonSummary({
  gameData: mockTeamSeason.gameData,
  teamId: mockTeamId,
});
const mockEmptySeasonSummary = getSeasonSummary({ gameData: [], teamId: mockTeamId });

const [mockHomeWin, mockAwayLoss] = [mockSeasonSummary.games[0], mockSeasonSummary.games[1]];
const mockPlayoffGame = mockSeasonSummary.games[10];

const toPlayerStat = (
  id: number,
  [first_name, last_name, position]: [string, string, string],
  ppg: number | 'DNP',
): NBAPlayerStat => {
  const value = (stat: number) => (ppg === 'DNP' ? 'DNP' : stat);
  return {
    player: { id, first_name, last_name, position } as NBAPlayer,
    min: value(30),
    pts: value(Number(ppg) * 10),
    ppg,
    apg: value(5.2),
    rpg: value(7.1),
    orpg: value(1.4),
    drpg: value(5.7),
    spg: value(1.1),
    bpg: value(0.6),
    topg: value(2.4),
    fgm: value(8.4),
    fga: value(17.2),
    fgPct: value(0.488),
    fg3m: value(2.1),
    fg3a: value(5.9),
    fg3Pct: value(0.356),
    ftm: value(4.3),
    fta: value(5.4),
    ftPct: value(0.796),
    effectiveFgPct: value(0.549),
    trueFgPct: value(0.591),
    usgRate: value(0.281),
  };
};

const mockPlayerStats: NBAPlayerStat[] = [
  toPlayerStat(1, ['LeBron', 'James', 'F'], 24.4),
  toPlayerStat(2, ['Austin', 'Reaves', 'G'], 20.2),
  toPlayerStat(3, ['Bronny', 'James', 'G'], 'DNP'),
];

const mockSeasonsQueryData: [QueryKey, typeof mockSeasons] = [['seasons'], mockSeasons];
const mockTeamSeasonQueryKey: QueryKey = ['teamSeason', mockTeamId, mockSeason];
const mockPlayerStatsQueryKey: QueryKey = ['playerSeasonStats', mockTeamId, mockSeason];

export {
  mockAwayLoss,
  mockEmptySeasonSummary,
  mockHomeWin,
  mockPlayerStats,
  mockPlayerStatsQueryKey,
  mockPlayoffGame,
  mockSeason,
  mockSeasonSummary,
  mockSeasons,
  mockSeasonsQueryData,
  mockTeamId,
  mockTeamSeason,
  mockTeamSeasonPartialRanks,
  mockTeamSeasonQueryKey,
  mockTeamSeasonWithoutRanks,
};
