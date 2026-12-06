'use client';
import Link from 'next/link';
import { useEffect, useMemo } from 'react';
import { ArrowLeftIcon } from '@heroicons/react/20/solid';

import { useNBAEverythingStore } from '@/store';
import { useGame, useTeams, useThemeTokens } from '@/hooks';
import NBAEverythingGameBoxScore from '@/app/game/[gameId]/components/NBAEverythingGameBoxScore/NBAEverythingGameBoxScore';
import NBAEverythingGameComparison from '@/app/game/[gameId]/components/NBAEverythingGameComparison/NBAEverythingGameComparison';
import NBAEverythingGameError from '@/app/game/[gameId]/components/NBAEverythingGameError/NBAEverythingGameError';
import NBAEverythingGameLeaders from '@/app/game/[gameId]/components/NBAEverythingGameLeaders/NBAEverythingGameLeaders';
import NBAEverythingGameScoreboard from '@/app/game/[gameId]/components/NBAEverythingGameScoreboard/NBAEverythingGameScoreboard';
import NBAEverythingGameSkeleton from '@/app/game/[gameId]/components/NBAEverythingGameSkeleton/NBAEverythingGameSkeleton';
import NBAEverythingGameStory from '@/app/game/[gameId]/components/NBAEverythingGameStory/NBAEverythingGameStory';
import { getGameInfo, getGameSides, getGameTitle } from '@/app/game/[gameId]/helpers';

type NBAEverythingGameProps = { gameId: number };

export default function NBAEverythingGame({ gameId }: NBAEverythingGameProps) {
  const { data: game, isError, isPending, refetch } = useGame(gameId);
  const { data: teams } = useTeams();
  const { tokens } = useThemeTokens();
  const { activeTeamId, setActiveTeamId } = useNBAEverythingStore();

  const gameInfo = getGameInfo(game);
  const homeTeamId = gameInfo?.home_team_id;
  const isActiveTeamInGame =
    !!activeTeamId && [homeTeamId, gameInfo?.visitor_team_id].includes(activeTeamId);
  const backTeam = teams?.find(
    team => team.id === (isActiveTeamInGame ? activeTeamId : homeTeamId),
  );

  const sides = useMemo(
    () => game && getGameSides({ background: tokens.surface, game, teams }),
    [game, teams, tokens.surface],
  );

  useEffect(() => {
    if (homeTeamId && !isActiveTeamInGame) setActiveTeamId(homeTeamId);
  }, [homeTeamId, isActiveTeamInGame, setActiveTeamId]);

  useEffect(() => {
    if (game) document.title = getGameTitle(game);
  }, [game]);

  if (isPending) return <NBAEverythingGameSkeleton />;

  if (isError || !game || !sides) {
    return (
      <NBAEverythingGameError
        backHref={activeTeamId ? `/team/${activeTeamId}` : '/'}
        onRetry={refetch}
      />
    );
  }

  return (
    <div className='flex flex-col gap-6'>
      {backTeam && (
        <Link
          className='inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted hover:text-fg'
          href={`/team/${backTeam.id}${gameInfo?.season ? `?season=${gameInfo.season}` : ''}`}
        >
          <ArrowLeftIcon className='h-4 w-4' /> {backTeam.full_name}
        </Link>
      )}

      <NBAEverythingGameScoreboard
        {...sides}
        date={gameInfo?.date}
        isPostseason={gameInfo?.postseason}
      />

      {game.gameSummary?.overview && <NBAEverythingGameStory summary={game.gameSummary} />}

      <div className='grid gap-6 lg:grid-cols-2'>
        <NBAEverythingGameComparison {...sides} />
        <NBAEverythingGameLeaders {...sides} />
      </div>

      <NBAEverythingGameBoxScore {...sides} />
    </div>
  );
}
