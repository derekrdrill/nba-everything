import { useQuery } from '@tanstack/react-query';

import {
  getCurrentTeams,
  getGame,
  getPlayerStatsByTeamAndSeason,
  getSeasons,
  getTeamSeasonData,
} from '@/api/get';

const useTeams = () => useQuery({ queryKey: ['teams'], queryFn: getCurrentTeams });

const useTeam = (teamId?: number) => {
  const query = useTeams();
  return { ...query, team: query.data?.find(team => team.id === teamId) };
};

const useSeasons = () => useQuery({ queryKey: ['seasons'], queryFn: getSeasons });

const useTeamSeason = ({ season, teamId }: { season?: number; teamId: number }) =>
  useQuery({
    enabled: !!season,
    queryKey: ['teamSeason', teamId, season],
    queryFn: () => getTeamSeasonData({ season: season!, teamId }),
  });

const usePlayerSeasonStats = ({ season, teamId }: { season?: number; teamId: number }) =>
  useQuery({
    enabled: !!season,
    queryKey: ['playerSeasonStats', teamId, season],
    queryFn: () => getPlayerStatsByTeamAndSeason({ season: season!, teamId }),
  });

const useGame = (gameId: number) =>
  useQuery({
    queryKey: ['game', gameId],
    queryFn: () => getGame({ gameId }),
    retry: 1,
  });

export { useGame, usePlayerSeasonStats, useSeasons, useTeam, useTeamSeason, useTeams };
