import classNames from 'classnames';

export default function Skeleton({ className }: { className?: string }) {
  return (
    <div aria-hidden className={classNames('animate-pulse rounded-lg bg-surface-2', className)} />
  );
}
