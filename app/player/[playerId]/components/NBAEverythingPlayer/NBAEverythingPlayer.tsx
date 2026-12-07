'use client';
import Link from 'next/link';
import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeftIcon } from '@heroicons/react/20/solid';

import { useNBAEverythingStore } from '@/store';
import { usePlayer, usePlayerSeason, useSeasons, useTeam } from '@/hooks';
import { getPlayerSeasonSummary } from '@/helpers';
import { Card, Skeleton } from '@/components/ui';
import NBAEverythingPlayerGameLog from '@/app/player/[playerId]/components/NBAEverythingPlayerGameLog/NBAEverythingPlayerGameLog';
import NBAEverythingPlayerHero from '@/app/player/[playerId]/components/NBAEverythingPlayerHero/NBAEverythingPlayerHero';
import NBAEverythingPlayerSeasonChart from '@/app/player/[playerId]/components/NBAEverythingPlayerSeasonChart/NBAEverythingPlayerSeasonChart';
import NBAEverythingPlayerStatTiles from '@/app/player/[playerId]/components/NBAEverythingPlayerStatTiles/NBAEverythingPlayerStatTiles';

type NBAEverythingPlayerProps = {
  playerId: number;
  season?: number;
};

export default function NBAEverythingPlayer({
  playerId,
  season: seasonParam,
}: NBAEverythingPlayerProps) {
  const router = useRouter();
  const { setActiveTeamId } = useNBAEverythingStore();
  const { data: player, isError: isPlayerError, isPending: isPlayerPending } = usePlayer(playerId);
  const { data: seasons } = useSeasons();
  const season = seasonParam ?? (seasons?.[0] ? Number(seasons[0].value) : undefined);
  const {
    data: seasonData,
    isError: isSeasonError,
    isPending: isSeasonPending,
    refetch,
  } = usePlayerSeason({ playerId, season });
  const teamId = seasonData?.player.team_id ?? player?.team_id ?? player?.team?.id;
  const { team } = useTeam(teamId);

  const displayPlayer = player ?? seasonData?.player;
  const headshot = player?.headshot ?? seasonData?.headshot;
  const playerTeam = team;
  const summary = useMemo(() => getPlayerSeasonSummary(seasonData?.games), [seasonData?.games]);

  useEffect(() => {
    if (playerTeam) setActiveTeamId(playerTeam.id);
  }, [playerTeam, setActiveTeamId]);

  useEffect(() => {
    if (displayPlayer) {
      document.title = `${displayPlayer.first_name} ${displayPlayer.last_name} · NBA Everything`;
    }
  }, [displayPlayer]);

  const onSeasonChange = (nextSeason: number) =>
    router.replace(`/player/${playerId}?season=${nextSeason}`, { scroll: false });

  if (isPlayerPending && !seasonData) {
    return (
      <div className='flex flex-col gap-6'>
        <Skeleton className='h-4 w-40' />
        <Skeleton className='h-72 rounded-3xl' />
        <div className='grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6'>
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className='h-28 rounded-xl' />
          ))}
        </div>
      </div>
    );
  }

  if ((isPlayerError && !displayPlayer) || !displayPlayer) {
    return (
      <Card className='mx-auto mt-10 max-w-md text-center'>
        <h1 className='font-display text-3xl font-bold uppercase'>Player not found</h1>
        <p className='mt-2 text-muted'>We couldn’t find that player.</p>
        <Link className='mt-4 inline-block font-semibold text-accent hover:underline' href='/'>
          Browse all teams
        </Link>
      </Card>
    );
  }

  return (
    <div className='flex animate-fade-in flex-col gap-6'>
      {playerTeam && (
        <Link
          className='inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted hover:text-fg'
          href={`/team/${playerTeam.id}${season ? `?season=${season}` : ''}`}
        >
          <ArrowLeftIcon className='h-4 w-4' /> {playerTeam.full_name}
        </Link>
      )}

      <NBAEverythingPlayerHero
        isSeasonPending={isSeasonPending}
        onSeasonChange={onSeasonChange}
        player={displayPlayer}
        ppg={seasonData?.ppg}
        season={season}
        src={headshot}
        summary={summary}
        team={playerTeam}
      />

      {isSeasonError ? (
        <Card className='text-center'>
          <p className='text-muted'>We couldn’t load this season.</p>
          <button
            className='mt-3 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg'
            onClick={() => refetch()}
            type='button'
          >
            Try again
          </button>
        </Card>
      ) : (
        <>
          <NBAEverythingPlayerStatTiles
            isPending={isSeasonPending}
            seasonData={seasonData}
            summary={summary}
          />
          <div className='grid gap-6 lg:grid-cols-5'>
            <div className='lg:col-span-3'>
              <NBAEverythingPlayerSeasonChart isPending={isSeasonPending} summary={summary} />
            </div>
            <div className='lg:col-span-2'>
              <NBAEverythingPlayerGameLog games={seasonData?.games} isPending={isSeasonPending} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
