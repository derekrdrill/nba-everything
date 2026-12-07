import NBAGame from './NBAGame/NBAGame';
import NBAGameBoxScore from './NBAGameBoxScore/NBAGameBoxScore';
import NBAGameBoxScoreShort from './NBAGameBoxScore/NBAGameBoxScoreShort';
import NBAGameDetail, { NBAGameSummary } from './NBAGameDetail/NBAGameDetail';
import NBAGameStat from './NBAGameStat/NBAGameStat';
import NBAGameStats from './NBAGameStats/NBAGameStats';
import NBAPlayer from './NBAPlayer/NBAPlayer';
import NBAPlayerGame from './NBAPlayerGame/NBAPlayerGame';
import NBAPlayerSeasonStats from './NBAPlayerSeasonStats/NBAPlayerSeasonStats';
import NBAPlayerStat from './NBAPlayerStat/NBAPlayerStat';
import NBAStadium from './NBAStadium/NBAStadium';
import NBATeam from './NBATeam/NBATeam';
import NBATeamStats from './NBATeamStats/NBATeamStats';

type NBAPlayerStatValue = number | 'DNP';
type NBASelectedMode = 'dark' | 'light' | 'team';

export type {
  NBAGame,
  NBAGameBoxScore,
  NBAGameBoxScoreShort,
  NBAGameDetail,
  NBAGameStat,
  NBAGameStats,
  NBAGameSummary,
  NBAPlayer,
  NBAPlayerGame,
  NBAPlayerSeasonStats,
  NBAPlayerStat,
  NBAPlayerStatValue,
  NBASelectedMode,
  NBAStadium,
  NBATeam,
  NBATeamStats,
};
