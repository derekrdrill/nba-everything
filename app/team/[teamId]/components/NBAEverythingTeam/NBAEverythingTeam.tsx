'use client';
import Link from 'next/link';
import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';

import { useNBAEverythingStore } from '@/store';
import { useSeasons, useTeam, useTeamSeason } from '@/hooks';
import { getSeasonSummary } from '@/helpers';
import { Card, Skeleton } from '@/components/ui';
import NBAEverythingTeamHero from '@/app/team/[teamId]/components/NBAEverythingTeamHero/NBAEverythingTeamHero';
import NBAEverythingTeamRoster from '@/app/team/[teamId]/components/NBAEverythingTeamRoster/NBAEverythingTeamRoster';
import NBAEverythingTeamSchedule from '@/app/team/[teamId]/components/NBAEverythingTeamSchedule/NBAEverythingTeamSchedule';
import NBAEverythingTeamSeasonChart from '@/app/team/[teamId]/components/NBAEverythingTeamSeasonChart/NBAEverythingTeamSeasonChart';
import NBAEverythingTeamStatTiles from '@/app/team/[teamId]/components/NBAEverythingTeamStatTiles/NBAEverythingTeamStatTiles';

type NBAEverythingTeamProps = {
  season?: number;
  teamId: number;
};

export default function NBAEverythingTeam({ season: seasonParam, teamId }: NBAEverythingTeamProps) {
  const router = useRouter();
  const { setActiveTeamId } = useNBAEverythingStore();
  const { team, isPending: isTeamPending } = useTeam(teamId);
  const { data: seasons } = useSeasons();
  const season = seasonParam ?? (seasons?.[0] ? Number(seasons[0].value) : undefined);

  const {
    data: seasonData,
    isError: isSeasonError,
    isPending: isSeasonPending,
    refetch,
  } = useTeamSeason({ season, teamId });

  const summary = useMemo(
    () => getSeasonSummary({ gameData: seasonData?.gameData, teamId }),
    [seasonData, teamId],
  );

  useEffect(() => {
    if (team) setActiveTeamId(team.id);
  }, [team, setActiveTeamId]);

  useEffect(() => {
    if (team) document.title = `${team.full_name} · NBA Everything`;
  }, [team]);

  const onSeasonChange = (nextSeason: number) =>
    router.replace(`/team/${teamId}?season=${nextSeason}`, { scroll: false });

  if (isTeamPending) {
    return (
      <div className='flex flex-col gap-6'>
        <Skeleton className='h-72 rounded-3xl' />
        <div className='grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6'>
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className='h-28 rounded-xl' />
          ))}
        </div>
      </div>
    );
  }

  if (!team) {
    return (
      <Card className='mx-auto mt-10 max-w-md text-center'>
        <h1 className='font-display text-3xl font-bold uppercase'>Team not found</h1>
        <p className='mt-2 text-muted'>We couldn’t find that team.</p>
        <Link className='mt-4 inline-block font-semibold text-accent hover:underline' href='/'>
          Browse all teams
        </Link>
      </Card>
    );
  }

  return (
    <div className='flex animate-fade-in flex-col gap-6'>
      <NBAEverythingTeamHero
        isSeasonPending={isSeasonPending}
        onSeasonChange={onSeasonChange}
        season={season}
        seasonData={seasonData}
        summary={summary}
        team={team}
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
          <NBAEverythingTeamStatTiles
            isPending={isSeasonPending}
            seasonData={seasonData}
            summary={summary}
          />
          <div className='grid gap-6 lg:grid-cols-5'>
            <div className='lg:col-span-3'>
              <NBAEverythingTeamSeasonChart isPending={isSeasonPending} summary={summary} />
            </div>
            <div className='lg:col-span-2'>
              <NBAEverythingTeamSchedule isPending={isSeasonPending} summary={summary} />
            </div>
          </div>
        </>
      )}

      <NBAEverythingTeamRoster season={season} teamId={teamId} />
    </div>
  );
}
