import classNames from 'classnames';

type TeamLogoProps = {
  className?: string;
  size?: number;
  team?: { abbreviation?: string; full_name?: string; logo?: string };
};

export default function TeamLogo({ className, size = 24, team }: TeamLogoProps) {
  if (!team?.logo) {
    return (
      <span
        className={classNames(
          'inline-flex shrink-0 items-center justify-center rounded-full bg-surface-2 text-[10px] font-bold text-muted',
          className,
        )}
        style={{ height: size, width: size }}
      >
        {team?.abbreviation}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={team.full_name ?? team.abbreviation ?? ''}
      className={classNames(
        'shrink-0 object-contain [[data-theme=dark]_&]:drop-shadow-[0_0_1px_rgb(255_255_255_/_0.6)] [[data-theme=team]_&]:drop-shadow-[0_0_1px_rgb(255_255_255_/_0.6)]',
        className,
      )}
      height={size}
      loading='lazy'
      src={team.logo}
      style={{ height: size, width: size }}
      width={size}
    />
  );
}
