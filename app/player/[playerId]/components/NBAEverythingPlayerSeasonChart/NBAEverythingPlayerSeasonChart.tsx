'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Bar,
  BarChart,
  Cell,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { Card, Skeleton } from '@/components/ui';
import { useMediaQuery, useThemeTokens } from '@/hooks';
import { isDidNotPlay, PlayerSeasonSummary, tokenColor } from '@/helpers';
import { NBAEverythingPlayerSeasonChartTooltip } from '@/app/player/[playerId]/components/NBAEverythingPlayerSeasonChart/components';

type ChartDatum = PlayerSeasonSummary['chronological'][number] & { index: number };

type NBAEverythingPlayerSeasonChartProps = {
  isPending: boolean;
  summary: PlayerSeasonSummary;
};

export default function NBAEverythingPlayerSeasonChart({
  isPending,
  summary,
}: NBAEverythingPlayerSeasonChartProps) {
  const router = useRouter();
  const isTouch = useMediaQuery('(pointer: coarse)');
  const [frame, setFrame] = useState<HTMLDivElement | null>(null);
  const { tokens } = useThemeTokens();
  const data: ChartDatum[] = summary.chronological.map((game, index) => ({ ...game, index }));
  const firstPlayoffIndex = data.findIndex(game => game.postseason);
  const maxPts = Math.max(10, ...data.map(game => game.pts));
  const ceiling = Math.ceil(maxPts / 10) * 10;

  return (
    <Card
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
      bodyClassName='flex flex-1 flex-col pt-3'
      className='flex h-full flex-col'
      subtitle='Points, game by game'
      title='Scoring'
    >
      {isPending ? (
        <Skeleton className='h-64' />
      ) : !data.length ? (
        <p className='flex h-64 items-center justify-center text-sm text-muted'>
          No games this season.
        </p>
      ) : (
        <div
          className='relative h-64 animate-fade-in lg:h-auto lg:min-h-64 lg:flex-1'
          data-chart-frame=''
          ref={setFrame}
        >
          <ResponsiveContainer height='100%' width='100%'>
            <BarChart
              barCategoryGap={1}
              data={data}
              margin={{ top: 8, right: 4, bottom: 0, left: -28 }}
              onClick={
                isTouch
                  ? undefined
                  : state => {
                      const index = Number(state?.activeTooltipIndex);
                      if (Number.isInteger(index) && data[index])
                        router.push(`/game/${data[index].id}`);
                    }
              }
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
              <XAxis dataKey='index' domain={[-0.5, data.length - 0.5]} hide type='number' />
              <YAxis
                axisLine={false}
                domain={[0, ceiling]}
                tick={{ fill: tokenColor(tokens, 'muted'), fontSize: 11 }}
                tickLine={false}
              />
              <Tooltip
                content={tooltipProps => (
                  <NBAEverythingPlayerSeasonChartTooltip
                    {...tooltipProps}
                    onOpen={isTouch ? gameId => router.push(`/game/${gameId}`) : undefined}
                  />
                )}
                cursor={{ fill: tokenColor(tokens, 'text', 0.06) }}
                isAnimationActive={false}
                portal={isTouch ? frame : undefined}
              />
              <Bar
                className='cursor-pointer'
                dataKey='pts'
                label={({ index, width, x, y }) =>
                  index !== undefined && isDidNotPlay(data[index]) ? (
                    <circle
                      cx={Number(x) + Number(width) / 2}
                      cy={Number(y) - 3}
                      data-testid='dnp-marker'
                      fill={tokenColor(tokens, 'muted', 0.6)}
                      key={`dnp-${data[index].id}`}
                      r={Math.min(2.5, Number(width) / 2)}
                    />
                  ) : null
                }
                radius={[2, 2, 0, 0]}
              >
                {data.map(game => (
                  <Cell
                    key={game.id}
                    fill={tokenColor(
                      tokens,
                      game.win === false ? 'loss' : 'win',
                      game.win === null ? 0.35 : game.postseason ? 1 : 0.85,
                    )}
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
