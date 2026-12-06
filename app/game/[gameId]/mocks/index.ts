import { QueryKey } from '@tanstack/react-query';

import { THEME_TOKENS } from '@/helpers';
import {
  NBAGame,
  NBAGameBoxScore,
  NBAGameDetail,
  NBAGameStat,
  NBAGameStats,
  NBATeam,
} from '@/types';
import { mockLakers, mockTeams, mockTrailBlazers } from '@/app/_mocks';
import { getGameSides } from '@/app/game/[gameId]/helpers';

const HEADSHOT_URL =
  'https://s3-us-west-2.amazonaws.com/static.fantasydata.com/usa-today/headshots/nba';

const mockGameId = 15908930;

const mockGameInfo: NBAGame = {
  id: mockGameId,
  date: '2025-04-13',
  datetime: '2025-04-13T19:30:00.000Z',
  home_team_id: mockTrailBlazers.id,
  home_team_score: 109,
  period: 4,
  postseason: false,
  season: 2024,
  status: 'Final',
  time: 'Final',
  visitor_team_id: mockLakers.id,
  visitor_team_score: 81,
  pagination: { perPage: 0, totalGames: 0, nextCursor: 0 },
};

type BoxLine = [
  player: string,
  min: number,
  pts: number,
  oreb: number,
  dreb: number,
  ast: number,
  stl: number,
  blk: number,
  turnover: number,
  pf: number,
  fg: [number, number],
  fg3: [number, number],
  ft: [number, number],
];

const toBoxScore = (team: NBATeam, lines: BoxLine[]): NBAGameBoxScore[] =>
  lines.map(([player, min, pts, oreb, dreb, ast, stl, blk, turnover, pf, fg, fg3, ft], index) => ({
    id: team.id * 100 + index,
    player,
    min,
    pts,
    oreb,
    dreb,
    reb: oreb + dreb,
    ast,
    stl,
    blk,
    turnover,
    pf,
    fgm: fg[0],
    fga: fg[1],
    fg_pct: fg[1] ? (fg[0] / fg[1]).toFixed(3) : 'N/A',
    fg3m: fg3[0],
    fg3a: fg3[1],
    fg3_pct: fg3[1] ? (fg3[0] / fg3[1]).toFixed(3) : 'N/A',
    ftm: ft[0],
    fta: ft[1],
    ft_pct: ft[1] ? ft[0] / ft[1] : 0,
    team,
    game: mockGameInfo,
  }));

const toLeader = (
  type: string,
  total: number,
  team: NBATeam,
  [first_name, last_name, position, headShot]: [string, string, string, string?],
): NBAGameStat => ({
  type,
  total,
  player: {
    id: team.id * 1000 + total,
    first_name,
    last_name,
    proper_last_name: last_name,
    position,
    head_shot: headShot ? `${HEADSHOT_URL}/${headShot}` : '',
    height: '',
    weight: '',
    jersey_number: '',
    college: '',
    country: '',
    draft_year: 0,
    draft_round: 0,
    draft_number: 0,
    team_id: team.id,
  },
});

const KNECHT: [string, string, string, string] = [
  'Dalton',
  'Knecht',
  'F',
  'dalton-knecht-20003194-846f4b3f.png',
];
const BRONNY: [string, string, string] = ['Bronny', 'James', 'G'];
const BANTON: [string, string, string, string] = [
  'Dalano',
  'Banton',
  'G',
  'dalano-banton-20002712-507b873d.png',
];
const CLINGAN: [string, string, string, string] = [
  'Donovan',
  'Clingan',
  'C',
  'donovan-clingan-20003190-f6b54f8e.png',
];

