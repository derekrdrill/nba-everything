'use client';
import { useMemo } from 'react';

import { useNBAEverythingStore } from '@/store';
import { useTeams } from '@/hooks';
import { Skeleton } from '@/components/ui';
import { NBAEverythingHomeTeamTile } from '@/components/nba-everything/NBAEverythingHome/components';
import { NBATeam } from '@/types';

const CONFERENCES = ['East', 'West'] as const;

export default function NBAEverythingHome() {
  const { data: teams, isPending } = useTeams();
  const { recentTeamIds } = useNBAEverythingStore();

  const recentTeams = recentTeamIds
    .map(id => teams?.find(team => team.id === id))
    .filter((team): team is NBATeam => !!team);

  const divisionsByConference = useMemo(() => {
    const grouped: Record<string, Record<string, NBATeam[]>> = {};
    teams?.forEach(team => {
      grouped[team.conference] ??= {};
      (grouped[team.conference][team.division] ??= []).push(team);
    });
    return grouped;
  }, [teams]);

  return (
    <div className='flex flex-col gap-10'>
      <section className='pt-4'>
        <h1 className='font-display text-5xl font-bold uppercase leading-none tracking-tight md:text-6xl'>
          Every team. <span className='text-accent'>Every game.</span>
        </h1>
        <p className='mt-3 max-w-xl text-muted'>
          Season trends, game stories, and box scores for all 30 NBA teams. Pick a team to dive in,
          or press <kbd className='rounded border border-line bg-surface px-1.5 text-xs'>⌘K</kbd> to
          search.
        </p>
      </section>

      {!!recentTeams.length && (
        <section className='animate-fade-in'>
          <h2 className='mb-3 text-sm font-semibold uppercase tracking-wider text-muted'>
            Recently viewed
          </h2>
          <div className='flex gap-3 overflow-x-auto pb-1 scrollbar-none'>
            {recentTeams.map(team => (
              <div key={team.id} className='w-52 shrink-0'>
                <NBAEverythingHomeTeamTile team={team} />
              </div>
            ))}
          </div>
        </section>
      )}

      <div className='grid gap-10 lg:grid-cols-2'>
        {CONFERENCES.map(conference => (
          <section key={conference}>
            <h2 className='mb-4 font-display text-2xl font-bold uppercase tracking-wide'>
              {`${conference}ern Conference`}
            </h2>
            <div className='flex flex-col gap-6'>
              {isPending &&
                Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
                    {Array.from({ length: 5 }).map((__, tile) => (
                      <Skeleton key={tile} className='h-14' />
                    ))}
                  </div>
                ))}
              {Object.entries(divisionsByConference[conference] ?? {})
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([division, divisionTeams]) => (
                  <div key={division} className='animate-fade-in'>
                    <h3 className='mb-2 text-xs font-semibold uppercase tracking-wider text-muted'>
                      {division}
                    </h3>
                    <div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
                      {divisionTeams
                        .sort((a, b) => a.full_name.localeCompare(b.full_name))
                        .map(team => (
                          <NBAEverythingHomeTeamTile key={team.id} team={team} />
                        ))}
                    </div>
                  </div>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
