import NBATeam from '../NBATeam/NBATeam';

type NBAPlayer = {
  id: number;
  first_name: string;
  last_name: string;
  position?: string;
  jersey_number?: string;
  height?: string;
  weight?: string;
  college?: string;
  country?: string;
  draft_year?: number;
  draft_round?: number;
  draft_number?: number;
  team_id?: number;
  team?: NBATeam;
  headshot?: string | null;
};

export default NBAPlayer;
