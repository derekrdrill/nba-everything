import { QueryKey } from '@tanstack/react-query';

import { mockLakers } from '@/app/_mocks';
import { mockSeason, mockSeasons } from '@/app/team/[teamId]/mocks';
import { getPlayerSeasonSummary } from '@/helpers';
import { NBAPlayer, NBAPlayerGame, NBAPlayerSeasonStats } from '@/types';

const mockPlayerId = 1;

const mockPlayerHeadshot =
  'https://s3-us-west-2.amazonaws.com/static.fantasydata.com/usa-today/headshots/nba/lebron-james.png';

const mockPlayer: NBAPlayer = {
  id: mockPlayerId,
  first_name: 'LeBron',
  last_name: 'James',
  position: 'F',
  jersey_number: '23',
  height: '6-9',
  draft_year: 2003,
  draft_round: 1,
  team_id: mockLakers.id,
  team: mockLakers,
  headshot: mockPlayerHeadshot,
};

const toPlayerGame = (
  id: number,
  date: string,
  opponent: string | null,
  win: boolean | null,
  stats: {
    min: number;
    pts: number;
    reb: number;
    ast: number;
    stl: number;
    blk: number;
    turnover: number;
  },
  scores: { teamScore: number; opponentScore: number },
  postseason = false,
): NBAPlayerGame => ({
  id,
  date,
  postseason,
  opponent,
  win,
  ...stats,
  ...scores,
});

/** Newest first. */
const mockPlayerGames: NBAPlayerGame[] = [
  toPlayerGame(
    1012,
    '2025-04-23',
    'POR',
    false,
    { min: 38, pts: 22, reb: 8, ast: 9, stl: 1, blk: 1, turnover: 4 },
    { teamScore: 99, opponentScore: 106 },
    true,
  ),
  toPlayerGame(
    1011,
    '2025-04-20',
    'POR',
    true,
    { min: 36.4, pts: 28, reb: 11, ast: 8, stl: 2, blk: 0, turnover: 3 },
    { teamScore: 112, opponentScore: 104 },
    true,
  ),
  toPlayerGame(
    1010,
    '2024-12-02',
    'BOS',
    null,
    { min: 12, pts: 8, reb: 2, ast: 1, stl: 0, blk: 0, turnover: 1 },
    { teamScore: 54, opponentScore: 61 },
  ),
  toPlayerGame(
    1002,
    '2024-10-25',
    'BOS',
    false,
    { min: 29.7, pts: 24, reb: 7, ast: 6, stl: 1, blk: 0, turnover: 2 },
    { teamScore: 98, opponentScore: 112 },
  ),
  toPlayerGame(
    1001,
    '2024-10-22',
    null,
    true,
    { min: 32, pts: 30, reb: 9, ast: 8, stl: 2, blk: 1, turnover: 3 },
    { teamScore: 110, opponentScore: 103 },
  ),
];

const mockPlayerDnpGame = toPlayerGame(
  1005,
  '2024-11-08',
  'PHX',
  true,
  { min: 0, pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, turnover: 0 },
  { teamScore: 118, opponentScore: 109 },
);

const mockPlayerSeason: NBAPlayerSeasonStats = {
  player: mockPlayer,
  headshot: mockPlayerHeadshot,
  ppg: 24.4,
  apg: 8.2,
  rpg: 7.8,
  spg: 1.1,
  bpg: 0.6,
  topg: 3.4,
  games: mockPlayerGames,
};

const mockPlayerSeasonDnp: NBAPlayerSeasonStats = {
  player: mockPlayer,
  headshot: mockPlayerHeadshot,
  ppg: 'DNP',
  apg: 'DNP',
  rpg: 'DNP',
  spg: 'DNP',
  bpg: 'DNP',
  topg: 'DNP',
  games: [],
};

const mockPlayerSummary = getPlayerSeasonSummary(mockPlayerGames);
const mockEmptyPlayerSummary = getPlayerSeasonSummary([]);

const mockSeasonsQueryData: [QueryKey, typeof mockSeasons] = [['seasons'], mockSeasons];
const mockPlayerQueryKey: QueryKey = ['player', mockPlayerId];
const mockPlayerSeasonQueryKey: QueryKey = ['playerSeason', mockPlayerId, mockSeason];

export {
  mockEmptyPlayerSummary,
  mockPlayer,
  mockPlayerDnpGame,
  mockPlayerGames,
  mockPlayerHeadshot,
  mockPlayerId,
  mockPlayerQueryKey,
  mockPlayerSeason,
  mockPlayerSeasonDnp,
  mockPlayerSeasonQueryKey,
  mockPlayerSummary,
  mockSeason,
  mockSeasonsQueryData,
};
