type NBAPlayerGame = {
  id: number;
  date: string;
  postseason: boolean;
  min: number;
  pts: number;
  reb: number;
  ast: number;
  stl: number;
  blk: number;
  turnover: number;
  teamScore: number;
  opponentScore: number;
  opponent: string | null;
  win: boolean | null;
};

export default NBAPlayerGame;
