import { NBAPlayerGame } from '@/types';

type PlayerRecord = { wins: number; losses: number };

type PlayerSeasonSummary = {
  chronological: NBAPlayerGame[];
  completed: NBAPlayerGame[];
  gamesPlayed: number;
  lastTen: NBAPlayerGame[];
  lastTenRecord: PlayerRecord;
  streak?: { type: 'W' | 'L'; count: number };
};

const average = (values: number[]) =>
  values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

const rolling = (values: number[], window: number) =>
  values.slice(window - 1).map((_, index) => average(values.slice(index, index + window)));

const getPlayerSeasonSummary = (games: NBAPlayerGame[] = []): PlayerSeasonSummary => {
  const chronological = [...games].reverse();
  const completed = chronological.filter(game => game.win !== null);
  const recentFirst = [...completed].reverse();
  const lastTen = recentFirst.slice(0, 10);

  let streak: PlayerSeasonSummary['streak'];
  if (recentFirst.length) {
    const type = recentFirst[0].win ? 'W' : 'L';
    const count = recentFirst.findIndex(game => (type === 'W') !== !!game.win);
    streak = { type, count: count === -1 ? recentFirst.length : count };
  }

  return {
    chronological,
    completed,
    gamesPlayed: chronological.filter(game => game.min > 0).length,
    lastTen,
    lastTenRecord: {
      wins: lastTen.filter(game => game.win).length,
      losses: lastTen.filter(game => game.win === false).length,
    },
    streak,
  };
};

const playerStatSeries = (games: NBAPlayerGame[], field: keyof NBAPlayerGame) =>
  games.filter(game => game.min > 0).map(game => Number(game[field]) || 0);

const isDidNotPlay = (game: NBAPlayerGame) => game.win !== null && game.min === 0;

export { average, getPlayerSeasonSummary, isDidNotPlay, playerStatSeries, rolling };
export type { PlayerRecord, PlayerSeasonSummary };
