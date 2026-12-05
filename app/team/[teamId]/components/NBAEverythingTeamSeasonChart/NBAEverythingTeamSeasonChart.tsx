'use client';
import { useRouter } from 'next/navigation';
import {
  Bar,
  BarChart,
  Cell,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  TooltipContentProps,
  XAxis,
  YAxis,
} from 'recharts';

import { Card, Skeleton, TeamLogo } from '@/components/ui';
import { useThemeTokens } from '@/hooks';
import { formatGameDate, SeasonSummary, TeamGame, tokenColor } from '@/helpers';

type ChartDatum = TeamGame & { index: number };

function ChartTooltip({ active, payload }: TooltipContentProps) {
  const game = payload?.[0]?.payload as ChartDatum | undefined;
  if (!active || !game) return null;

  return (
    <div className='rounded-xl border border-line bg-surface px-3 py-2 text-sm shadow-xl'>
      <div className='flex items-center gap-2'>
        <span className={game.isWin ? 'font-bold text-win' : 'font-bold text-loss'}>
          {game.isWin ? 'W' : 'L'}
        </span>
        <span className='tabular font-semibold'>
          {game.teamScore}–{game.opponentScore}
        </span>
        <span className='text-muted'>{game.isHome ? 'vs' : '@'}</span>
        <TeamLogo size={18} team={game.opponent} />
        <span className='font-medium'>{game.opponent?.abbreviation}</span>
      </div>
      <div className='mt-0.5 text-xs text-muted'>
        {formatGameDate(game.date, { weekday: 'short' })}
        {game.isPostseason && ' · Playoffs'} · Click for details
      </div>
    </div>
  );
}

type NBAEverythingTeamSeasonChartProps = {
  isPending: boolean;
  summary: SeasonSummary;
};

export default function NBAEverythingTeamSeasonChart({
  isPending,
  summary,
}: NBAEverythingTeamSeasonChartProps) {
  const router = useRouter();
  const { tokens } = useThemeTokens();
  const data: ChartDatum[] = summary.games.map((game, index) => ({ ...game, index }));
  const firstPlayoffIndex = data.findIndex(game => game.isPostseason);
  const maxMargin = Math.ceil(Math.max(10, ...data.map(game => Math.abs(game.margin))) / 10) * 10;
  const ticks = [-maxMargin, -maxMargin / 2, 0, maxMargin / 2, maxMargin];

  return (
    <Card
      bodyClassName='flex flex-1 flex-col pt-3'
      className='flex h-full flex-col'
      subtitle='Point differential, game by game'
      title='Season Flow'
      action={
        <div className='flex items-center gap-3 text-xs text-muted'>
          <span className='flex items-center gap-1.5'>
            <span className='h-2.5 w-2.5 rounded-sm bg-win' /> Win
          </span>
          <span className='flex items-center gap-1.5'>
            <span className='h-2.5 w-2.5 rounded-sm bg-loss' /> Loss
          </span>
        </div>
      }
    >
      {isPending ? (
        <Skeleton className='h-64' />
      ) : !data.length ? (
        <p className='flex h-64 items-center justify-center text-sm text-muted'>
          No completed games this season.
        </p>
      ) : (
        <div className='h-64 animate-fade-in lg:h-auto lg:min-h-64 lg:flex-1'>
          <ResponsiveContainer height='100%' width='100%'>
            <BarChart
              barCategoryGap={1}
              data={data}
              margin={{ top: 8, right: 4, bottom: 0, left: -28 }}
              onClick={state => {
                const index = Number(state?.activeTooltipIndex);
                if (Number.isInteger(index) && data[index]) router.push(`/game/${data[index].id}`);
              }}
            >
              {firstPlayoffIndex > -1 && (
                <ReferenceArea
                  fill={tokenColor(tokens, 'accent', 0.08)}
                  label={{
                    value: data.length - firstPlayoffIndex >= 10 ? 'PLAYOFFS' : 'PO',
                    position: 'insideTopLeft',
                    fill: tokenColor(tokens, 'muted'),
                    fontSize: 10,
                    fontWeight: 600,
                  }}
                  x1={firstPlayoffIndex - 0.5}
                  x2={data.length - 0.5}
                />
              )}
              <XAxis dataKey='index' hide type='number' domain={[-0.5, data.length - 0.5]} />
              <YAxis
                axisLine={false}
                domain={[-maxMargin, maxMargin]}
                tick={{ fill: tokenColor(tokens, 'muted'), fontSize: 11 }}
                tickFormatter={value => (value > 0 ? `+${value}` : String(value))}
                tickLine={false}
                ticks={ticks}
              />
              <ReferenceLine stroke={tokenColor(tokens, 'border')} y={0} />
              <Tooltip
                content={ChartTooltip}
                cursor={{ fill: tokenColor(tokens, 'text', 0.06) }}
                isAnimationActive={false}
              />
              <Bar dataKey='margin' radius={[2, 2, 2, 2]} className='cursor-pointer'>
                {data.map(game => (
                  <Cell
                    key={game.id}
                    fill={tokenColor(tokens, game.isWin ? 'win' : 'loss', game.isPostseason ? 1 : 0.85)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
