'use client';
import classNames from 'classnames';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid';

import { Skeleton, TeamLogo } from '@/components/ui';
import NBAEverythingTeamSeasonPicker from '@/app/team/[teamId]/components/NBAEverythingTeamSeasonPicker/NBAEverythingTeamSeasonPicker';
import { NBAEverythingTeamHeroStat } from '@/app/team/[teamId]/components/NBAEverythingTeamHero/components';
import {
  formatOrdinal,
  getTeamBrandColor,
  luminance,
  mix,
  rgbToCss,
  SeasonSummary,
} from '@/helpers';
import { NBATeam, NBATeamStats } from '@/types';

const getStubHubUrl = (fullName: string) => {
  const slug =
    fullName === 'LA Clippers'
      ? 'los-anageles-clippers'
      : fullName.replaceAll(' ', '-').toLowerCase();
  return `https://www.stubhub.com/${slug}-tickets`;
};

type NBAEverythingTeamHeroProps = {
  isSeasonPending: boolean;
  onSeasonChange: (season: number) => void;
  season?: number;
  seasonData?: NBATeamStats;
  summary: SeasonSummary;
  team: NBATeam;
};

export default function NBAEverythingTeamHero({
  isSeasonPending,
  onSeasonChange,
  season,
  seasonData,
  summary,
  team,
}: NBAEverythingTeamHeroProps) {
  const brand = getTeamBrandColor(team);
  const isLightBrand = luminance(brand) > 0.45;
  const { home, away, lastTen, lastTenRecord, postseason, streak } = summary;

  return (
    <section
      className={classNames('relative overflow-hidden rounded-3xl p-6 shadow-card md:p-8', {
        'text-white': !isLightBrand,
        'text-neutral-950': isLightBrand,
      })}
      style={{
        backgroundImage: `radial-gradient(120% 140% at 0% 0%, ${rgbToCss(brand)} 0%, ${rgbToCss(
          mix(brand, [0, 0, 0], 0.55),
        )} 100%)`,
      }}
    >
      <TeamLogo
        className='pointer-events-none absolute -right-10 -top-10 opacity-[0.12] blur-[1px] md:-right-6'
        size={280}
        team={team}
      />

      <div className='relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
        <div className='flex items-center gap-5'>
          <div className='rounded-2xl bg-white/90 p-3 shadow-lg'>
            <TeamLogo size={72} team={team} />
          </div>
          <div>
            <p className='text-sm font-medium opacity-80'>
              {`${team.conference}ern Conference · ${team.division}`}
            </p>
            <h1 className='font-display text-4xl font-bold uppercase leading-none tracking-tight md:text-6xl'>
              {team.full_name}
            </h1>
            {team.coach && <p className='mt-1 text-sm opacity-80'>Head coach {team.coach}</p>}
          </div>
        </div>
        <NBAEverythingTeamSeasonPicker onChange={onSeasonChange} season={season} />
      </div>

      <div className='relative mt-8 flex flex-wrap items-end gap-x-10 gap-y-5'>
        {isSeasonPending ? (
          <div className='flex gap-8'>
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className='h-12 w-24 bg-white/20' />
            ))}
          </div>
        ) : (
          <div className='flex animate-fade-in flex-wrap items-end gap-x-10 gap-y-5'>
            <div>
              <div className='text-[11px] font-semibold uppercase tracking-wider opacity-70'>
                Record
              </div>
              <div className='tabular font-display text-5xl font-bold leading-none'>
                {seasonData?.wins ?? 0}–{seasonData?.losses ?? 0}
              </div>
              {typeof seasonData?.ranks?.conferenceRank === 'number' && (
                <div className='mt-1 text-sm font-medium opacity-80'>
                  {formatOrdinal(seasonData.ranks.conferenceRank)} in the {team.conference}
                </div>
              )}
            </div>
            {streak && (
              <NBAEverythingTeamHeroStat label='Streak' value={`${streak.type}${streak.count}`} />
            )}
            <NBAEverythingTeamHeroStat label='Home' value={`${home.wins}–${home.losses}`} />
            <NBAEverythingTeamHeroStat label='Away' value={`${away.wins}–${away.losses}`} />
            {postseason.wins + postseason.losses > 0 && (
              <NBAEverythingTeamHeroStat
                label='Playoffs'
                value={`${postseason.wins}–${postseason.losses}`}
              />
            )}
            {!!lastTen.length && (
              <div>
                <div className='text-[11px] font-semibold uppercase tracking-wider opacity-70'>
                  Last {lastTen.length} · {lastTenRecord.wins}–{lastTenRecord.losses}
                </div>
                <div className='mt-1.5 flex gap-1'>
                  {[...lastTen].reverse().map(game => (
                    <span
                      key={game.id}
                      className={classNames(
                        'flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold',
                        {
                          'bg-white text-neutral-900': game.isWin,
                          'bg-black/30 text-white/80 ring-1 ring-inset ring-white/30': !game.isWin,
                        },
                      )}
                      title={`${game.isWin ? 'W' : 'L'} ${game.teamScore}-${game.opponentScore} ${
                        game.isHome ? 'vs' : '@'
                      } ${game.opponent?.abbreviation}`}
                    >
                      {game.isWin ? 'W' : 'L'}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {team.stadium?.name && (
          <div className='ml-auto text-right text-sm'>
            <p className='font-semibold'>{team.stadium.name}</p>
            <p className='opacity-75'>
              {team.stadium.city}, {team.stadium.state}
              {team.stadium.capacity &&
                ` · ${Number(team.stadium.capacity).toLocaleString()} seats`}
            </p>
            <a
              className='mt-1 inline-flex items-center gap-1 font-medium underline-offset-4 opacity-90 hover:underline'
              href={getStubHubUrl(team.full_name)}
              rel='noreferrer'
              target='_blank'
            >
              Tickets <ArrowTopRightOnSquareIcon className='h-3.5 w-3.5' />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
