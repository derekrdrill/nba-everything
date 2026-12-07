import axios from 'axios';
import {
  NBAGameDetail,
  NBAPlayer,
  NBAPlayerSeasonStats,
  NBAPlayerStat,
  NBATeam,
  NBATeamStats,
} from '@/types';

const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_NBA_EVERYTHING_API_URL });

const getTeamSeasonData = async ({
  season,
  teamId,
}: {
  season: number;
  teamId: number;
}): Promise<NBATeamStats> => {
  const response = await api.get(`/games/${teamId}/${season}`);
  return response.data.data;
};

const getCurrentTeams = async (): Promise<NBATeam[]> => {
  const response = await api.get('/teams/current');
  return response.data.data;
};

const getSeasons = async (): Promise<{ label: string; value: string }[]> => {
  const response = await api.get('/seasons');
  return response.data;
};

const getPlayerStatsByTeamAndSeason = async ({
  season,
  teamId,
}: {
  season: number;
  teamId: number;
}): Promise<NBAPlayerStat[]> => {
  const response = await api.get(`/player/season-stats/${teamId}/${season}`);
  return response.data.data ?? [];
};

const getGame = async ({ gameId }: { gameId: number }): Promise<NBAGameDetail> => {
  const response = await api.get(`/game/${gameId}`);
  return response.data.data;
};

const getPlayer = async ({ playerId }: { playerId: number }): Promise<NBAPlayer> => {
  const response = await api.get(`/player/${playerId}`);
  return response.data.data;
};

const getPlayerSeason = async ({
  playerId,
  season,
}: {
  playerId: number;
  season: number;
}): Promise<NBAPlayerSeasonStats> => {
  const response = await api.get(`/player/${playerId}/stats/${season}`);
  return response.data.data;
};

export {
  getCurrentTeams,
  getGame,
  getPlayer,
  getPlayerSeason,
  getPlayerStatsByTeamAndSeason,
  getSeasons,
  getTeamSeasonData,
};
