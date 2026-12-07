import {
  ComparisonStat,
  getMatchupColors,
  getTeamTotals,
  GameBoxRow,
  RGB,
  toGameBoxRows,
} from '@/helpers';
import { NBAGame, NBAGameDetail, NBAGameStat, NBAGameStats, NBAPlayerStat, NBATeam } from '@/types';
import { GameSide, GameSides, StatEdge } from '@/app/game/[gameId]/types';

const playerSeasonHref = (playerId: number, season?: number) =>
  `/player/${playerId}${season ? `?season=${season}` : ''}`;

const playerIdsFromLeaders = (game: NBAGameDetail) => {
  const ids: Record<string, number> = {};
  for (const side of [game.homeTeam, game.visitorTeam]) {
    for (const leader of side.statLeaders ?? []) {
      const last = leader.player.proper_last_name || leader.player.last_name;
      const name = `${leader.player.first_name} ${last}`;
      ids[name] ??= leader.player.id;
    }
  }
  return ids;
};

const playerIdsFromRoster = (players?: NBAPlayerStat[]) =>
  Object.fromEntries(
    (players ?? []).map(stat => [
      `${stat.player.first_name} ${stat.player.last_name}`,
      stat.player.id,
    ]),
  );

const getGameInfo = (game?: NBAGameDetail): NBAGame | undefined =>
  game?.homeTeam.boxScoreData?.[0]?.game;

const buildSide = ({
  color,
  isWinner,
  label,
  playerIds,
  stats,
  team,
}: {
  color: RGB;
  isWinner: boolean;
  label: GameSide['label'];
  playerIds?: Record<string, number>;
  stats: NBAGameStats;
  team?: NBATeam;
}): GameSide => {
  const rows = toGameBoxRows(stats.boxScoreData, playerIds);
  return { color, isWinner, label, rows, stats, team, totals: getTeamTotals(rows) };
};

/** Pairs each team's box score with its team record and a colour that stays distinct on `background`. */
const getGameSides = ({
  background,
  game,
  playerIds,
  teams,
}: {
  background: RGB;
  game: NBAGameDetail;
  playerIds?: Record<string, number>;
  teams?: NBATeam[];
}): GameSides => {
  const gameInfo = getGameInfo(game);
  const homeTeam = teams?.find(team => team.id === gameInfo?.home_team_id);
  const awayTeam = teams?.find(team => team.id === gameInfo?.visitor_team_id);
  const [awayColor, homeColor] = getMatchupColors(awayTeam, homeTeam, background);
  const isHomeWinner = game.homeTeam.score > game.visitorTeam.score;
  const ids = { ...playerIdsFromLeaders(game), ...playerIds };

  return {
    away: buildSide({
      color: awayColor,
      isWinner: !isHomeWinner,
      label: 'Away',
      playerIds: ids,
      stats: game.visitorTeam,
      team: awayTeam,
    }),
    home: buildSide({
      color: homeColor,
      isWinner: isHomeWinner,
      label: 'Home',
      playerIds: ids,
      stats: game.homeTeam,
      team: homeTeam,
    }),
  };
};

const getStatEdge = (stat: ComparisonStat, awayValue: number, homeValue: number): StatEdge => {
  if (awayValue === homeValue) return 'tie';
  const awayIsBetter = stat.lowerIsBetter ? awayValue < homeValue : awayValue > homeValue;
  return awayIsBetter ? 'away' : 'home';
};

const formatComparisonValue = (value: number, format: ComparisonStat['format']) =>
  format === 'pct' ? `${(value * 100).toFixed(1)}%` : String(value);

const splitBoxScoreRows = (rows: GameBoxRow[]) => ({
  played: rows.filter(row => row.min > 0),
  didNotPlay: rows.filter(row => row.min === 0).map(row => row.player),
});

const findStatLeader = (side: GameSide, type: string): NBAGameStat | undefined =>
  side.stats.statLeaders?.find(leader => leader.type === type);

const getGameTitle = (game: NBAGameDetail) =>
  `${game.visitorTeam.abbrName} ${game.visitorTeam.score}, ${game.homeTeam.abbrName} ${game.homeTeam.score} · NBA Everything`;

export {
  findStatLeader,
  formatComparisonValue,
  getGameInfo,
  getGameSides,
  getGameTitle,
  getStatEdge,
  playerIdsFromRoster,
  playerSeasonHref,
  splitBoxScoreRows,
};
