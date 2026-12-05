'use client';
import classNames from 'classnames';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowLeftIcon } from '@heroicons/react/20/solid';

import { useNBAEverythingStore } from '@/store';
import { useGame, useTeams } from '@/hooks';
import { formatGameDate } from '@/helpers';
import { Card, SegmentedControl, Skeleton, TeamLogo } from '@/components/ui';
import { NBAEverythingBoxScoreGrid } from '@/components/nba-everything';
import { NBABoxScoreShort, NBAGameBoxScoreShort, NBAGameStats } from '@/types';

const toGridRows = (rows?: NBAGameBoxScoreShort[]): NBABoxScoreShort[] | undefined =>
  rows?.map(row => ({
    ...row,
    'fg%': row.fg_pct === 'N/A' ? '—' : `${row.fg_pct}%`,
    '3p%': row.fg3_pct === 'N/A' ? '—' : `${row.fg3_pct}%`,
    to: row.turnover,
  }));

function ScoreboardTeam({
  align,
  isWinner,
  stats,
  teamId,
}: {
  align: 'left' | 'right';
  isWinner: boolean;
  stats: NBAGameStats;
  teamId?: number;
}) {
  const content = (
    <div
      className={classNames('flex items-center gap-4', {
        'flex-row-reverse text-right': align === 'right',
      })}
    >
      <TeamLogo className='h-14 w-14 md:h-20 md:w-20' size={80} team={{ logo: stats.logo, full_name: stats.fullName }} />
      <div>
        <p className='text-xs font-semibold uppercase tracking-wider text-muted'>
          {stats.locale === 'home' ? 'Home' : 'Away'}
        </p>
        <p className='font-display text-xl font-bold uppercase leading-tight md:text-3xl'>
          {stats.fullName}
        </p>
      </div>
    </div>
  );

  return (
    <div className={classNames('flex flex-1 items-center gap-4', { 'flex-row-reverse': align === 'right' })}>
      {teamId ? (
        <Link className='transition-opacity hover:opacity-80' href={`/team/${teamId}`}>
          {content}
        </Link>
      ) : (
        content
      )}
      <span
        className={classNames('tabular ml-auto font-display text-5xl font-bold md:text-7xl', {
          'mr-auto ml-0': align === 'right',
          'text-muted': !isWinner,
        })}
      >
        {stats.score}
      </span>
    </div>
  );
}

type NBAEverythingGameProps = { gameId: number };