const mockLakersStats: NBAGameStats = {
  abbrName: mockLakers.abbreviation,
  fullName: mockLakers.full_name,
  locale: 'vistor',
  logo: mockLakers.logo,
  score: 81,
  boxScoreDataShort: [],
  boxScoreData: toBoxScore(mockLakers, [
    ['Milton, Shake', 43, 16, 0, 2, 3, 1, 1, 3, 2, [5, 15], [2, 8], [4, 4]],
    ['James, Bronny', 38, 4, 1, 2, 6, 4, 0, 3, 1, [2, 10], [0, 4], [0, 0]],
    ['Knecht, Dalton', 37, 27, 2, 6, 0, 0, 2, 2, 3, [9, 21], [5, 12], [4, 4]],
    ['Koloko, Christian', 20, 4, 3, 5, 0, 1, 5, 0, 2, [2, 4], [0, 0], [0, 2]],
    ['Hachimura, Rui', 0, 0, 0, 0, 0, 0, 0, 0, 0, [0, 0], [0, 0], [0, 0]],
    ['James, LeBron', 0, 0, 0, 0, 0, 0, 0, 0, 0, [0, 0], [0, 0], [0, 0]],
  ]),
  statLeaders: [
    toLeader('pts', 27, mockLakers, KNECHT),
    toLeader('reb', 8, mockLakers, KNECHT),
    toLeader('ast', 6, mockLakers, BRONNY),
    toLeader('stl', 4, mockLakers, BRONNY),
    toLeader('blk', 5, mockLakers, [
      'Christian',
      'Koloko',
      'C',
      'christian-koloko-20002894-dc8ce944.png',
    ]),
    toLeader('turnover', 5, mockLakers, ['Trey', 'Jemison', 'C']),
  ],
};

const mockTrailBlazersStats: NBAGameStats = {
  abbrName: mockTrailBlazers.abbreviation,
  fullName: mockTrailBlazers.full_name,
  locale: 'home',
  logo: mockTrailBlazers.logo,
  score: 109,
  boxScoreDataShort: [],
  boxScoreData: toBoxScore(mockTrailBlazers, [
    ['Banton, Dalano', 36, 23, 1, 4, 7, 1, 0, 3, 2, [8, 22], [3, 9], [4, 5]],
    ['Thybulle, Matisse', 29, 15, 1, 4, 2, 2, 1, 1, 2, [5, 11], [3, 5], [2, 2]],
    ['Clingan, Donovan', 25, 12, 4, 8, 3, 1, 2, 1, 3, [6, 10], [0, 0], [0, 1]],
    ['Camara, Toumani', 22, 14, 2, 4, 4, 0, 0, 1, 1, [5, 7], [2, 3], [2, 2]],
    ['Ayton, Deandre', 0, 0, 0, 0, 0, 0, 0, 0, 0, [0, 0], [0, 0], [0, 0]],
    ['Simons, Anfernee', 0, 0, 0, 0, 0, 0, 0, 0, 0, [0, 0], [0, 0], [0, 0]],
  ]),
  statLeaders: [
    toLeader('pts', 23, mockTrailBlazers, BANTON),
    toLeader('reb', 12, mockTrailBlazers, CLINGAN),
    toLeader('ast', 7, mockTrailBlazers, BANTON),
    toLeader('stl', 2, mockTrailBlazers, [
      'Matisse',
      'Thybulle',
      'G-F',
      'matisse-thybulle-20002288-54e58571.png',
    ]),
    toLeader('blk', 2, mockTrailBlazers, CLINGAN),
    toLeader('turnover', 3, mockTrailBlazers, BANTON),
  ],
};

const mockGameSummary: NBAGameDetail['gameSummary'] = {
  overview:
    'In a dominating performance, the Portland Trail Blazers triumphed over the Los Angeles Lakers with a final score of 109 to 81.',
  keyHighlights: [
    'The standout player for the Blazers was <strong>Dalano Banton</strong>, who led the team with <strong>23 points</strong> and <strong>7 assists</strong>.',
    '<strong>Donovan Clingan</strong> was a force inside, recording <strong>12 points</strong> and <strong>12 rebounds</strong>.',
    'For the Lakers, <strong>Dalton Knecht</strong> was the top scorer with <strong>27 points</strong>.',
  ],
  insight:
    'The Blazers effectively utilized their bench depth, while the Lakers appeared disjointed without <strong>LeBron James</strong>.',
};

const mockGame: NBAGameDetail = {
  homeTeam: mockTrailBlazersStats,
  visitorTeam: mockLakersStats,
  gameSummary: mockGameSummary,
};

const mockGameWithoutSummary: NBAGameDetail = { ...mockGame, gameSummary: undefined };

const mockGameSides = getGameSides({
  background: THEME_TOKENS.light.surface,
  game: mockGame,
  teams: mockTeams,
});

const mockDarkGameSides = getGameSides({
  background: THEME_TOKENS.dark.surface,
  game: mockGame,
  teams: mockTeams,
});

/** `useGame` cache entry for the Storybook `queryClient.data` parameter. */
const mockGameQueryKey: QueryKey = ['game', mockGameId];

export {
  mockDarkGameSides,
  mockGame,
  mockGameId,
  mockGameInfo,
  mockGameQueryKey,
  mockGameSides,
  mockGameSummary,
  mockGameWithoutSummary,
};
