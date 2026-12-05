import classNames from 'classnames';

type CardProps = {
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  subtitle?: React.ReactNode;
  title?: React.ReactNode;
};

export default function Card({
  action,
  bodyClassName,
  children,
  className,
  subtitle,
  title,
}: CardProps) {
  const hasHeader = !!(title || action);

  return (
    <section
      className={classNames(
        'rounded-2xl border border-line bg-surface shadow-card transition-colors',
        className,
      )}
    >
      {hasHeader && (
        <header className='flex items-start justify-between gap-4 px-5 pt-5'>
          <div>
            {title && (
              <h2 className='text-sm font-semibold uppercase tracking-wider text-muted'>{title}</h2>
            )}
            {subtitle && <p className='mt-0.5 text-sm text-muted'>{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      <div className={classNames('p-5', bodyClassName)}>{children}</div>
    </section>
  );
}
