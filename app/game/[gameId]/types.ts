import { GameBoxRow, RGB, TeamTotals } from '@/helpers';
import { NBAGameStats, NBATeam } from '@/types';

type GameSide = {
  color: RGB;
  isWinner: boolean;
  label: 'Away' | 'Home';
  rows: GameBoxRow[];
  stats: NBAGameStats;
  team?: NBATeam;
  totals: TeamTotals;
};

type GameSides = { away: GameSide; home: GameSide };

type StatEdge = 'away' | 'home' | 'tie';

export type { GameSide, GameSides, StatEdge };
