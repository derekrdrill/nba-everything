import { NBAGameStats } from '@/types';

type NBAGameSummary = {
  insight: string;
  keyHighlights: string[];
  overview: string;
};

type NBAGameDetail = {
  homeTeam: NBAGameStats;
  visitorTeam: NBAGameStats;
  gameSummary?: NBAGameSummary;
};

export default NBAGameDetail;
export type { NBAGameSummary };
