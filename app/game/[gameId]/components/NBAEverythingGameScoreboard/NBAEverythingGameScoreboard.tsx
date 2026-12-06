import { formatGameDate, rgbToCss } from '@/helpers';
import { NBAEverythingGameScoreboardTeam } from '@/app/game/[gameId]/components/NBAEverythingGameScoreboard/components';
import { GameSides } from '@/app/game/[gameId]/types';

type NBAEverythingGameScoreboardProps = GameSides & {
  date?: string;
  isPostseason?: boolean;
};

export default function NBAEverythingGameScoreboard({
  away,
  date,
  home,
  isPostseason,
}: NBAEverythingGameScoreboardProps) {
  const margin = Math.abs(home.stats.score - away.stats.score);
  const winner = home.isWinner ? home : away;
  const awayColor = rgbToCss(away.color);
  const homeColor = rgbToCss(home.color);

  return (
    <section className='relative overflow-hidden rounded-3xl border border-line bg-surface shadow-card'>
      <div
        className='h-1.5'
        style={{
          backgroundImage: `linear-gradient(90deg, ${awayColor} 0%, ${awayColor} 50%, ${homeColor} 50%, ${homeColor} 100%)`,
        }}
      />
      <div className='p-6 md:p-8'>
        <p className='mb-6 flex flex-wrap items-center justify-center gap-2 text-center text-sm font-medium text-muted'>
          {isPostseason && (
            <span className='rounded bg-accent/15 px-1.5 py-0.5 text-xs font-bold uppercase text-accent'>
              Playoffs
            </span>
          )}
          <span>
            Final
            {date &&
              ` · ${formatGameDate(date, { weekday: 'long', year: 'numeric', month: 'long' })}`}
          </span>
        </p>
        <div className='flex flex-col gap-5 md:flex-row md:items-center md:gap-8 lg:gap-12'>
          <NBAEverythingGameScoreboardTeam align='left' side={away} />
          <span className='hidden text-sm font-semibold text-muted md:block'>@</span>
          <NBAEverythingGameScoreboardTeam align='right' side={home} />
        </div>
        <p className='mt-6 text-center text-sm text-muted'>
          {winner.team?.name ?? winner.stats.abbrName} win by{' '}
          <span className='tabular font-semibold text-fg'>{margin}</span>
        </p>
      </div>
    </section>
  );
}
