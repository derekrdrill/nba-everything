import NBAPlayer from '../NBAPlayer/NBAPlayer';
import NBAPlayerGame from '../NBAPlayerGame/NBAPlayerGame';

type NBAPlayerSeasonStats = {
  player: NBAPlayer;
  headshot: string | null;
  ppg: number | 'DNP';
  apg: number | 'DNP';
  rpg: number | 'DNP';
  spg: number | 'DNP';
  bpg: number | 'DNP';
  topg: number | 'DNP';
  games: NBAPlayerGame[];
};

export default NBAPlayerSeasonStats;