export default function NBAEverythingGame({ gameId }: NBAEverythingGameProps) {
  const { data: game, isError, isPending, refetch } = useGame(gameId);
  const { data: teams } = useTeams();
  const { activeTeamId, setActiveTeamId } = useNBAEverythingStore();
  const [boxScoreSide, setBoxScoreSide] = useState<'visitor' | 'home'>('visitor');

  const gameInfo = game?.homeTeam.boxScoreData?.[0]?.game as
    | { date: string; postseason: boolean; home_team_id: number; visitor_team_id: number }
    | undefined;
  const homeTeamId = gameInfo?.home_team_id;
  const visitorTeamId = gameInfo?.visitor_team_id;
  const activeTeam = teams?.find(team => team.id === activeTeamId);
  const backTeamId =
    activeTeamId && [homeTeamId, visitorTeamId].includes(activeTeamId) ? activeTeamId : homeTeamId;
  const backTeam = teams?.find(team => team.id === backTeamId);

  useEffect(() => {
    if (homeTeamId && (!activeTeamId || ![homeTeamId, visitorTeamId].includes(activeTeamId))) {
      setActiveTeamId(homeTeamId);
    }
  }, [activeTeamId, homeTeamId, visitorTeamId, setActiveTeamId]);

  useEffect(() => {
    if (game) {
      document.title = `${game.visitorTeam.abbrName} ${game.visitorTeam.score}, ${game.homeTeam.abbrName} ${game.homeTeam.score} · NBA Everything`;
    }
  }, [game]);

  if (isPending) {
    return (
      <div className='flex flex-col gap-6'>
        <Skeleton className='h-48 rounded-3xl' />
        <Skeleton className='h-40 rounded-2xl' />
        <Skeleton className='h-96 rounded-2xl' />
      </div>
    );
  }

  if (isError || !game) {
    return (
      <Card className='mx-auto mt-10 max-w-md text-center'>
        <h1 className='font-display text-3xl font-bold uppercase'>Game unavailable</h1>
        <p className='mt-2 text-muted'>We couldn’t load this game right now.</p>
        <div className='mt-4 flex justify-center gap-3'>
          <button
            className='rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg'
            onClick={() => refetch()}
            type='button'
          >
            Try again
          </button>
          <Link
            className='rounded-lg border border-line px-4 py-2 text-sm font-semibold'
            href={activeTeam ? `/team/${activeTeam.id}` : '/'}
          >
            Go back
          </Link>
        </div>
      </Card>
    );
  }

  const { homeTeam, visitorTeam, gameSummary } = game;
  const isHomeWinner = homeTeam.score > visitorTeam.score;

  return (
    <div className='flex animate-fade-in flex-col gap-6'>
      {backTeam && (
        <Link
          className='inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted hover:text-fg'
          href={`/team/${backTeam.id}?season=${game.homeTeam.boxScoreData?.[0]?.game?.season ?? ''}`}
        >
          <ArrowLeftIcon className='h-4 w-4' /> {backTeam.full_name}
        </Link>
      )}

      <Card bodyClassName='p-6 md:p-8'>
        <p className='mb-6 text-center text-sm font-medium text-muted'>
          {gameInfo?.postseason && (
            <span className='mr-2 rounded bg-accent/15 px-1.5 py-0.5 text-xs font-bold uppercase text-accent'>
              Playoffs
            </span>
          )}
          Final
          {gameInfo?.date && ` · ${formatGameDate(gameInfo.date, { weekday: 'long', year: 'numeric', month: 'long' })}`}
        </p>
        <div className='flex flex-col gap-6 md:flex-row md:items-center md:gap-10'>
          <ScoreboardTeam align='left' isWinner={!isHomeWinner} stats={visitorTeam} teamId={visitorTeamId} />
          <span className='hidden text-sm font-semibold text-muted md:block'>@</span>
          <ScoreboardTeam align='right' isWinner={isHomeWinner} stats={homeTeam} teamId={homeTeamId} />
        </div>
      </Card>

      {gameSummary?.overview && (
        <Card subtitle='AI-generated recap' title='Game Story'>
          <p
            className='text-lg leading-relaxed'
            dangerouslySetInnerHTML={{ __html: gameSummary.overview }}
          />
          {!!gameSummary.keyHighlights?.length && (
            <ul className='mt-4 flex flex-col gap-2'>
              {gameSummary.keyHighlights.map(highlight => (
                <li key={highlight} className='flex gap-3 text-sm'>
                  <span className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent' />
                  <span dangerouslySetInnerHTML={{ __html: highlight }} />
                </li>
              ))}
            </ul>
          )}
          {gameSummary.insight && (
            <p
              className='mt-4 border-l-2 border-accent pl-4 text-sm italic text-muted'
              dangerouslySetInnerHTML={{ __html: gameSummary.insight }}
            />
          )}
        </Card>
      )}

      <Card
        action={
          <SegmentedControl<'visitor' | 'home'>
            ariaLabel='Box score team'
            onChange={setBoxScoreSide}
            options={[
              { value: 'visitor', label: visitorTeam.abbrName },
              { value: 'home', label: homeTeam.abbrName },
            ]}
            size='sm'
            value={boxScoreSide}
          />
        }
        bodyClassName='p-0 pt-3'
        title='Box Score'
      >
        <NBAEverythingBoxScoreGrid
          containerStyles='overflow-hidden rounded-b-2xl border-t border-line'
          rowData={toGridRows(
            (boxScoreSide === 'home' ? homeTeam : visitorTeam).boxScoreDataShort,
          )}
        />
      </Card>
    </div>
  );
}
