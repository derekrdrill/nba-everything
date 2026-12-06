'use client';
import { Line, LineChart, ResponsiveContainer, YAxis } from 'recharts';

type SparklineProps = {
  color: string;
  data: number[];
  height?: number;
};

export default function Sparkline({ color, data, height = 36 }: SparklineProps) {
  if (data.length < 2) return <div style={{ height }} />;

  return (
    <ResponsiveContainer height={height} width='100%'>
      <LineChart
        data={data.map((value, index) => ({ index, value }))}
        margin={{ top: 4, bottom: 4 }}
      >
        <YAxis domain={['dataMin', 'dataMax']} hide />
        <Line
          dataKey='value'
          dot={false}
          isAnimationActive={false}
          stroke={color}
          strokeLinecap='round'
          strokeWidth={2}
          type='monotone'
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
