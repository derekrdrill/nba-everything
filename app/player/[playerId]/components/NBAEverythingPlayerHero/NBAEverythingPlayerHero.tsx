'use client';
import classNames from 'classnames';
import Link from 'next/link';

import { PlayerHeadshot, Skeleton, TeamLogo } from '@/components/ui';
import NBAEverythingTeamSeasonPicker from '@/app/team/[teamId]/components/NBAEverythingTeamSeasonPicker/NBAEverythingTeamSeasonPicker';
import { NBAEverythingTeamHeroStat } from '@/app/team/[teamId]/components/NBAEverythingTeamHero/components';
import {
  formatAverage,
  getTeamBrandColor,
  luminance,
  mix,
  PlayerSeasonSummary,
  rgbToCss,
} from '@/helpers';
import { NBAPlayer, NBAPlayerStatValue, NBATeam } from '@/types';

type NBAEverythingPlayerHeroProps = {
  isSeasonPending: boolean;
  onSeasonChange: (season: number) => void;
  player: NBAPlayer;
  ppg?: NBAPlayerStatValue;
  season?: number;
  src?: string | null;
  summary: PlayerSeasonSummary;
  team?: NBATeam;
};

export default function NBAEverythingPlayerHero({
  isSeasonPending,
  onSeasonChange,
  player,
  ppg,
  season,
  src,
  summary,
  team,
}: NBAEverythingPlayerHeroProps) {
  const brand = getTeamBrandColor(team);
  const isLightBrand = luminance(brand) > 0.45;
  const fullName = `${player.first_name} ${player.last_name}`;
  const details = [
    player.position,
    player.jersey_number && `#${player.jersey_number}`,
    player.height,
  ]
    .filter(Boolean)
    .join(' · ');
  const draft =
    player.draft_year &&
    `Drafted ${player.draft_year}${player.draft_round ? ` · Round ${player.draft_round}` : ''}`;
  const { lastTen, lastTenRecord, streak } = summary;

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
      {team && (
        <TeamLogo
          className='pointer-events-none absolute -right-10 -top-10 opacity-[0.12] blur-[1px] md:-right-6'
          size={280}
          team={team}
        />
      )}

      <div className='relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
        <div className='flex items-center gap-5'>
          <div className='rounded-2xl bg-white/90 p-1.5 shadow-lg'>
            <PlayerHeadshot color={rgbToCss(brand)} name={fullName} size='lg' src={src} />
          </div>
          <div>
            {team && (
              <p className='text-sm font-medium opacity-80'>
                <Link
                  className='underline-offset-4 hover:underline'
                  href={`/team/${team.id}${season ? `?season=${season}` : ''}`}
                >
                  {team.full_name}
                </Link>
                {details ? ` · ${details}` : ''}
              </p>
            )}
            {!team && details && <p className='text-sm font-medium opacity-80'>{details}</p>}
            <h1 className='font-display text-4xl font-bold uppercase leading-none tracking-tight md:text-6xl'>
              <span className='block font-sans text-sm font-medium normal-case tracking-normal opacity-80'>
                {player.first_name}
              </span>
              {player.last_name}
            </h1>
            {draft && <p className='mt-1 text-sm opacity-80'>{draft}</p>}
          </div>
        </div>
        <NBAEverythingTeamSeasonPicker onChange={onSeasonChange} season={season} />
      </div>

      <div className='relative mt-8 flex flex-wrap items-end gap-x-10 gap-y-5'>
        {isSeasonPending ? (
          <div className='flex gap-8'>
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className='h-12 w-24 bg-white/20' />
            ))}
          </div>
        ) : (
          <div className='flex animate-fade-in flex-wrap items-end gap-x-10 gap-y-5'>
            <div>
              <div className='text-[11px] font-semibold uppercase tracking-wider opacity-70'>
                Points
              </div>
              <div className='tabular font-display text-5xl font-bold leading-none'>
                {ppg == null ? '—' : formatAverage(ppg)}
              </div>
            </div>
            <NBAEverythingTeamHeroStat label='Games' value={summary.gamesPlayed} />
            {streak && (
              <NBAEverythingTeamHeroStat label='Streak' value={`${streak.type}${streak.count}`} />
            )}
            {!!lastTen.length && (
              <div>
                <div className='text-[11px] font-semibold uppercase tracking-wider opacity-70'>
                  Last {lastTen.length} · {lastTenRecord.wins}–{lastTenRecord.losses}
                </div>
                <div className='mt-1.5 flex gap-1'>
                  {[...lastTen].reverse().map(game => (
                    <span
                      className={classNames(
                        'flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold',
                        {
                          'bg-white text-neutral-900': game.win,
                          'bg-black/30 text-white/80 ring-1 ring-inset ring-white/30': !game.win,
                        },
                      )}
                      key={game.id}
                      title={`${game.win ? 'W' : 'L'} ${game.teamScore}-${game.opponentScore} ${
                        game.opponent ?? ''
                      }`.trim()}
                    >
                      {game.win ? 'W' : 'L'}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
