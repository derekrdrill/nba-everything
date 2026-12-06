import classNames from 'classnames';

import { ComparisonStat, rgbToCss } from '@/helpers';
import { NBAEverythingGameComparisonRowBar } from '@/app/game/[gameId]/components/NBAEverythingGameComparison/components/NBAEverythingGameComparisonRow/components';
import { formatComparisonValue, getStatEdge } from '@/app/game/[gameId]/helpers';
import { GameSides } from '@/app/game/[gameId]/types';

type NBAEverythingGameComparisonRowProps = GameSides & { stat: ComparisonStat };

export default function NBAEverythingGameComparisonRow({
  away,
  home,
  stat,
}: NBAEverythingGameComparisonRowProps) {
  const awayValue = stat.value(away.totals);
  const homeValue = stat.value(home.totals);
  const max = Math.max(awayValue, homeValue) || 1;
  const edge = getStatEdge(stat, awayValue, homeValue);

  return (
    <div className='flex flex-col gap-1.5' data-testid={`comparison-${stat.key}`}>
      <div className='grid grid-cols-[1fr_auto_1fr] items-baseline gap-3'>
        <span className='flex items-baseline gap-2'>
          <span
            className={classNames(
              'tabular text-base',
              edge === 'away' ? 'font-bold' : 'text-muted',
            )}
          >
            {formatComparisonValue(awayValue, stat.format)}
          </span>
          {stat.detail && (
            <span className='tabular hidden text-xs text-muted sm:inline'>
              {stat.detail(away.totals)}
            </span>
          )}
        </span>
        <span className='text-center text-xs font-semibold uppercase tracking-wider text-muted'>
          {stat.label}
          {stat.lowerIsBetter && <span className='sr-only'> (fewer is better)</span>}
        </span>
        <span className='flex flex-row-reverse items-baseline gap-2'>
          <span
            className={classNames(
              'tabular text-base',
              edge === 'home' ? 'font-bold' : 'text-muted',
            )}
          >
            {formatComparisonValue(homeValue, stat.format)}
          </span>
          {stat.detail && (
            <span className='tabular hidden text-xs text-muted sm:inline'>
              {stat.detail(home.totals)}
            </span>
          )}
        </span>
      </div>
      <div className='flex gap-1'>
        <NBAEverythingGameComparisonRowBar
          align='left'
          color={rgbToCss(away.color)}
          isLeading={edge !== 'home'}
          share={awayValue / max}
        />
        <NBAEverythingGameComparisonRowBar
          align='right'
          color={rgbToCss(home.color)}
          isLeading={edge !== 'away'}
          share={homeValue / max}
        />
      </div>
    </div>
  );
}
