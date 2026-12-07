import { NBAGame } from '@/types';

type NBATeamStats = {
  apg: number;
  bpg: number;
  gameData: NBAGame[];
  losses: number;
  ppg: number;
  rpg: number;
  spg: number;
  wins: number;
  ranks?: {
    conferenceRank?: number;
    ppgRank?: number;
    rpgRank?: number;
    apgRank?: number;
    spgRank?: number;
    bpgRank?: number;
  } | null;
  pagination: {
    perPage: number;
    totalGames: number;
    nextCursor: number;
  };
};

export default NBATeamStats;
