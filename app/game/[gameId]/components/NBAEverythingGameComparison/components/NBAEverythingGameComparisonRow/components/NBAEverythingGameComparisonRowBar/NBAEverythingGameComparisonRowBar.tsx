import classNames from 'classnames';

type NBAEverythingGameComparisonRowBarProps = {
  /** Left bars grow from the centre towards the left, mirroring the right side. */
  align: 'left' | 'right';
  color: string;
  isLeading: boolean;
  /** 0 to 1, relative to the larger of the two values. */
  share: number;
};

export default function NBAEverythingGameComparisonRowBar({
  align,
  color,
  isLeading,
  share,
}: NBAEverythingGameComparisonRowBarProps) {
  return (
    <div
      className={classNames('flex h-2 flex-1 overflow-hidden bg-surface-2', {
        'justify-end rounded-l-full': align === 'left',
        'rounded-r-full': align === 'right',
      })}
    >
      <div
        className='h-full transition-[width] duration-500'
        data-testid={`comparison-bar-${align}`}
        style={{
          width: `${Math.max(share * 100, 2)}%`,
          backgroundColor: color,
          opacity: isLeading ? 1 : 0.4,
        }}
      />
    </div>
  );
}
