import classNames from 'classnames';

type StatTileProps = {
  children?: React.ReactNode;
  className?: string;
  delta?: { label: string; tone: 'up' | 'down' | 'neutral' };
  hint?: string;
  label: string;
  value: React.ReactNode;
};

export default function StatTile({
  children,
  className,
  delta,
  hint,
  label,
  value,
}: StatTileProps) {
  return (
    <div
      className={classNames(
        'flex min-h-[7.5rem] flex-col gap-2 rounded-xl border border-line bg-surface p-4',
        className,
      )}
      title={hint}
    >
      <div className='flex items-center justify-between gap-2'>
        <span className='text-xs font-semibold uppercase tracking-wider text-muted'>{label}</span>
        {delta && (
          <span
            className={classNames('tabular rounded-full px-1.5 py-0.5 text-xs font-semibold', {
              'bg-win/10 text-win': delta.tone === 'up',
              'bg-loss/10 text-loss': delta.tone === 'down',
              'bg-surface-2 text-muted': delta.tone === 'neutral',
            })}
          >
            {delta.label}
          </span>
        )}
      </div>
      <span className='tabular font-display text-3xl font-bold leading-none'>{value}</span>
      {children && <div className='mt-auto'>{children}</div>}
    </div>
  );
}
