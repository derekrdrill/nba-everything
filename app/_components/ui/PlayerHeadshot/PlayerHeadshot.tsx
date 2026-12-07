import classNames from 'classnames';
import { UserIcon } from '@heroicons/react/24/solid';

type PlayerHeadshotProps = {
  /** CSS colour for the ring and tinted background. */
  color: string;
  name: string;
  size?: 'sm' | 'lg';
  src?: string | null;
};

export default function PlayerHeadshot({ color, name, size = 'sm', src }: PlayerHeadshotProps) {
  return (
    <span
      className={classNames(
        'relative flex shrink-0 items-end justify-center overflow-hidden rounded-full ring-2',
        {
          'h-9 w-9 sm:h-11 sm:w-11': size === 'sm',
          'h-24 w-24 md:h-28 md:w-28': size === 'lg',
        },
      )}
      style={{
        backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)`,
        ['--tw-ring-color' as string]: color,
      }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt={name}
          className='h-full w-full object-cover object-top'
          loading='lazy'
          src={src}
        />
      ) : (
        <UserIcon
          aria-hidden={false}
          aria-label={name}
          className={classNames('text-muted', {
            'h-7 w-7 sm:h-8 sm:w-8': size === 'sm',
            'h-16 w-16 md:h-20 md:w-20': size === 'lg',
          })}
          role='img'
        />
      )}
    </span>
  );
}
