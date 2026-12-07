import { NBAGame, NBATeam } from '@/types';

type TeamGame = {
  id: number;
  date: string;
  isHome: boolean;
  isPostseason: boolean;
  isWin: boolean;
  margin: number;
  opponent?: NBATeam;
  opponentScore: number;
  teamScore: number;
};

type Record = { wins: number; losses: number };

type SeasonSummary = {
  games: TeamGame[];
  home: Record;
  away: Record;
  lastGame?: TeamGame;
  lastTen: TeamGame[];
  lastTenRecord: Record;
  opponentPpg: number;
  ppg: number;
  avgMargin: number;
  lastTenRegular: TeamGame[];
  streak?: { type: 'W' | 'L'; count: number };
  postseason: Record;
};

const average = (values: number[]) =>
  values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

const toRecord = (games: TeamGame[]): Record => ({
  wins: games.filter(game => game.isWin).length,
  losses: games.filter(game => !game.isWin).length,
});

const toTeamGames = ({ gameData, teamId }: { gameData: NBAGame[]; teamId: number }) => {
  const chronological = [...gameData]
    .filter(game => game?.status === 'Final')
    .sort((a, b) => (a.date > b.date ? 1 : -1));

  return chronological.map<TeamGame>(game => {
    const isHome = game.home_team?.id === teamId;
    const teamScore = isHome ? game.home_team_score : game.visitor_team_score;
    const opponentScore = isHome ? game.visitor_team_score : game.home_team_score;

    return {
      id: game.id,
      date: game.date,
      isHome,
      isPostseason: game.postseason,
      isWin: teamScore > opponentScore,
      margin: teamScore - opponentScore,
      opponent: isHome ? game.visitor_team : game.home_team,
      opponentScore,
      teamScore,
    };
  });
};

const getSeasonSummary = ({
  gameData,
  teamId,
}: {
  gameData?: NBAGame[];
  teamId: number;
}): SeasonSummary => {
  const games = toTeamGames({ gameData: gameData ?? [], teamId });
  const regularSeason = games.filter(game => !game.isPostseason);
  const recentFirst = [...games].reverse();
  const lastTen = recentFirst.slice(0, 10);

  let streak: SeasonSummary['streak'];
  if (recentFirst.length) {
    const type = recentFirst[0].isWin ? 'W' : 'L';
    const count = recentFirst.findIndex(game => (type === 'W') !== game.isWin);
    streak = { type, count: count === -1 ? recentFirst.length : count };
  }

  return {
    games,
    home: toRecord(regularSeason.filter(game => game.isHome)),
    away: toRecord(regularSeason.filter(game => !game.isHome)),
    lastGame: recentFirst[0],
    lastTen,
    lastTenRecord: toRecord(lastTen),
    opponentPpg: average(regularSeason.map(game => game.opponentScore)),
    ppg: average(regularSeason.map(game => game.teamScore)),
    avgMargin: average(regularSeason.map(game => game.margin)),
    lastTenRegular: regularSeason.slice(-10),
    streak,
    postseason: toRecord(games.filter(game => game.isPostseason)),
  };
};

const formatGameDate = (date: string, options?: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...options,
  });

const formatSigned = (value: number, digits = 1) =>
  `${value > 0 ? '+' : ''}${value.toFixed(digits)}`;

const formatOrdinal = (rank: number) => {
  const mod100 = rank % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${rank}th`;
  const mod10 = rank % 10;
  if (mod10 === 1) return `${rank}st`;
  if (mod10 === 2) return `${rank}nd`;
  if (mod10 === 3) return `${rank}rd`;
  return `${rank}th`;
};

const formatAverage = (value: number | 'DNP', digits = 1) =>
  value === 'DNP' ? 'DNP' : value.toFixed(digits);

const formatMinutes = (min: number) => (Number.isInteger(min) ? String(min) : min.toFixed(1));

export {
  formatAverage,
  formatGameDate,
  formatMinutes,
  formatOrdinal,
  formatSigned,
  getSeasonSummary,
};
export type { SeasonSummary, TeamGame };
